import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { PAYME_ERRORS, verifyPaymeAuth } from "@/lib/payments/payme";

function rpcError(id: unknown, code: number, message: string) {
  return NextResponse.json({
    id: id ?? null,
    error: { code, message: { uz: message, ru: message, en: message } },
  });
}

function rpcOk(id: unknown, result: Record<string, unknown>) {
  return NextResponse.json({ id: id ?? null, result });
}

/**
 * Official Payme Merchant API (JSON-RPC 2.0) webhook handler.
 * Handles: CheckPerformTransaction, CreateTransaction, PerformTransaction,
 * CancelTransaction, CheckTransaction, GetStatement.
 */
export async function POST(request: Request) {
  const auth = request.headers.get("authorization");
  if (!verifyPaymeAuth(auth)) {
    return rpcError(null, PAYME_ERRORS.UNAUTHORIZED, "Unauthorized Payme request.");
  }

  const body = await request.json().catch(() => null);
  if (!body || !body.method) {
    return rpcError(null, PAYME_ERRORS.INTERNAL_ERROR, "Invalid JSON-RPC payload.");
  }

  const { id, method, params = {} } = body;
  const admin = createAdminClient();

  try {
    if (method === "CheckPerformTransaction") {
      const orderId = params?.account?.order_id;
      const amount = Number(params?.amount);
      if (!orderId) return rpcError(id, PAYME_ERRORS.ORDER_NOT_FOUND, "Order not found.");

      const { data: order } = await admin
        .from("payments")
        .select("*")
        .eq("transaction_id", orderId)
        .eq("provider", "payme")
        .maybeSingle();

      if (!order) return rpcError(id, PAYME_ERRORS.ORDER_NOT_FOUND, "Order not found.");
      if (Number(order.amount_tiyin) !== amount) {
        return rpcError(id, PAYME_ERRORS.INVALID_AMOUNT, "Incorrect amount.");
      }
      if (order.status !== "pending") {
        return rpcError(id, PAYME_ERRORS.CANT_PERFORM, "Order is no longer pending.");
      }
      return rpcOk(id, { allow: true });
    }

    if (method === "CreateTransaction") {
      const paymeTxnId = String(params?.id || "");
      const orderId = params?.account?.order_id;
      const amount = Number(params?.amount);
      const timeMs = Number(params?.time || Date.now());

      const { data: existing } = await admin
        .from("payments")
        .select("*")
        .eq("provider", "payme")
        .eq("provider_transaction_id", paymeTxnId)
        .maybeSingle();

      if (existing) {
        if (existing.provider_state !== 1) {
          return rpcError(id, PAYME_ERRORS.CANT_PERFORM, "Transaction cannot be recreated.");
        }
        return rpcOk(id, {
          create_time: existing.provider_time_ms || timeMs,
          transaction: existing.id,
          state: existing.provider_state,
        });
      }

      const { data: order } = await admin
        .from("payments")
        .select("*")
        .eq("transaction_id", orderId)
        .eq("provider", "payme")
        .maybeSingle();

      if (!order) return rpcError(id, PAYME_ERRORS.ORDER_NOT_FOUND, "Order not found.");
      if (Number(order.amount_tiyin) !== amount) {
        return rpcError(id, PAYME_ERRORS.INVALID_AMOUNT, "Incorrect amount.");
      }
      if (order.status !== "pending") {
        return rpcError(id, PAYME_ERRORS.CANT_PERFORM, "Order already processed.");
      }

      await admin
        .from("payments")
        .update({
          provider_transaction_id: paymeTxnId,
          provider_state: 1,
          provider_time_ms: timeMs,
        })
        .eq("id", order.id);

      return rpcOk(id, { create_time: timeMs, transaction: order.id, state: 1 });
    }

    if (method === "PerformTransaction") {
      const paymeTxnId = String(params?.id || "");
      const { data: order } = await admin
        .from("payments")
        .select("*")
        .eq("provider", "payme")
        .eq("provider_transaction_id", paymeTxnId)
        .maybeSingle();

      if (!order) return rpcError(id, PAYME_ERRORS.TRANSACTION_NOT_FOUND, "Transaction not found.");

      // Idempotency: repeat PerformTransaction returns same success payload
      if (order.provider_state === 2 && order.status === "paid") {
        return rpcOk(id, {
          transaction: order.id,
          perform_time: order.perform_time_ms,
          state: 2,
        });
      }

      if (order.provider_state !== 1) {
        return rpcError(id, PAYME_ERRORS.CANT_PERFORM, "Cannot perform transaction.");
      }

      const performTime = Date.now();
      const { error: updErr } = await admin
        .from("payments")
        .update({
          status: "paid",
          provider_state: 2,
          perform_time_ms: performTime,
          paid_at: new Date(performTime).toISOString(),
        })
        .eq("id", order.id);

      if (updErr) return rpcError(id, PAYME_ERRORS.INTERNAL_ERROR, updErr.message);

      // Atomic Pro activation / renewal
      const { error: rpcErr } = await admin.rpc("activate_pro_subscription", {
        p_user_id: order.user_id,
        p_duration_days: order.duration_days,
        p_provider: "payme",
      });

      // Activation failed: undo "paid" so that Payme's retry runs it again.
      if (rpcErr) {
        await admin
          .from("payments")
          .update({ status: "pending", provider_state: 1, perform_time_ms: null, paid_at: null })
          .eq("id", order.id);
        return rpcError(id, PAYME_ERRORS.INTERNAL_ERROR, "Activation failed.");
      }

      return rpcOk(id, { transaction: order.id, perform_time: performTime, state: 2 });
    }

    if (method === "CancelTransaction") {
      const paymeTxnId = String(params?.id || "");
      const reason = Number(params?.reason || 0);
      const { data: order } = await admin
        .from("payments")
        .select("*")
        .eq("provider", "payme")
        .eq("provider_transaction_id", paymeTxnId)
        .maybeSingle();

      if (!order) return rpcError(id, PAYME_ERRORS.TRANSACTION_NOT_FOUND, "Transaction not found.");

      if (order.provider_state === -1 || order.provider_state === -2) {
        return rpcOk(id, {
          transaction: order.id,
          cancel_time: order.cancel_time_ms,
          state: order.provider_state,
        });
      }

      if (order.provider_state === 2) {
        return rpcError(id, PAYME_ERRORS.CANT_CANCEL, "Completed subscription payment cannot be auto-cancelled.");
      }

      const cancelTime = Date.now();
      await admin
        .from("payments")
        .update({
          status: "cancelled",
          provider_state: -1,
          cancel_time_ms: cancelTime,
          cancel_reason: reason,
        })
        .eq("id", order.id);

      return rpcOk(id, { transaction: order.id, cancel_time: cancelTime, state: -1 });
    }

    if (method === "CheckTransaction") {
      const paymeTxnId = String(params?.id || "");
      const { data: order } = await admin
        .from("payments")
        .select("*")
        .eq("provider", "payme")
        .eq("provider_transaction_id", paymeTxnId)
        .maybeSingle();

      if (!order) return rpcError(id, PAYME_ERRORS.TRANSACTION_NOT_FOUND, "Transaction not found.");

      return rpcOk(id, {
        create_time: order.provider_time_ms || 0,
        perform_time: order.perform_time_ms || 0,
        cancel_time: order.cancel_time_ms || 0,
        transaction: order.id,
        state: order.provider_state,
        reason: order.cancel_reason ?? null,
      });
    }

    if (method === "GetStatement") {
      const fromMs = Number(params?.from || 0);
      const toMs = Number(params?.to || Date.now());
      const { data: rows } = await admin
        .from("payments")
        .select("*")
        .eq("provider", "payme")
        .gte("provider_time_ms", fromMs)
        .lte("provider_time_ms", toMs);

      return rpcOk(id, {
        transactions: (rows ?? []).map((r) => ({
          id: r.provider_transaction_id,
          time: r.provider_time_ms || 0,
          amount: Number(r.amount_tiyin),
          account: { order_id: r.transaction_id },
          create_time: r.provider_time_ms || 0,
          perform_time: r.perform_time_ms || 0,
          cancel_time: r.cancel_time_ms || 0,
          transaction: r.id,
          state: r.provider_state,
          reason: r.cancel_reason ?? null,
        })),
      });
    }

    return rpcError(id, PAYME_ERRORS.INTERNAL_ERROR, `Unsupported method: ${method}`);
  } catch (err) {
    return rpcError(id, PAYME_ERRORS.INTERNAL_ERROR, err instanceof Error ? err.message : "Server error");
  }
}
