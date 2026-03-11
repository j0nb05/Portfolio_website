"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Send, CheckCircle2, Printer, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDemoTheme } from "../_components/DemoThemeProvider";
import { PaymentFlow } from "../_components/PaymentFlow";

interface LineItem {
  id: number;
  description: string;
  quantity: number;
  rate: number;
}

const mockClients = [
  { name: "Sarah Chen", email: "sarah@example.com" },
  { name: "Mike Wilson", email: "mike@example.com" },
  { name: "Priya Patel", email: "priya@example.com" },
  { name: "Jordan Lee", email: "jordan@example.com" },
];

export function InvoiceDemo() {
  const { labels } = useDemoTheme();
  const [sent, setSent] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paid, setPaid] = useState(false);
  const [client, setClient] = useState("");
  const [taxRate, setTaxRate] = useState(12);
  const [items, setItems] = useState<LineItem[]>([
    { id: 1, description: labels.services[0]?.name || "Service", quantity: 1, rate: labels.services[0]?.price || 100 },
  ]);

  useEffect(() => {
    setItems([
      { id: 1, description: labels.services[0]?.name || "Service", quantity: 1, rate: labels.services[0]?.price || 100 },
    ]);
  }, [labels]);

  let nextId = items.length + 1;

  function addItem() {
    setItems((prev) => [
      ...prev,
      { id: nextId++, description: "", quantity: 1, rate: 0 },
    ]);
  }

  function removeItem(id: number) {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }

  function updateItem(id: number, field: keyof LineItem, value: string | number) {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, [field]: value } : i))
    );
  }

  const subtotal = items.reduce((s, i) => s + i.quantity * i.rate, 0);
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;

  const selectedClient = mockClients.find((c) => c.name === client);

  if (sent && showPayment && !paid) {
    return (
      <div className="p-6 sm:p-8">
        <PaymentFlow
          amount={total}
          description={`Invoice #INV-1046 for ${selectedClient?.name || "client"}`}
          onSuccess={() => { setPaid(true); setShowPayment(false); }}
          onCancel={() => setShowPayment(false)}
          buttonLabel="Pay Invoice"
        />
      </div>
    );
  }

  if (sent) {
    return (
      <div className="p-6 sm:p-8">
        <div className="max-w-md mx-auto text-center py-8">
          <CheckCircle2 className="h-16 w-16 text-chart-2 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">
            {paid ? "Invoice Paid!" : "Invoice Sent!"}
          </h2>
          <p className="text-muted-foreground mb-4">
            {paid
              ? `Payment of $${total.toFixed(2)} received from ${selectedClient?.name || "the client"}.`
              : `Invoice has been emailed to ${selectedClient?.email || "the client"}.`}
          </p>
          {!paid && (
            <Button
              variant="outline"
              className="mb-3 w-full max-w-xs"
              onClick={() => setShowPayment(true)}
            >
              <CreditCard className="h-4 w-4 mr-2" />
              Simulate Client Payment
            </Button>
          )}
          <Button
            className="w-full max-w-xs"
            onClick={() => {
              setSent(false);
              setPaid(false);
              setShowPayment(false);
              setClient("");
              setItems([{ id: 1, description: "", quantity: 1, rate: 0 }]);
            }}
          >
            Create Another Invoice
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Invoice builder */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Create Invoice</h2>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{labels.customer}</Label>
              <Select value={client} onValueChange={(v) => setClient(v ?? "")}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a client..." />
                </SelectTrigger>
                <SelectContent>
                  {mockClients.map((c) => (
                    <SelectItem key={c.name} value={c.name}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-3">
                <Label>Line Items</Label>
                <Button variant="outline" size="sm" onClick={addItem}>
                  <Plus className="h-3 w-3 mr-1" />
                  Add Item
                </Button>
              </div>

              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="flex items-end gap-2">
                    <div className="flex-1 space-y-1">
                      <label className="text-xs text-muted-foreground">
                        Description
                      </label>
                      <Input
                        value={item.description}
                        onChange={(e) =>
                          updateItem(item.id, "description", e.target.value)
                        }
                        placeholder="Service description"
                        className="text-sm"
                      />
                    </div>
                    <div className="w-16 space-y-1">
                      <label className="text-xs text-muted-foreground">
                        Qty
                      </label>
                      <Input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                          updateItem(item.id, "quantity", parseInt(e.target.value) || 1)
                        }
                        className="text-sm"
                      />
                    </div>
                    <div className="w-24 space-y-1">
                      <label className="text-xs text-muted-foreground">
                        Rate ($)
                      </label>
                      <Input
                        type="number"
                        min={0}
                        value={item.rate}
                        onChange={(e) =>
                          updateItem(item.id, "rate", parseFloat(e.target.value) || 0)
                        }
                        className="text-sm"
                      />
                    </div>
                    <div className="w-20 text-right">
                      <label className="text-xs text-muted-foreground block">
                        Total
                      </label>
                      <p className="text-sm font-medium py-2">
                        ${(item.quantity * item.rate).toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Tax Rate (%)</Label>
              <Input
                type="number"
                value={taxRate}
                onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                className="w-24"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                onClick={() => setSent(true)}
                disabled={!client || items.length === 0}
                className="flex-1"
              >
                <Send className="h-4 w-4 mr-2" />
                Send Invoice
              </Button>
              <Button variant="outline">
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
            </div>
          </div>
        </div>

        {/* Live preview */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Live Preview</h2>
          <Card className="border-2">
            <CardContent className="p-6">
              {/* Invoice header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-primary">
                    {labels.tagline}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {labels.businessType}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Vancouver, BC
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-muted-foreground/30">
                    INVOICE
                  </p>
                  <p className="text-xs text-muted-foreground">
                    #INV-{String(1046).padStart(4, "0")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date().toLocaleDateString("en-CA")}
                  </p>
                </div>
              </div>

              {/* Bill to */}
              <div className="mb-6">
                <p className="text-xs text-muted-foreground font-medium mb-1">
                  Bill To:
                </p>
                {selectedClient ? (
                  <div className="text-sm">
                    <p className="font-medium">{selectedClient.name}</p>
                    <p className="text-muted-foreground">
                      {selectedClient.email}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground italic">
                    Select a client...
                  </p>
                )}
              </div>

              <Separator className="my-4" />

              {/* Line items */}
              <div className="space-y-2 mb-4">
                <div className="grid grid-cols-12 text-xs text-muted-foreground font-medium">
                  <div className="col-span-6">Description</div>
                  <div className="col-span-2 text-right">Qty</div>
                  <div className="col-span-2 text-right">Rate</div>
                  <div className="col-span-2 text-right">Amount</div>
                </div>
                {items.map((item) => (
                  <div key={item.id} className="grid grid-cols-12 text-sm">
                    <div className="col-span-6">
                      {item.description || (
                        <span className="text-muted-foreground italic">
                          No description
                        </span>
                      )}
                    </div>
                    <div className="col-span-2 text-right">{item.quantity}</div>
                    <div className="col-span-2 text-right">
                      ${item.rate.toFixed(2)}
                    </div>
                    <div className="col-span-2 text-right font-medium">
                      ${(item.quantity * item.rate).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              {/* Totals */}
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Tax ({taxRate}%)
                  </span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 text-xs text-muted-foreground text-center">
                Payment due within 14 days. Thank you for your business!
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
