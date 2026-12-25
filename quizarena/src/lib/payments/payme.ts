import "server-only";
import crypto from "crypto";

export const PAYME_ERRORS = {
  INVALID_AMOUNT: -31001,
  ORDER_NOT_FOUND: -31050,
  TRANSACTION_NOT_FOUND: -31003,
  CANT_PERFORM: -31008,
  CANT_CANCEL: -31007,
  UNAUTHORIZED: -32504,
  INTERNAL_ERROR: -32400,
} as const;

export function isPaymeConfigured(): boolean {
  return Boolean(process.env.PAYME_MERCHANT_ID && process.env.PAYME_KEY);
}

/**
 * Official Payme Merchant API Basic Auth check:
 * Authorization: Basic base64("Paycom:<PAYME_KEY>")
 */
export function verifyPaymeAuth(authHeader: string | null): boolean {
  const key = process.env.PAYME_KEY;
  if (!key || !authHeader || !authHeader.startsWith("Basic ")) return false;

  const expected = Buffer.from(`Paycom:${key}`, "utf8").toString("base64");
  const received = authHeader.slice("Basic ".length).trim();

  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(received, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function buildPaymeCheckoutUrl(params: {
  orderId: string;
  amountTiyin: number;
  returnUrl: string;
}): string {
  const merchantId = process.env.PAYME_MERCHANT_ID;
  if (!merchantId) {
    throw new Error("PAYME_MERCHANT_ID is not configured.");
  }

  const host =
    process.env.PAYME_TEST_MODE === "true"
      ? "https://test.paycom.uz"
      : "https://checkout.paycom.uz";

  const raw = `m=${merchantId};ac.order_id=${params.orderId};a=${params.amountTiyin};c=${params.returnUrl}`;
  const encoded = Buffer.from(raw, "utf8").toString("base64");
  return `${host}/${encoded}`;
}
