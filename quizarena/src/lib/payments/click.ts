import "server-only";
import crypto from "crypto";

export const CLICK_ERRORS = {
  SUCCESS: 0,
  SIGN_CHECK_FAILED: -1,
  INCORRECT_AMOUNT: -2,
  ACTION_NOT_FOUND: -3,
  ALREADY_PAID: -4,
  ORDER_NOT_FOUND: -5,
  TRANSACTION_NOT_FOUND: -6,
  UPDATE_FAILED: -7,
  REQUEST_ERROR: -8,
  TRANSACTION_CANCELLED: -9,
} as const;

export function isClickConfigured(): boolean {
  return Boolean(
    process.env.CLICK_MERCHANT_ID &&
      process.env.CLICK_SERVICE_ID &&
      process.env.CLICK_SECRET_KEY
  );
}

function md5Hex(input: string): string {
  return crypto.createHash("md5").update(input, "utf8").digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a.toLowerCase(), "utf8");
  const bb = Buffer.from(b.toLowerCase(), "utf8");
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

/**
 * Click SHOP-API Prepare signature (raw strings, do NOT re-format amount):
 * md5(click_trans_id + service_id + SECRET_KEY + merchant_trans_id + amount + action + sign_time)
 */
export function verifyClickPrepareSign(fields: {
  click_trans_id: string;
  service_id: string;
  merchant_trans_id: string;
  amount: string;
  action: string;
  sign_time: string;
  sign_string: string;
}): boolean {
  const secret = process.env.CLICK_SECRET_KEY;
  if (!secret) return false;
  const expected = md5Hex(
    `${fields.click_trans_id}${fields.service_id}${secret}${fields.merchant_trans_id}${fields.amount}${fields.action}${fields.sign_time}`
  );
  return safeEqual(expected, fields.sign_string);
}

/**
 * Click SHOP-API Complete signature:
 * md5(click_trans_id + service_id + SECRET_KEY + merchant_trans_id + merchant_prepare_id + amount + action + sign_time)
 */
export function verifyClickCompleteSign(fields: {
  click_trans_id: string;
  service_id: string;
  merchant_trans_id: string;
  merchant_prepare_id: string;
  amount: string;
  action: string;
  sign_time: string;
  sign_string: string;
}): boolean {
  const secret = process.env.CLICK_SECRET_KEY;
  if (!secret) return false;
  const expected = md5Hex(
    `${fields.click_trans_id}${fields.service_id}${secret}${fields.merchant_trans_id}${fields.merchant_prepare_id}${fields.amount}${fields.action}${fields.sign_time}`
  );
  return safeEqual(expected, fields.sign_string);
}

export function buildClickCheckoutUrl(params: {
  orderId: string;
  amountUzs: number;
  returnUrl: string;
}): string {
  const merchantId = process.env.CLICK_MERCHANT_ID;
  const serviceId = process.env.CLICK_SERVICE_ID;
  if (!merchantId || !serviceId) {
    throw new Error("CLICK_MERCHANT_ID or CLICK_SERVICE_ID is not configured.");
  }

  const url = new URL("https://my.click.uz/services/pay");
  url.searchParams.set("service_id", serviceId);
  url.searchParams.set("merchant_id", merchantId);
  url.searchParams.set("amount", params.amountUzs.toFixed(2));
  url.searchParams.set("transaction_param", params.orderId);
  url.searchParams.set("return_url", params.returnUrl);
  return url.toString();
}
