import "server-only";
import { PAYMENTS_ENABLED, PLAN_CONFIG, type PlanConfig } from "@/config/site";
import { createClient } from "@/lib/supabase/server";
import type { Subscription } from "@/types/database";

export async function getCurrentSubscription(userId: string): Promise<Subscription | null> {
  if (!PAYMENTS_ENABLED) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();
  return data as Subscription | null;
}

export async function getUserEntitlements(userId: string): Promise<{
  subscription: Subscription | null;
  planConfig: PlanConfig;
  isPro: boolean;
  isExpired: boolean;
  remainingDays: number;
}> {
  if (!PAYMENTS_ENABLED) {
    return {
      subscription: null,
      planConfig: PLAN_CONFIG.pro,
      isPro: true,
      isExpired: false,
      remainingDays: 0,
    };
  }

  const subscription = await getCurrentSubscription(userId);
  const now = Date.now();
  const periodEndMs = subscription?.current_period_end
    ? new Date(subscription.current_period_end).getTime()
    : null;

  const isExpired =
    subscription?.plan === "pro" && periodEndMs !== null && periodEndMs <= now;

  const isPro =
    subscription?.plan === "pro" &&
    (subscription.status === "active" || subscription.status === "trialing") &&
    !isExpired;

  const remainingDays =
    isPro && periodEndMs !== null
      ? Math.max(0, Math.ceil((periodEndMs - now) / (1000 * 60 * 60 * 24)))
      : 0;

  return {
    subscription,
    planConfig: isPro ? PLAN_CONFIG.pro : PLAN_CONFIG.standard,
    isPro,
    isExpired,
    remainingDays,
  };
}
