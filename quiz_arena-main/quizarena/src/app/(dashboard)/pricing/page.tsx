import { redirect } from "next/navigation";
import { PAYMENTS_ENABLED } from "@/config/site";
import { createClient } from "@/lib/supabase/server";
import { getCurrentSubscription } from "@/lib/subscriptions/entitlements";
import { PricingView } from "@/components/pricing/pricing-view";
import type { PaymentEvent } from "@/types/database";

export default async function PricingPage() {
  if (!PAYMENTS_ENABLED) redirect("/subjects");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const [subscription, { data: events }] = await Promise.all([
    getCurrentSubscription(user.id),
    supabase
      .from("payment_events")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  return (
    <PricingView
      subscription={subscription}
      paymentEvents={(events ?? []) as PaymentEvent[]}
    />
  );
}
