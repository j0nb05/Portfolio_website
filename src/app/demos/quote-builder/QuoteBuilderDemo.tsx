"use client";

import { useState } from "react";
import { CheckCircle2, Plus, Minus, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useDemoTheme } from "../_components/DemoThemeProvider";
import { PaymentFlow } from "../_components/PaymentFlow";

interface QuoteItem {
  name: string;
  price: number;
  quantity: number;
  duration: string;
}

export function QuoteBuilderDemo() {
  const { labels } = useDemoTheme();
  const [step, setStep] = useState<"services" | "details" | "summary">("services");
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [notes, setNotes] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [showPayment, setShowPayment] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  function toggleItem(service: (typeof labels.services)[0]) {
    setItems((prev) => {
      const exists = prev.find((i) => i.name === service.name);
      if (exists) return prev.filter((i) => i.name !== service.name);
      return [
        ...prev,
        { name: service.name, price: service.price, quantity: 1, duration: service.duration },
      ];
    });
  }

  function updateQuantity(name: string, delta: number) {
    setItems((prev) =>
      prev.map((i) =>
        i.name === name
          ? { ...i, quantity: Math.max(1, i.quantity + delta) }
          : i
      )
    );
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = subtotal * (labels.taxRate / 100);
  const total = subtotal + tax;
  const payAmount = labels.depositPercent > 0 ? total * (labels.depositPercent / 100) : total;

  if (step === "summary") {
    if (paymentComplete) {
      return (
        <div className="p-6 sm:p-8">
          <div className="max-w-lg mx-auto text-center py-8">
            <CheckCircle2 className="h-14 w-14 text-chart-2 mx-auto mb-3" />
            <h2 className="text-2xl font-semibold mb-1">Quote Accepted &amp; Payment Received</h2>
            <p className="text-muted-foreground text-sm mt-1">
              A confirmation has been sent to {contact.email}
            </p>
            <Button
              onClick={() => {
                setStep("services");
                setItems([]);
                setNotes("");
                setContact({ name: "", email: "", phone: "" });
                setShowPayment(false);
                setPaymentComplete(false);
              }}
              className="mt-6"
            >
              Create Another Quote
            </Button>
          </div>
        </div>
      );
    }

    if (showPayment) {
      return (
        <div className="p-6 sm:p-8">
          <div className="max-w-lg mx-auto">
            <PaymentFlow
              amount={payAmount}
              description={`Quote for ${contact.name} — ${items.length} service${items.length === 1 ? "" : "s"}${labels.depositPercent > 0 ? ` (${labels.depositPercent}% deposit)` : ""}`}
              buttonLabel={labels.depositPercent > 0 ? `Accept & Pay Deposit ($${payAmount.toFixed(2)})` : `Accept & Pay ($${payAmount.toFixed(2)})`}
              onSuccess={() => setPaymentComplete(true)}
              onCancel={() => setShowPayment(false)}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="p-6 sm:p-8">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-6">
            <CheckCircle2 className="h-12 w-12 text-chart-2 mx-auto mb-3" />
            <h2 className="text-2xl font-semibold">Quote Generated!</h2>
            <p className="text-muted-foreground text-sm mt-1">
              This quote has been sent to {contact.email}
            </p>
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">
                    {labels.tagline}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Prepared for {contact.name}
                  </p>
                </div>
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>

              <Separator className="my-4" />

              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between text-sm"
                  >
                    <div>
                      <span className="font-medium">{item.name}</span>
                      {item.quantity > 1 && (
                        <span className="text-muted-foreground">
                          {" "}
                          &times; {item.quantity}
                        </span>
                      )}
                    </div>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-1 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax ({labels.taxRate}%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-base pt-2">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="text-xs text-muted-foreground text-center mt-4">
                {labels.paymentTerms}
              </div>

              {notes && (
                <>
                  <Separator className="my-4" />
                  <div className="text-sm">
                    <p className="text-muted-foreground font-medium mb-1">
                      Notes:
                    </p>
                    <p className="text-muted-foreground">{notes}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-3 mt-6">
            <Button
              onClick={() => {
                setStep("services");
                setItems([]);
                setNotes("");
                setContact({ name: "", email: "", phone: "" });
              }}
              variant="outline"
              className="flex-1"
            >
              Create Another Quote
            </Button>
            <Button
              onClick={() => setShowPayment(true)}
              className="flex-1"
            >
              {labels.depositPercent > 0
                ? `Accept & Pay Deposit ($${payAmount.toFixed(2)})`
                : `Accept & Pay ($${payAmount.toFixed(2)})`}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "details") {
    return (
      <div className="p-6 sm:p-8">
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-semibold mb-1">Get Your {labels.businessType} Quote</h2>
          <p className="text-sm text-muted-foreground mb-6">
            We&apos;ll send your {labels.businessType} quote to your email.
          </p>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input
                placeholder="Your name"
                value={contact.name}
                onChange={(e) => setContact((p) => ({ ...p, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={contact.email}
                onChange={(e) => setContact((p) => ({ ...p, email: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Additional Notes (optional)</Label>
              <Input
                placeholder="Any specific details..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button variant="outline" onClick={() => setStep("services")} className="flex-1">
              Back
            </Button>
            <Button
              onClick={() => setStep("summary")}
              disabled={!contact.name || !contact.email}
              className="flex-1"
            >
              Generate Quote
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4">
            Select Services
          </h2>
          <div className="space-y-2">
            {labels.services.map((service) => {
              const selected = items.find((i) => i.name === service.name);
              return (
                <button
                  key={service.name}
                  onClick={() => toggleItem(service)}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${
                    selected
                      ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                      : "border-border/50 hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium">{service.name}</span>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {service.price > 0 ? `$${service.price}` : "Free"}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {service.duration}
                        </span>
                      </div>
                    </div>
                    {selected && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateQuantity(service.name, -1);
                          }}
                          className="p-1 rounded bg-muted hover:bg-muted-foreground/10"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-semibold w-6 text-center">
                          {selected.quantity}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateQuantity(service.name, 1);
                          }}
                          className="p-1 rounded bg-muted hover:bg-muted-foreground/10"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Running total sidebar */}
        <div>
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">Quote Summary</h3>
              {items.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Select services to build your quote.
                </p>
              ) : (
                <>
                  <div className="space-y-2 text-sm">
                    {items.map((item) => (
                      <div key={item.name} className="flex justify-between">
                        <span className="text-muted-foreground">
                          {item.name}
                          {item.quantity > 1 && ` ×${item.quantity}`}
                        </span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <Separator className="my-3" />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax ({labels.taxRate}%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold mt-2">
                    <span>Estimated Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <Button
                    onClick={() => setStep("details")}
                    className="w-full mt-4"
                    size="sm"
                  >
                    Continue
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
