"use client";

import { useState } from "react";
import { MapPin, Mail, Phone, Send, CheckCircle2 } from "lucide-react";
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

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Simulate submission delay
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Let&apos;s Talk
          </h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Ready to get started? Have questions? Fill out the form below and
            I&apos;ll get back to you within 24 hours. Or reach out directly —
            I&apos;m always happy to chat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {submitted ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <CheckCircle2 className="h-12 w-12 text-chart-2 mx-auto mb-4" />
                  <h2 className="text-2xl font-semibold">Message Sent!</h2>
                  <p className="mt-2 text-muted-foreground">
                    Thanks for reaching out. I&apos;ll review your message and get
                    back to you within 24 hours.
                  </p>
                </CardContent>
              </Card>
            ) : (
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
                        <Label htmlFor="business">Business Name (optional)</Label>
                        <Input
                          id="business"
                          name="business"
                          placeholder="Your business"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service">What are you interested in?</Label>
                      <Select name="service">
                        <SelectTrigger>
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
                          <SelectItem value="other">
                            Something Else
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell me about your project or what you're looking for..."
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
            )}
          </div>

          <div className="space-y-6">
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
                </ul>
              </CardContent>
            </Card>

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
          </div>
        </div>
      </div>
    </section>
  );
}
