"use client";

import { useState, useMemo } from "react";
import {
  format,
  addDays,
  startOfWeek,
  isSameDay,
  isToday,
  isBefore,
  startOfDay,
} from "date-fns";
import { ChevronLeft, ChevronRight, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDemoTheme } from "../_components/DemoThemeProvider";
import { PaymentFlow } from "../_components/PaymentFlow";


interface Booking {
  date: Date;
  time: string;
  name: string;
  email: string;
  service: string;
}

export function BookingDemo() {
  const { labels } = useDemoTheme();
  const today = startOfDay(new Date());
  const [weekStart, setWeekStart] = useState(startOfWeek(today, { weekStartsOn: 1 }));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [step, setStep] = useState<"calendar" | "details" | "confirmed">("calendar");
  const [showPaymentFlow, setShowPaymentFlow] = useState(false);
  const [depositPaid, setDepositPaid] = useState(false);
  const mockBookings = useMemo<Booking[]>(() => {
    return [
      { date: addDays(today, 1), time: "10:00 AM", name: "Sarah Chen", email: "sarah@example.com", service: labels.services[0].name },
      { date: addDays(today, 1), time: "2:00 PM", name: "Mike Wilson", email: "mike@example.com", service: labels.services[1].name },
      { date: addDays(today, 2), time: "11:00 AM", name: "Priya Patel", email: "priya@example.com", service: labels.services[2].name },
    ];
  }, [labels]);
  const [userBookings, setUserBookings] = useState<Booking[]>([]);
  const bookings = useMemo(() => [...mockBookings, ...userBookings], [mockBookings, userBookings]);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  }, [weekStart]);

  const bookedSlots = useMemo(() => {
    if (!selectedDate) return new Set<string>();
    return new Set(
      bookings
        .filter((b) => isSameDay(b.date, selectedDate))
        .map((b) => b.time)
    );
  }, [selectedDate, bookings]);

  const dayBookingCounts = useMemo(() => {
    const counts = new Map<string, number>();
    bookings.forEach((b) => {
      const key = format(b.date, "yyyy-MM-dd");
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    return counts;
  }, [bookings]);

  function handleConfirm() {
    if (!selectedDate || !selectedTime || !selectedService) return;
    const newBooking: Booking = {
      date: selectedDate,
      time: selectedTime,
      name: formData.name,
      email: formData.email,
      service: selectedService,
    };
    setUserBookings((prev) => [...prev, newBooking]);
    setStep("confirmed");
  }

  function handleReset() {
    setSelectedDate(null);
    setSelectedTime(null);
    setSelectedService(null);
    setFormData({ name: "", email: "", phone: "" });
    setShowPaymentFlow(false);
    setDepositPaid(false);
    setStep("calendar");
  }

  const selectedServicePrice = useMemo(() => {
    if (!selectedService) return 0;
    const service = labels.services.find((s) => s.name === selectedService);
    return service?.price ?? 0;
  }, [selectedService, labels.services]);

  const depositAmount = selectedServicePrice * (labels.depositPercent / 100);

  if (step === "confirmed") {
    if (labels.depositPercent > 0 && showPaymentFlow && !depositPaid) {
      return (
        <div className="p-6 sm:p-8">
          <div className="max-w-md mx-auto">
            <PaymentFlow
              amount={depositAmount}
              description={`${labels.depositPercent}% deposit for ${selectedService}`}
              buttonLabel="Pay Deposit"
              onSuccess={() => {
                setDepositPaid(true);
                setShowPaymentFlow(false);
              }}
              onCancel={() => setShowPaymentFlow(false)}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="p-6 sm:p-8">
        <div className="max-w-md mx-auto text-center py-8">
          <CheckCircle2 className="h-16 w-16 text-chart-2 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">
            {depositPaid
              ? `${labels.appointment} Confirmed & Deposit Paid`
              : `${labels.appointment} Confirmed!`}
          </h2>
          <p className="text-muted-foreground mb-6">
            A confirmation has been sent to {formData.email}
          </p>
          <Card>
            <CardContent className="p-4 text-left space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Business Type</span>
                <span className="font-medium">{labels.businessType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Service</span>
                <span className="font-medium">{selectedService}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium">
                  {selectedDate && format(selectedDate, "EEEE, MMMM d, yyyy")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time</span>
                <span className="font-medium">{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name</span>
                <span className="font-medium">{formData.name}</span>
              </div>
              {depositPaid && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deposit Paid</span>
                  <span className="font-medium text-chart-2">
                    ${depositAmount.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment Terms</span>
                <span className="font-medium">{labels.paymentTerms}</span>
              </div>
            </CardContent>
          </Card>
          <div className="flex flex-col gap-3 mt-6">
            {!depositPaid && labels.depositPercent > 0 && depositAmount > 0 && (
              <Button onClick={() => setShowPaymentFlow(true)}>
                Pay Deposit (${depositAmount.toFixed(2)})
              </Button>
            )}
            <Button onClick={handleReset} variant={depositPaid || labels.depositPercent === 0 || depositAmount <= 0 ? "default" : "outline"}>
              Book Another {labels.appointment}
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
          <h2 className="text-xl font-semibold mb-1">
            Complete Your {labels.appointment}
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            {selectedService} &middot;{" "}
            {selectedDate && format(selectedDate, "EEE, MMM d")} at{" "}
            {selectedTime}
          </p>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="booking-name">{labels.customer} Name</Label>
              <Input
                id="booking-name"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="booking-email">Email</Label>
              <Input
                id="booking-email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, email: e.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="booking-phone">Phone (optional)</Label>
              <Input
                id="booking-phone"
                type="tel"
                placeholder="(604) 555-1234"
                value={formData.phone}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, phone: e.target.value }))
                }
              />
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button
              variant="outline"
              onClick={() => setStep("calendar")}
              className="flex-1"
            >
              Back
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={!formData.name || !formData.email}
              className="flex-1"
            >
              Confirm {labels.appointment}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">
              Schedule Your {labels.appointment}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setWeekStart(addDays(weekStart, -7))}
                className="p-1.5 rounded-md hover:bg-accent transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-sm font-medium min-w-[140px] text-center">
                {format(weekStart, "MMM d")} &ndash;{" "}
                {format(addDays(weekStart, 6), "MMM d, yyyy")}
              </span>
              <button
                onClick={() => setWeekStart(addDays(weekStart, 7))}
                className="p-1.5 rounded-md hover:bg-accent transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day) => {
              const isPast = isBefore(day, today);
              const isSelected = selectedDate && isSameDay(day, selectedDate);
              const count =
                dayBookingCounts.get(format(day, "yyyy-MM-dd")) || 0;

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => !isPast && setSelectedDate(day)}
                  disabled={isPast}
                  className={`flex flex-col items-center p-3 rounded-xl border transition-all ${
                    isSelected
                      ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                      : isPast
                        ? "border-border/30 opacity-40 cursor-not-allowed"
                        : "border-border/50 hover:border-primary/30 hover:bg-accent/50 cursor-pointer"
                  }`}
                >
                  <span className="text-xs text-muted-foreground">
                    {format(day, "EEE")}
                  </span>
                  <span
                    className={`text-lg font-semibold mt-1 ${
                      isToday(day) ? "text-primary" : ""
                    }`}
                  >
                    {format(day, "d")}
                  </span>
                  {count > 0 && (
                    <span className="text-[10px] text-muted-foreground mt-1">
                      {count} booked
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Time slots */}
          {selectedDate && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Available Times for{" "}
                {format(selectedDate, "EEEE, MMMM d")}
              </h3>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {labels.timeSlots.map((slot) => {
                  const isBooked = bookedSlots.has(slot);
                  const isSelected = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      onClick={() => !isBooked && setSelectedTime(slot)}
                      disabled={isBooked}
                      className={`px-2 py-2 text-xs rounded-lg border transition-all ${
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : isBooked
                            ? "border-border/30 bg-muted/50 text-muted-foreground/50 line-through cursor-not-allowed"
                            : "border-border/50 hover:border-primary/30 cursor-pointer"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Service selection sidebar */}
        <div>
          <h2 className="text-lg font-semibold mb-4">
            {labels.businessType} Services
          </h2>
          <div className="space-y-2">
            {labels.services.map((service) => (
              <button
                key={service.name}
                onClick={() => setSelectedService(service.name)}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  selectedService === service.name
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                    : "border-border/50 hover:border-primary/30"
                }`}
              >
                <div className="font-medium text-sm">{service.name}</div>
                <div className="flex items-center gap-2 mt-1">
                  {service.price > 0 && (
                    <Badge variant="secondary" className="text-xs">
                      ${service.price}
                    </Badge>
                  )}
                  <span className="text-xs text-muted-foreground">
                    {service.duration}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 p-3 rounded-lg bg-muted/30 border border-border/50">
            <h3 className="font-semibold text-sm mb-1">Business Hours</h3>
            <p className="text-sm text-muted-foreground">{labels.businessHours}</p>
          </div>

          {/* Summary */}
          {selectedDate && selectedTime && selectedService && (
            <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border/50">
              <h3 className="font-semibold text-sm mb-2">
                {labels.appointment} Summary
              </h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>{selectedService}</p>
                <p>{format(selectedDate, "EEE, MMM d, yyyy")}</p>
                <p>{selectedTime}</p>
              </div>
              <Button
                onClick={() => setStep("details")}
                className="w-full mt-4"
                size="sm"
              >
                Continue
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
