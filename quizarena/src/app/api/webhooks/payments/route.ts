import { NextResponse } from "next/server";
import { getPaymentProvider } from "@/lib/subscriptions/provider";

/**
 * Payment-provider-independent webhook handler.
 * Never activates subscriptions without a verified provider signature.
 */
export async function POST(request: Request) {
  const provider = getPaymentProvider();

  if (!provider.isConfigured()) {
    return NextResponse.json(
      { error: "Payment provider is not configured." },
      { status: 501 }
    );
  }

  const rawBody = await request.text();
  const event = await provider.verifyWebhookSignature(rawBody, request.headers);

  if (!event) {
    return NextResponse.json(
      { error: "Invalid webhook signature." },
      { status: 400 }
    );
  }

  // Phase 4: persist idempotently into public.payment_events using createAdminClient()
  // and update public.subscriptions inside a verified state transition.
  return NextResponse.json({ received: true, eventType: event.eventType });
}
