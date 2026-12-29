import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { CLICK_ERRORS, verifyClickCompleteSign } from "@/lib/payments/click";

/**
 * Official Click SHOP-API Complete endpoint (action = 1).
 * Expects application/x-www-form-urlencoded POST.
 */
export async function POST(request: Request) {
  const form = await request.formData();
  const str = (k: string) => String(form.get(k) ?? "");

  const click_trans_id = str("click_trans_id");
  const service_id = str("service_id");
  const merchant_trans_id = str("merchant_trans_id");
  const merchant_prepare_id = str("merchant_prepare_id");
  const amount = str("amount");
  const action = str("action");
  const errorCode = Number(str("error") || "0");
  const sign_time = str("sign_time");
  const sign_string = str("sign_string");

  if (
    !verifyClickCompleteSign({
      click_trans_id,
      service_id,
      merchant_trans_id,
      merchant_prepare_id,
      amount,
      action,
      sign_time,
      sign_string,
    })
  ) {
    return NextResponse.json({
      error: CLICK_ERRORS.SIGN_CHECK_FAILED,
      error_note: "SIGN CHECK FAILED",
    });
  }

  if (action !== "1") {
    return NextResponse.json({
      error: CLICK_ERRORS.ACTION_NOT_FOUND,
      error_note: "Action not found",
    });
  }

  const admin = createAdminClient();
  const { data: order } = await admin
    .from("payments")
    .select("*")
    .eq("id", merchant_prepare_id)
    .eq("transaction_id", merchant_trans_id)
    .eq("provider", "click")
    .maybeSingle();

  if (!order) {
    return NextResponse.json({
      error: CLICK_ERRORS.TRANSACTION_NOT_FOUND,
      error_note: "Transaction does not exist",
    });
  }

  if (errorCode < 0) {
    await admin
      .from("payments")
      .update({ status: "cancelled", provider_state: -1, cancel_time_ms: Date.now() })
      .eq("id", order.id);

    return NextResponse.json({
      error: CLICK_ERRORS.TRANSACTION_CANCELLED,
      error_note: "Transaction cancelled",
    });
  }

  if (order.status === "paid") {
    return NextResponse.json({
      error: CLICK_ERRORS.ALREADY_PAID,
      error_note: "Already paid",
    });
  }

  if (order.status === "cancelled") {
    return NextResponse.json({
      error: CLICK_ERRORS.TRANSACTION_CANCELLED,
      error_note: "Transaction cancelled",
    });
  }

  const receivedTiyin = Math.round(Number(amount) * 100);
  if (receivedTiyin !== Number(order.amount_tiyin)) {
    return NextResponse.json({
      error: CLICK_ERRORS.INCORRECT_AMOUNT,
      error_note: "Incorrect parameter amount",
    });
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

  if (updErr) {
    return NextResponse.json({
      error: CLICK_ERRORS.UPDATE_FAILED,
      error_note: "Failed to update payment",
    });
  }

  const { error: rpcErr } = await admin.rpc("activate_pro_subscription", {
    p_user_id: order.user_id,
    p_duration_days: order.duration_days,
    p_provider: "click",
  });

  // Activation failed: undo "paid" so that a retry runs it again.
  if (rpcErr) {
    await admin
      .from("payments")
      .update({ status: "pending", provider_state: 1, perform_time_ms: null, paid_at: null })
      .eq("id", order.id);
    return NextResponse.json({ error: CLICK_ERRORS.UPDATE_FAILED, error_note: "Activation failed" });
  }

  return NextResponse.json({
    click_trans_id: Number(click_trans_id),
    merchant_trans_id,
    merchant_confirm_id: order.id,
    error: CLICK_ERRORS.SUCCESS,
    error_note: "Success",
  });
}
