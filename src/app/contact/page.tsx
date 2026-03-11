"use client";

import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Send,
  Clock,
  ShieldCheck,
  CreditCard,
  HelpCircle,
} from "lucide-react";
import { toast } from "sonner";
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

const faqs = [
  {
    icon: Clock,
    question: "How quickly will I hear back?",
    answer:
      "I respond to every inquiry within 24 hours on business days — usually much sooner.",
  },
  {
    icon: CreditCard,
    question: "Is there a cost for the initial chat?",
    answer:
      "Nope. The first consultation is always free. We\u2019ll figure out if we\u2019re a good fit before any money changes hands.",
  },
  {
    icon: ShieldCheck,
    question: "Will I be locked into a contract?",
    answer:
      "No long-term contracts. I work on a per-project basis, and you own everything I build for you.",
  },
  {
    icon: HelpCircle,
    question: "I\u2019m not sure what I need yet.",
    answer:
      "That\u2019s completely fine! Just describe your challenge or goal in the message and we\u2019ll explore solutions together.",
  },
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    // Simulate submission delay (client-side only / static export)
    await new Promise((r) => setTimeout(r, 1200));

    setLoading(false);

    // Reset the form
    const form = e.currentTarget;
    form.reset();

    toast.success("Message sent!", {
      description:
        "Thanks for reaching out. I\u2019ll review your message and get back to you within 24 hours.",
    });
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Let&apos;s Build Something Together
          </h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Ready to modernize your business? Have a question about what&apos;s
            possible? Fill out the form below and I&apos;ll get back to you
            within 24 hours — or reach out directly if you prefer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Your name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone (optional)</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="(604) 555-1234"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="businessType">Business Type</Label>
                      <Select name="businessType">
                        <SelectTrigger id="businessType">
                          <SelectValue placeholder="Select your industry..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="retail">
                            Retail / E-Commerce
                          </SelectItem>
                          <SelectItem value="restaurant">
                            Restaurant / Food & Beverage
                          </SelectItem>
                          <SelectItem value="health">
                            Health & Wellness
                          </SelectItem>
                          <SelectItem value="professional">
                            Professional Services
                          </SelectItem>
                          <SelectItem value="trades">
                            Trades / Contractors
                          </SelectItem>
                          <SelectItem value="creative">
                            Creative / Design
                          </SelectItem>
                          <SelectItem value="nonprofit">Non-Profit</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">
                      What are you interested in?
                    </Label>
                    <Select name="service">
                      <SelectTrigger id="service">
                        <SelectValue placeholder="Select a service..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="website">
                          Website / Web App
                        </SelectItem>
                        <SelectItem value="booking">
                          Booking / Scheduling System
                        </SelectItem>
                        <SelectItem value="portal">
                          Customer Portal
                        </SelectItem>
                        <SelectItem value="dashboard">
                          Dashboard / Analytics
                        </SelectItem>
                        <SelectItem value="consulting">
                          IT Consulting
                        </SelectItem>
                        <SelectItem value="other">Something Else</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me a bit about your business and what you're looking for — even a rough idea is a great starting point."
                      rows={5}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full sm:w-auto"
                    disabled={loading}
                  >
                    {loading ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Direct Contact */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Direct Contact</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm">
                    <Mail className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Email</p>
                      <a
                        href="mailto:hello@webcraftstudio.ca"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        hello@webcraftstudio.ca
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-sm">
                    <Phone className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <a
                        href="tel:+16045551234"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        (604) 555-1234
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-sm">
                    <MapPin className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-muted-foreground">
                        Vancouver, BC, Canada
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-sm">
                    <Clock className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Response Time</p>
                      <p className="text-muted-foreground">
                        Within 24 hours on business days
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Free Consultation CTA */}
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Free Consultation</h3>
                <p className="text-sm opacity-90">
                  Not sure what you need? Book a free 30-minute call and
                  we&apos;ll figure it out together. No pressure, no
                  obligation.
                </p>
              </CardContent>
            </Card>

            {/* FAQ Reassurance */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Common Questions</h3>
                <ul className="space-y-4">
                  {faqs.map((faq) => {
                    const Icon = faq.icon;
                    return (
                      <li key={faq.question} className="flex items-start gap-3">
                        <Icon className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">{faq.question}</p>
                          <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
