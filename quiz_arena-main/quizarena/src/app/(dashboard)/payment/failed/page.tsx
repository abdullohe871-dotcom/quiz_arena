import { redirect } from "next/navigation";
import Link from "next/link";
import { XCircle } from "lucide-react";
import { PAYMENTS_ENABLED } from "@/config/site";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PaymentFailedPage() {
  if (!PAYMENTS_ENABLED) redirect("/subjects");

  return (
    <div className="max-w-lg mx-auto py-8 qf-reveal-in">
      <Card>
        <CardContent className="p-8 text-center space-y-5">
          <XCircle className="h-12 w-12 text-destructive mx-auto" />
          <h1 className="text-2xl font-bold">Payment failed</h1>
          <p className="text-sm text-muted-foreground">
            Your card was not charged or the payment was cancelled. You can retry whenever you are ready.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link href="/checkout">
              <Button>Try again</Button>
            </Link>
            <Link href="/pricing">
              <Button variant="outline">Back to Pricing</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
