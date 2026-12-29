import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { CLICK_ERRORS, verifyClickPrepareSign } from "@/lib/payments/click";

/**
 * Official Click SHOP-API Prepare endpoint (action = 0).
 * Expects application/x-www-form-urlencoded POST.
 */
export async function POST(request: Request) {
  const form = await request.formData();
  const str = (k: string) => String(form.get(k) ?? "");

  const click_trans_id = str("click_trans_id");
  const service_id = str("service_id");
  const merchant_trans_id = str("merchant_trans_id");
  const amount = str("amount");
  const action = str("action");
  const sign_time = str("sign_time");
  const sign_string = str("sign_string");

  if (
    !verifyClickPrepareSign({
      click_trans_id,
      service_id,
      merchant_trans_id,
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

  if (action !== "0") {
    return NextResponse.json({
      error: CLICK_ERRORS.ACTION_NOT_FOUND,
      error_note: "Action not found",
    });
  }

  const admin = createAdminClient();
  const { data: order } = await admin
    .from("payments")
    .select("*")
    .eq("transaction_id", merchant_trans_id)
    .eq("provider", "click")
    .maybeSingle();

  if (!order) {
    return NextResponse.json({
      error: CLICK_ERRORS.ORDER_NOT_FOUND,
      error_note: "Order does not exist",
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

  await admin
    .from("payments")
    .update({
      provider_transaction_id: click_trans_id,
      provider_state: 1,
      provider_time_ms: Date.now(),
    })
    .eq("id", order.id);

  return NextResponse.json({
    click_trans_id: Number(click_trans_id),
    merchant_trans_id,
    merchant_prepare_id: order.id,
    error: CLICK_ERRORS.SUCCESS,
    error_note: "Success",
  });
}
