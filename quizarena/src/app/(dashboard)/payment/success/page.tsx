"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { PAYMENTS_ENABLED } from "@/config/site";
import { CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PaymentStatus {
  id: string;
  provider: string;
  transaction_id: string;
  amount_uzs: number;
  status: "pending" | "paid" | "failed" | "cancelled";
  plan: string;
  duration_days: number;
}

export default function PaymentSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  useEffect(() => { if (!PAYMENTS_ENABLED) router.replace('/subjects'); }, [router]);
  const paymentId = searchParams.get("payment");
  const [payment, setPayment] = useState<PaymentStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!paymentId) {
      setError("Missing payment ID.");
      return;
    }

    let cancelled = false;
    const poll = async () => {
      const res = await fetch(`/api/payments/${paymentId}/status`);
      if (!res.ok) {
        if (!cancelled) setError("Could not verify payment status.");
        return;
      }
      const data = await res.json();
      if (!cancelled) setPayment(data.payment);
      if (data.payment?.status === "pending" && !cancelled) {
        setTimeout(poll, 2500);
      }
    };
    void poll();
    return () => {
      cancelled = true;
    };
  }, [paymentId]);

  return (
    <div className="max-w-lg mx-auto py-8 qf-reveal-in">
      <Card>
        <CardContent className="p-8 text-center space-y-5">
          {error ? (
            <>
              <AlertTriangle className="h-12 w-12 text-destructive mx-auto" />
              <h1 className="text-xl font-bold">Verification error</h1>
              <p className="text-sm text-muted-foreground">{error}</p>
            </>
          ) : !payment || payment.status === "pending" ? (
            <>
              <Clock className="h-12 w-12 text-primary mx-auto animate-pulse" />
              <h1 className="text-xl font-bold">Waiting for payment confirmation</h1>
              <p className="text-sm text-muted-foreground">
                We only activate Pro after receiving a verified callback from {payment?.provider || "your payment provider"}.
              </p>
            </>
          ) : payment.status === "paid" ? (
            <>
              <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
              <h1 className="text-2xl font-bold">Pro Activated!</h1>
              <p className="text-sm text-muted-foreground">
                Transaction {payment.transaction_id} confirmed ({payment.duration_days} days).
              </p>
            </>
          ) : (
            <>
              <AlertTriangle className="h-12 w-12 text-destructive mx-auto" />
              <h1 className="text-xl font-bold">Payment {payment.status}</h1>
              <p className="text-sm text-muted-foreground">Please retry from checkout.</p>
            </>
          )}

          <div className="flex justify-center gap-3 pt-2">
            <Link href="/subscription">
              <Button variant="outline">View Subscription</Button>
            </Link>
            <Link href="/explore">
              <Button>Go to Dashboard</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
