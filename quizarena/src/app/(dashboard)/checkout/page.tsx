import { redirect } from "next/navigation";
import { PAYMENTS_ENABLED } from "@/config/site";
import { createClient } from "@/lib/supabase/server";
import { CheckoutView } from "@/components/payments/checkout-view";
import { isValidPaidPlan, type PaidPlanId } from "@/lib/payments/plans";

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  if (!PAYMENTS_ENABLED) redirect("/subjects");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const sp = await searchParams;
  const plan: PaidPlanId = sp.plan && isValidPaidPlan(sp.plan) ? sp.plan : "pro_monthly";
  return <CheckoutView initialPlan={plan} />;
}
