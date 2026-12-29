"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PaidPlanId, PaymentProviderId } from "@/lib/payments/plans";

const PLAN_DISPLAY: Record<PaidPlanId, { title: string; price: string; regular: string; days: number }> = {
  pro_monthly: {
    title: "Pro — 1 Month",
    price: "48 000 so'm",
    regular: "68 000 so'm",
    days: 30,
  },
  pro_quarterly: {
    title: "Pro — 3 Months",
    price: "133 000 so'm",
    regular: "204 000 so'm",
    days: 90,
  },
};

export function CheckoutView({ initialPlan }: { initialPlan: PaidPlanId }) {
  const [plan, setPlan] = useState<PaidPlanId>(initialPlan);
  const [provider, setProvider] = useState<PaymentProviderId>("payme");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selected = PLAN_DISPLAY[plan];

  async function handlePay() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/payments/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, provider }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create payment.");
        setLoading(false);
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setError("Network error while creating payment.");
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 qf-reveal-in">
      <Link
        href="/pricing"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Pricing
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Checkout</CardTitle>
          <CardDescription>Choose your subscription duration and Uzbekistan payment provider.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Plan selector */}
          <div className="grid sm:grid-cols-2 gap-3">
            {(["pro_monthly", "pro_quarterly"] as const).map((id) => {
              const item = PLAN_DISPLAY[id];
              const active = plan === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPlan(id)}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition-all",
                    active ? "border-primary bg-secondary/60 ring-2 ring-primary/20" : "border-border hover:border-primary/40"
                  )}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">{item.title}</span>
                    <Badge variant="outline">{item.days} days</Badge>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold">{item.price}</span>
                    <span className="text-xs text-muted-foreground line-through">{item.regular}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Provider selector */}
          <div className="space-y-2">
            <p className="text-sm font-medium">Payment provider</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { id: "payme" as const, name: "Payme", desc: "UZCARD, HUMO via Payme Business" },
                { id: "click" as const, name: "Click", desc: "UZCARD, HUMO via Click SHOP-API" },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProvider(p.id)}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition-all",
                    provider === p.id
                      ? "border-primary bg-secondary/60 ring-2 ring-primary/20"
                      : "border-border hover:border-primary/40"
                  )}
                >
                  <p className="font-bold text-base">{p.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{p.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="rounded-2xl bg-muted/50 p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">{selected.title}</p>
              <p className="text-xs text-muted-foreground">Duration: {selected.days} days</p>
            </div>
            <p className="text-2xl font-extrabold text-primary">{selected.price}</p>
          </div>

          {error && (
            <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs text-destructive">
              {error}
            </p>
          )}

          <Button className="w-full h-11" onClick={handlePay} disabled={loading}>
            {loading ? "Redirecting..." : `Pay ${selected.price} with ${provider === "payme" ? "Payme" : "Click"}`}
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Pro activates only after server-side signature verification.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
