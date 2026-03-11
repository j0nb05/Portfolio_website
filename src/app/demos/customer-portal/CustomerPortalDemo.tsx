"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Calendar,
  FileText,
  MessageSquare,
  User,
  LogIn,
  X,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDemoTheme } from "../_components/DemoThemeProvider";

type AppointmentStatus = "upcoming" | "completed" | "cancelled";

interface Appointment {
  id: number;
  service: string;
  date: string;
  time: string;
  status: AppointmentStatus;
}

function getMockAppointments(labels: { services: { name: string }[] }): Appointment[] {
  return [
    { id: 1, service: labels.services[0]?.name || "Service", date: "Mar 15, 2026", time: "10:00 AM", status: "upcoming" },
    { id: 2, service: labels.services[1]?.name || labels.services[0]?.name || "Service", date: "Mar 8, 2026", time: "2:00 PM", status: "completed" },
    { id: 3, service: labels.services[2]?.name || labels.services[0]?.name || "Service", date: "Feb 22, 2026", time: "11:00 AM", status: "completed" },
  ];
}

function getMockInvoices(services: { name: string; price: number }[]) {
  return [
    { id: "INV-1042", amount: services[0]?.price ?? 350, date: "Mar 1, 2026", status: "paid" as const },
    { id: "INV-1038", amount: services[1]?.price ?? 200, date: "Feb 15, 2026", status: "paid" as const },
    { id: "INV-1045", amount: services[2]?.price ?? 500, date: "Mar 10, 2026", status: "pending" as const },
  ];
}

function getMockMessages(labels: { appointment: string; businessType: string; services: { name: string }[] }) {
  return [
    { id: 1, from: "Support Team", message: `Your ${labels.appointment.toLowerCase()} for ${labels.services[0]?.name || "service"} has been confirmed for March 15.`, date: "Mar 10", read: false },
    { id: 2, from: "Billing", message: `Invoice INV-1045 from ${labels.businessType} has been sent. Payment due in 14 days.`, date: "Mar 10", read: false },
    { id: 3, from: "Support Team", message: `Thank you for your recent ${labels.appointment.toLowerCase()}! We hope you enjoyed your experience at ${labels.businessType}.`, date: "Feb 22", read: true },
  ];
}

export function CustomerPortalDemo() {
  const { labels } = useDemoTheme();
  const portalUser = labels.recentCustomers[0] ?? { name: "Customer", email: "customer@example.com", phone: "(604) 555-0000" };
  const [loggedIn, setLoggedIn] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>(() => getMockAppointments(labels));
  const invoices = useMemo(() => getMockInvoices(labels.services), [labels.services]);
  const messages = useMemo(() => getMockMessages(labels), [labels]);

  useEffect(() => {
    setAppointments(getMockAppointments(labels));
  }, [labels]);

  if (!loggedIn) {
    return (
      <div className="p-6 sm:p-8">
        <div className="max-w-sm mx-auto py-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
              <User className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl font-semibold">
              {labels.customer} Portal
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              Sign in to view your {labels.appointment.toLowerCase()}s,
              invoices, and messages.
            </p>
          </div>
          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <Input
                  placeholder="Email"
                  defaultValue={portalUser.email}
                />
              </div>
              <div className="space-y-2">
                <Input
                  type="password"
                  placeholder="Password"
                  defaultValue="••••••••"
                />
              </div>
              <Button onClick={() => setLoggedIn(true)} className="w-full">
                <LogIn className="mr-2 h-4 w-4" />
                Demo Login
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                This is a demo — click &quot;Demo Login&quot; to explore the
                portal.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  function cancelAppointment(id: number) {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "cancelled" as const } : a))
    );
  }

  return (
    <div className="p-6 sm:p-8">
      {/* Portal header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold">Welcome back, {portalUser.name.split(" ")[0]}</h2>
          <p className="text-sm text-muted-foreground">
            {labels.businessType} — {labels.customer} Portal
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setLoggedIn(false)}
        >
          Sign Out
        </Button>
      </div>

      <Tabs defaultValue="appointments">
        <TabsList className="mb-6">
          <TabsTrigger value="appointments" className="gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {labels.appointment}s
          </TabsTrigger>
          <TabsTrigger value="invoices" className="gap-1.5">
            <FileText className="h-3.5 w-3.5" />
            Invoices
          </TabsTrigger>
          <TabsTrigger value="messages" className="gap-1.5">
            <MessageSquare className="h-3.5 w-3.5" />
            Messages
            <Badge variant="destructive" className="ml-1 h-4 px-1 text-[10px]">
              2
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="profile" className="gap-1.5">
            <User className="h-3.5 w-3.5" />
            Profile
          </TabsTrigger>
        </TabsList>

        <TabsContent value="appointments">
          <div className="space-y-3">
            {appointments.map((apt) => (
              <Card key={apt.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">
                      {apt.service}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {apt.date} at {apt.time}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        apt.status === "upcoming"
                          ? "default"
                          : apt.status === "cancelled"
                            ? "destructive"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {apt.status}
                    </Badge>
                    {apt.status === "upcoming" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => cancelAppointment(apt.id)}
                        className="text-xs text-destructive hover:text-destructive"
                      >
                        <X className="h-3 w-3 mr-1" />
                        Cancel
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="invoices">
          <div className="space-y-3">
            {invoices.map((inv) => (
              <Card key={inv.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{inv.id}</p>
                    <p className="text-xs text-muted-foreground">{inv.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-sm">
                      ${inv.amount.toFixed(2)}
                    </span>
                    <Badge
                      variant={
                        inv.status === "paid" ? "secondary" : "default"
                      }
                      className="text-xs"
                    >
                      {inv.status}
                    </Badge>
                    <Button variant="ghost" size="sm" className="text-xs">
                      <Download className="h-3 w-3 mr-1" />
                      PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            <p className="text-xs text-muted-foreground mt-2">
              Payment terms: {labels.paymentTerms}
            </p>
          </div>
        </TabsContent>

        <TabsContent value="messages">
          <div className="space-y-3">
            {messages.map((msg) => (
              <Card
                key={msg.id}
                className={msg.read ? "opacity-70" : "border-primary/30"}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm">{msg.from}</p>
                        {!msg.read && (
                          <span className="h-2 w-2 rounded-full bg-primary" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {msg.message}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0 ml-4">
                      {msg.date}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="profile">
          <Card>
            <CardContent className="p-6 space-y-4 max-w-md">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <Input defaultValue={portalUser.name} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input defaultValue={portalUser.email} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone</label>
                <Input defaultValue={portalUser.phone} />
              </div>
              <Button size="sm">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
