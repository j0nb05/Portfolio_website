"use client";

import { useState } from "react";
import { CreditCard, Lock, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

type PaymentStep = "form" | "processing" | "success";

interface PaymentFlowProps {
  amount: number;
  description: string;
  onSuccess?: () => void;
  onCancel?: () => void;
  buttonLabel?: string;
}

export function PaymentFlow({
  amount,
  description,
  onSuccess,
  onCancel,
  buttonLabel = "Pay Now",
}: PaymentFlowProps) {
  const [step, setStep] = useState<PaymentStep>("form");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  function formatCardNumber(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  }

  function formatExpiry(val: string) {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStep("processing");
    setTimeout(() => {
      setStep("success");
      setTimeout(() => onSuccess?.(), 1500);
    }, 1800);
  }

  if (step === "success") {
    return (
      <div className="text-center py-8 px-6">
        <CheckCircle2 className="h-14 w-14 text-chart-2 mx-auto mb-3" />
        <h3 className="text-lg font-semibold mb-1">Payment Successful!</h3>
        <p className="text-sm text-muted-foreground">
          ${amount.toFixed(2)} has been charged. A receipt has been sent to your email.
        </p>
      </div>
    );
  }

  if (step === "processing") {
    return (
      <div className="text-center py-12 px-6">
        <Loader2 className="h-10 w-10 text-primary mx-auto mb-3 animate-spin" />
        <h3 className="text-lg font-semibold mb-1">Processing Payment...</h3>
        <p className="text-sm text-muted-foreground">
          Please don&apos;t close this window.
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-sm mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <Lock className="h-4 w-4 text-muted-foreground" />
        <span className="text-xs text-muted-foreground font-medium">
          Secure Payment
        </span>
      </div>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>

      <div className="flex justify-between items-baseline mb-4">
        <span className="text-sm text-muted-foreground">Total</span>
        <span className="text-2xl font-bold">${amount.toFixed(2)}</span>
      </div>

      <Separator className="mb-4" />

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1.5">
          <Label className="text-xs">Card Number</Label>
          <div className="relative">
            <Input
              value={cardNumber}
              onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
              placeholder="4242 4242 4242 4242"
              className="pr-10 text-sm"
              maxLength={19}
            />
            <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs">Expiry</Label>
            <Input
              value={expiry}
              onChange={(e) => setExpiry(formatExpiry(e.target.value))}
              placeholder="MM/YY"
              className="text-sm"
              maxLength={5}
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs">CVC</Label>
            <Input
              value={cvc}
              onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="123"
              className="text-sm"
              maxLength={4}
            />
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button type="submit" className="flex-1">
            {buttonLabel}
          </Button>
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>

      <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <Lock className="h-3 w-3" />
        <span>Powered by Stripe · Demo only</span>
      </div>
    </div>
  );
}
