import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { PAYMENTS_ENABLED } from "@/config/site";
import { PAID_PLANS } from "@/lib/payments/plans";
import { buildPaymeCheckoutUrl, isPaymeConfigured } from "@/lib/payments/payme";
import { buildClickCheckoutUrl, isClickConfigured } from "@/lib/payments/click";

const createPaymentSchema = z.object({
  plan: z.enum(["pro_monthly", "pro_quarterly"]),
  provider: z.enum(["payme", "click"]),
});

export async function POST(request: Request) {
  if (!PAYMENTS_ENABLED) {
    return NextResponse.json(
      { error: "Payments are temporarily disabled. All features are currently free." },
      { status: 503 }
    );
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = createPaymentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payment request." }, { status: 400 });
  }

  const { plan, provider } = parsed.data;
  const planDef = PAID_PLANS[plan];

  if (provider === "payme" && !isPaymeConfigured()) {
    return NextResponse.json(
      {
        error:
          "Payme credentials are not configured yet. Add PAYME_MERCHANT_ID and PAYME_KEY to .env.local.",
        code: "PROVIDER_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  if (provider === "click" && !isClickConfigured()) {
    return NextResponse.json(
      {
        error:
          "Click credentials are not configured yet. Add CLICK_MERCHANT_ID, CLICK_SERVICE_ID and CLICK_SECRET_KEY to .env.local.",
        code: "PROVIDER_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const orderId = `QF-${Date.now()}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
  const admin = createAdminClient();

  const { data: payment, error: insertErr } = await admin
    .from("payments")
    .insert({
      user_id: user.id,
      provider,
      transaction_id: orderId,
      amount_uzs: planDef.amountUzs,
      amount_tiyin: planDef.amountTiyin,
      currency: "UZS",
      status: "pending",
      plan: planDef.id,
      duration_days: planDef.durationDays,
    })
    .select("id, transaction_id")
    .single();

  if (insertErr || !payment) {
    return NextResponse.json({ error: insertErr?.message || "Database error" }, { status: 500 });
  }

  const origin = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
  const returnUrl = `${origin}/payment/success?payment=${payment.id}`;

  const checkoutUrl =
    provider === "payme"
      ? buildPaymeCheckoutUrl({
          orderId: payment.transaction_id,
          amountTiyin: planDef.amountTiyin,
          returnUrl,
        })
      : buildClickCheckoutUrl({
          orderId: payment.transaction_id,
          amountUzs: planDef.amountUzs,
          returnUrl,
        });

  return NextResponse.json({
    paymentId: payment.id,
    transactionId: payment.transaction_id,
    checkoutUrl,
  });
}
