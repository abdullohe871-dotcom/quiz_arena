"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import { PLAN_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/client";
import type { PaymentEvent, Subscription } from "@/types/database";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type BillingOption = "1m" | "3m";

function formatUzs(amount: number): string {
  return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function PricingView({
  subscription,
  paymentEvents,
}: {
  subscription: Subscription | null;
  paymentEvents: PaymentEvent[];
}) {
  const { t } = useI18n();
  const [billing, setBilling] = useState<BillingOption>("1m");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedNotice, setSelectedNotice] = useState<string | null>(null);

  const isPro = subscription?.plan === "pro" && subscription.status === "active";
  const proCfg = PLAN_CONFIG.pro;

  const activePrice =
    billing === "1m" ? proCfg.monthlyPriceUzs ?? 48000 : proCfg.quarterlyPriceUzs ?? 133000;
  const regularPrice =
    billing === "1m" ? proCfg.monthlyRegularUzs ?? 68000 : proCfg.quarterlyRegularUzs ?? 204000;
  const periodLabel = billing === "1m" ? t.pricing.perMonth : t.pricing.perQuarter;
  const badgeLabel = billing === "1m" ? t.pricing.discountBadge1m : t.pricing.discountBadge3m;
  const savingsLabel = billing === "1m" ? t.pricing.savings1m : t.pricing.savings3m;

  return (
    <div className="space-y-12 qf-reveal-in">
      {/* Header & Billing Switch */}
      <section className="text-center space-y-5 max-w-2xl mx-auto">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {t.pricing.title}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">{t.pricing.subtitle}</p>
        </div>

        <div
          role="group"
          aria-label="Billing interval"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1.5 shadow-qf-card"
        >
          {(["1m", "3m"] as const).map((opt) => {
            const active = billing === opt;
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setBilling(opt);
                  setSelectedNotice(null);
                }}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 flex items-center gap-2",
                  active
                    ? "bg-qf-primary text-white shadow-qf"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{opt === "1m" ? t.pricing.monthly : t.pricing.quarterly}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-bold whitespace-nowrap",
                    active ? "bg-white/20 text-white" : "bg-secondary text-primary"
                  )}
                >
                  {opt === "1m" ? t.pricing.discountBadge1m : t.pricing.discountBadge3m}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
        {/* Standard Plan */}
        <article className="flex flex-col rounded-2xl border border-border bg-card p-8 shadow-qf-card transition-transform duration-200 hover:-translate-y-1">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="text-xl font-bold text-foreground">{t.pricing.standardName}</h2>
            {!isPro && <Badge>{t.pricing.currentBadge}</Badge>}
          </div>
          <p className="text-sm text-muted-foreground mb-6">{t.pricing.standardDesc}</p>

          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-4xl font-extrabold tracking-tight text-foreground">
              {t.pricing.freePrice}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {t.pricing.alwaysFree}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mb-6 min-h-[20px]">{t.pricing.freeNote}</p>

          <Link
            href="/explore"
            className="mb-7 inline-flex h-11 w-full items-center justify-center rounded-xl border border-primary/35 bg-card text-sm font-semibold text-primary transition-all hover:bg-secondary hover:border-primary"
          >
            {t.pricing.getStarted}
          </Link>

          <ul className="space-y-3 text-sm mt-auto">
            {t.pricing.standardFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Check className="h-3 w-3" />
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </article>

        {/* Pro Plan */}
        <article className="relative flex flex-col rounded-2xl border-2 border-primary bg-card p-8 shadow-qf transition-transform duration-200 hover:-translate-y-1">
          <span className="absolute -top-3.5 right-7 rounded-full bg-qf-deep px-3.5 py-1 text-xs font-bold tracking-wide text-white shadow-qf">
            {badgeLabel}
          </span>

          <div className="flex items-center justify-between gap-2 mb-2">
            <h2 className="text-xl font-bold text-foreground">{t.pricing.proName}</h2>
            {isPro && <Badge variant="pro">{t.pricing.currentBadge}</Badge>}
          </div>
          <p className="text-sm text-muted-foreground mb-6">{t.pricing.proDesc}</p>

          <div className="flex items-baseline gap-2.5 flex-wrap mb-1">
            <span className="text-4xl font-extrabold tracking-tight text-foreground">
              {formatUzs(activePrice)} {t.pricing.currencySuffix}
            </span>
            <span className="text-base font-semibold text-muted-foreground line-through">
              {formatUzs(regularPrice)} {t.pricing.currencySuffix}
            </span>
            <span className="text-sm font-medium text-muted-foreground">{periodLabel}</span>
          </div>
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-6 min-h-[20px]">
            {savingsLabel}
          </p>

          <Link
            href={`/checkout?plan=${billing === "3m" ? "pro_quarterly" : "pro_monthly"}`}
            className="mb-7 inline-flex h-11 w-full items-center justify-center rounded-xl bg-qf-primary text-sm font-semibold text-white shadow-qf transition-all hover:brightness-105 hover:-translate-y-0.5"
          >
            {t.pricing.choosePro}
          </Link>

          {selectedNotice && (
            <p className="mb-5 rounded-xl border border-primary/25 bg-secondary/70 px-3 py-2 text-xs text-foreground">
              {selectedNotice}
            </p>
          )}

          <ul className="space-y-3 text-sm mt-auto">
            {t.pricing.proFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3 w-3" />
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* Comparison Table */}
      <section className="max-w-4xl mx-auto space-y-5">
        <h2 className="text-2xl font-bold tracking-tight text-center text-foreground">
          {t.pricing.compareTitle}
        </h2>
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[520px]">
              <thead>
                <tr className="border-b border-border bg-secondary/50 text-left">
                  <th className="py-4 px-6 font-bold text-foreground">{t.pricing.colFeature}</th>
                  <th className="py-4 px-6 font-bold text-foreground text-center w-1/4">
                    {t.pricing.colStandard}
                  </th>
                  <th className="py-4 px-6 font-bold text-primary text-center w-1/4">
                    {t.pricing.colPro}
                  </th>
                </tr>
              </thead>
              <tbody>
                {t.pricing.compareRows.map((row) => (
                  <tr key={row.feature} className="border-b border-border/70 last:border-none">
                    <td className="py-3.5 px-6 font-medium text-foreground">{row.feature}</td>
                    <td className="py-3.5 px-6 text-center text-muted-foreground">
                      {typeof row.standard === "boolean" ? (
                        row.standard ? (
                          <Check className="h-4 w-4 text-primary mx-auto" />
                        ) : (
                          <span>—</span>
                        )
                      ) : (
                        row.standard
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-center font-semibold text-primary">
                      {typeof row.pro === "boolean" ? (
                        row.pro ? (
                          <Check className="h-4 w-4 text-primary mx-auto" />
                        ) : (
                          <span>—</span>
                        )
                      ) : (
                        row.pro
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto space-y-5">
        <h2 className="text-2xl font-bold tracking-tight text-center text-foreground">
          {t.pricing.faqTitle}
        </h2>
        <div className="space-y-3">
          {t.pricing.faqItems.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-border bg-card shadow-qf-card overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm sm:text-base font-semibold text-foreground"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-primary shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Billing history */}
      {paymentEvents.length > 0 && (
        <section className="max-w-4xl mx-auto">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-base font-semibold mb-4">{t.pricing.billingHistory}</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-muted-foreground">
                      <th className="py-2 pr-4 font-medium">{t.pricing.colDate}</th>
                      <th className="py-2 pr-4 font-medium">{t.pricing.colEvent}</th>
                      <th className="py-2 pr-4 font-medium">{t.pricing.colStatus}</th>
                      <th className="py-2 font-medium">{t.pricing.colAmount}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentEvents.map((ev) => (
                      <tr key={ev.id} className="border-b border-border/60 last:border-none">
                        <td className="py-2.5 pr-4">
                          {new Date(ev.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-2.5 pr-4">{ev.event_type}</td>
                        <td className="py-2.5 pr-4">{ev.status}</td>
                        <td className="py-2.5">
                          {ev.amount_minor != null && ev.currency
                            ? `${(ev.amount_minor / 100).toFixed(2)} ${ev.currency.toUpperCase()}`
                            : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>
      )}
    </div>
  );
}
