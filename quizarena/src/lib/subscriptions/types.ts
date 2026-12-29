import type { BillingInterval, PlanTier } from "@/config/site";

export interface CheckoutSessionInput {
  userId: string;
  email: string;
  plan: PlanTier;
  interval: BillingInterval;
  successUrl: string;
  cancelUrl: string;
}

export interface CheckoutSessionResult {
  provider: string;
  checkoutUrl: string;
  sessionId: string;
}

export interface VerifiedWebhookEvent {
  provider: string;
  providerEventId: string;
  eventType:
    | "subscription.activated"
    | "subscription.renewed"
    | "subscription.canceled"
    | "subscription.expired"
    | "payment.failed";
  userId: string;
  plan: PlanTier;
  interval: BillingInterval;
  amountMinor?: number;
  currency?: string;
  currentPeriodEnd?: string;
  rawPayload: Record<string, unknown>;
}

export interface PaymentProviderAdapter {
  readonly id: string;
  isConfigured(): boolean;
  createCheckoutSession(input: CheckoutSessionInput): Promise<CheckoutSessionResult>;
  verifyWebhookSignature(rawBody: string, headers: Headers): Promise<VerifiedWebhookEvent | null>;
}
