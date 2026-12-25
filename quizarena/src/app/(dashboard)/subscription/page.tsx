import Link from "next/link";
import { redirect } from "next/navigation";
import { PAYMENTS_ENABLED } from "@/config/site";
import { createClient } from "@/lib/supabase/server";
import { getUserEntitlements } from "@/lib/subscriptions/entitlements";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function SubscriptionPage() {
  if (!PAYMENTS_ENABLED) redirect("/subjects");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const [entitlements, { data: payments }] = await Promise.all([
    getUserEntitlements(user.id),
    supabase
      .from("payments")
      .select("id, provider, transaction_id, amount_uzs, currency, status, plan, duration_days, created_at, paid_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const sub = entitlements.subscription;

  return (
    <div className="max-w-4xl mx-auto space-y-6 qf-reveal-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Subscription</h1>
          <p className="text-sm text-muted-foreground">Manage your current plan and view verified payment history.</p>
        </div>
        <Link href="/checkout">
          <Button>{entitlements.isPro ? "Renew Pro" : "Upgrade to Pro"}</Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Current Plan</CardTitle>
            <Badge variant={entitlements.isPro ? "pro" : "default"}>
              {entitlements.isPro ? "PRO" : "Standard"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="rounded-xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">Status</p>
            <p className="font-bold mt-1 capitalize">
              {entitlements.isExpired ? "expired (returned to Standard)" : sub?.status || "active"}
            </p>
          </div>
          <div className="rounded-xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">Start date</p>
            <p className="font-bold mt-1">
              {sub?.current_period_start ? new Date(sub.current_period_start).toLocaleDateString() : "—"}
            </p>
          </div>
          <div className="rounded-xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">Expiration date</p>
            <p className="font-bold mt-1">
              {sub?.current_period_end ? new Date(sub.current_period_end).toLocaleDateString() : "Never (Free)"}
            </p>
          </div>
          <div className="rounded-xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">Remaining days</p>
            <p className="font-bold mt-1">{entitlements.isPro ? `${entitlements.remainingDays} days` : "—"}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          {(payments ?? []).length === 0 ? (
            <p className="text-sm text-muted-foreground">No payments recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[560px]">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="py-2 pr-4 font-medium">Order ID</th>
                    <th className="py-2 pr-4 font-medium">Provider</th>
                    <th className="py-2 pr-4 font-medium">Plan</th>
                    <th className="py-2 pr-4 font-medium">Amount</th>
                    <th className="py-2 pr-4 font-medium">Status</th>
                    <th className="py-2 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {(payments ?? []).map((p) => (
                    <tr key={p.id} className="border-b border-border/60 last:border-none">
                      <td className="py-2.5 pr-4 font-mono text-xs">{p.transaction_id}</td>
                      <td className="py-2.5 pr-4 uppercase">{p.provider}</td>
                      <td className="py-2.5 pr-4">{p.duration_days} days</td>
                      <td className="py-2.5 pr-4">{Number(p.amount_uzs).toLocaleString()} {p.currency}</td>
                      <td className="py-2.5 pr-4 capitalize">{p.status}</td>
                      <td className="py-2.5">{new Date(p.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
