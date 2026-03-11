"use client";

import { useState } from "react";
import { CheckCircle2, Mail, ToggleLeft, ToggleRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDemoTheme } from "../_components/DemoThemeProvider";

interface FieldConfig {
  id: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select";
  placeholder: string;
  required: boolean;
  enabled: boolean;
  options?: string[];
}

export function ContactFormDemo() {
  const { labels } = useDemoTheme();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [fields, setFields] = useState<FieldConfig[]>([
    { id: "name", label: "Full Name", type: "text", placeholder: "Your name", required: true, enabled: true },
    { id: "email", label: "Email", type: "email", placeholder: "you@example.com", required: true, enabled: true },
    { id: "phone", label: "Phone", type: "tel", placeholder: "(604) 555-1234", required: false, enabled: true },
    { id: "company", label: "Business Name", type: "text", placeholder: "Your business", required: false, enabled: true },
    { id: "service", label: `Type of ${labels.appointment}`, type: "select", placeholder: "Select...", required: false, enabled: true, options: labels.services.map((s) => s.name) },
    { id: "message", label: "Message", type: "textarea", placeholder: `Tell us about what you need...`, required: true, enabled: true },
  ]);

  function toggleField(id: string) {
    setFields((prev) =>
      prev.map((f) =>
        f.id === id && !f.required ? { ...f, enabled: !f.enabled } : f
      )
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2">
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle2 className="h-16 w-16 text-chart-2 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">Message Sent!</h2>
              <p className="text-muted-foreground mb-4">
                {labels.customer}, thank you for reaching out. We&apos;ll get back to you within 24
                hours.
              </p>

              {/* Mock email preview */}
              <Card className="max-w-md mx-auto text-left mt-6">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    Confirmation Email Preview
                  </div>
                  <div className="text-sm space-y-1 border-t border-border pt-3">
                    <p>
                      <strong>From:</strong> noreply@
                      {labels.tagline.toLowerCase().replace(/\s/g, "")}
                      .ca
                    </p>
                    <p>
                      <strong>Subject:</strong> We received your message!
                    </p>
                    <p className="pt-2 text-muted-foreground">
                      Hi there, thanks for contacting us. A member of our team
                      will review your inquiry and respond within 24 hours...
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Button onClick={() => setSubmitted(false)} className="mt-6">
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {fields
                .filter((f) => f.enabled)
                .map((field) => (
                  <div key={field.id} className="space-y-2">
                    <Label htmlFor={`demo-${field.id}`}>
                      {field.label}
                      {field.required && (
                        <span className="text-destructive ml-1">*</span>
                      )}
                    </Label>
                    {field.type === "textarea" ? (
                      <Textarea
                        id={`demo-${field.id}`}
                        placeholder={field.placeholder}
                        required={field.required}
                        rows={4}
                      />
                    ) : field.type === "select" && field.options ? (
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder={field.placeholder} />
                        </SelectTrigger>
                        <SelectContent>
                          {field.options.map((opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input
                        id={`demo-${field.id}`}
                        type={field.type}
                        placeholder={field.placeholder}
                        required={field.required}
                      />
                    )}
                  </div>
                ))}
              <Button type="submit" disabled={loading} className="w-full sm:w-auto">
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          )}
        </div>

        {/* Field toggles sidebar */}
        <div>
          <h3 className="text-sm font-semibold mb-3">Customize Fields</h3>
          <p className="text-xs text-muted-foreground mb-4">
            Toggle fields on/off to see how the form adapts. Required fields
            can&apos;t be disabled.
          </p>
          <div className="space-y-2">
            {fields.map((field) => (
              <button
                key={field.id}
                onClick={() => toggleField(field.id)}
                disabled={field.required}
                className={`w-full flex items-center justify-between p-3 rounded-lg border text-sm transition-all ${
                  field.enabled
                    ? "border-primary/30 bg-primary/5"
                    : "border-border/50 opacity-60"
                } ${field.required ? "cursor-default" : "cursor-pointer hover:border-primary/50"}`}
              >
                <span className="font-medium">{field.label}</span>
                <div className="flex items-center gap-2">
                  {field.required && (
                    <span className="text-xs text-muted-foreground">
                      Required
                    </span>
                  )}
                  {field.enabled ? (
                    <ToggleRight className="h-5 w-5 text-primary" />
                  ) : (
                    <ToggleLeft className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
