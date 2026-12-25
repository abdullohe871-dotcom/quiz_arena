import "server-only";
import type { PaymentProviderAdapter } from "./types";

const unconfiguredAdapter: PaymentProviderAdapter = {
  id: "unconfigured",
  isConfigured: () => false,
  async createCheckoutSession() {
    throw new Error(
      "Payment provider is not configured. Connect a real provider in src/lib/subscriptions/provider.ts before activating paid checkout."
    );
  },
  async verifyWebhookSignature() {
    return null;
  },
};

export function getPaymentProvider(): PaymentProviderAdapter {
  const configured = process.env.PAYMENT_PROVIDER || "unconfigured";
  // Phase 4: register verified Stripe / Payme / Click / Uzum adapters here.
  switch (configured) {
    default:
      return unconfiguredAdapter;
  }
}
