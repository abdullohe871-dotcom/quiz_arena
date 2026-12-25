export type PaidPlanId = "pro_monthly" | "pro_quarterly";
export type PaymentProviderId = "payme" | "click";

export interface PaidPlanDefinition {
  id: PaidPlanId;
  durationDays: 30 | 90;
  amountUzs: number;      // Integer sum (e.g., 48000)
  amountTiyin: number;    // Payme unit: 1 so'm = 100 tiyin
  regularUzs: number;
  usdPrice: string;
  usdRegular: string;
}

/**
 * Single server-side source of truth for paid plans.
 * Never trust plan amounts sent from the frontend.
 * Only Monthly (30 days) and 3 Months (90 days) are offered — no yearly or lifetime plans.
 */
export const PAID_PLANS: Record<PaidPlanId, PaidPlanDefinition> = {
  pro_monthly: {
    id: "pro_monthly",
    durationDays: 30,
    amountUzs: 48000,
    amountTiyin: 4800000,
    regularUzs: 68000,
    usdPrice: "$3.99",
    usdRegular: "$5.59",
  },
  pro_quarterly: {
    id: "pro_quarterly",
    durationDays: 90,
    amountUzs: 133000,
    amountTiyin: 13300000,
    regularUzs: 204000,
    usdPrice: "$10.99",
    usdRegular: "$16.77",
  },
};

export function isValidPaidPlan(val: string): val is PaidPlanId {
  return val === "pro_monthly" || val === "pro_quarterly";
}

export function isValidProvider(val: string): val is PaymentProviderId {
  return val === "payme" || val === "click";
}
