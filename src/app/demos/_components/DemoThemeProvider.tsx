"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type DemoTheme = "modern" | "classic" | "vibrant" | "minimal";
export type IndustryContext =
  | "trades"
  | "restaurant"
  | "health"
  | "retail"
  | "professional";

interface DemoThemeContextValue {
  theme: DemoTheme;
  setTheme: (t: DemoTheme) => void;
  industry: IndustryContext;
  setIndustry: (i: IndustryContext) => void;
  labels: IndustryLabels;
}

export interface IndustryLabels {
  businessType: string;
  appointment: string;
  customer: string;
  tagline: string;
  services: { name: string; price: number; duration: string }[];
  recentCustomers: { name: string; action: string; time: string }[];
}

interface ThemeStyleOverrides {
  "--primary": string;
  "--primary-foreground": string;
  "--accent": string;
  "--accent-foreground": string;
  "--ring": string;
  "--chart-1": string;
  "--chart-2": string;
  "--chart-3": string;
  "--chart-4": string;
  "--chart-5": string;
  "--radius": string;
}

const industryLabelsMap: Record<IndustryContext, IndustryLabels> = {
  trades: {
    businessType: "Trades & Contractors",
    appointment: "Service Call",
    customer: "Client",
    tagline: "Pacific Rim Plumbing",
    services: [
      { name: "Pipe Repair", price: 150, duration: "1 hr" },
      { name: "Drain Cleaning", price: 200, duration: "1.5 hrs" },
      { name: "Water Heater Install", price: 500, duration: "3 hrs" },
      { name: "Fixture Installation", price: 175, duration: "1 hr" },
      { name: "Emergency Service", price: 300, duration: "2 hrs" },
    ],
    recentCustomers: [
      { name: "Sarah Chen", action: "booked a service call", time: "5 min ago" },
      { name: "Mike Wilson", action: "requested a quote for pipe repair", time: "23 min ago" },
      { name: "Priya Patel", action: "paid invoice #1042", time: "1 hr ago" },
      { name: "Jordan Lee", action: "submitted an emergency request", time: "2 hrs ago" },
      { name: "Alex Rivera", action: "left a 5-star review", time: "3 hrs ago" },
      { name: "Emma Thompson", action: "booked drain cleaning", time: "5 hrs ago" },
    ],
  },
  restaurant: {
    businessType: "Restaurant",
    appointment: "Reservation",
    customer: "Guest",
    tagline: "Gastown Bistro",
    services: [
      { name: "Table for 2", price: 0, duration: "1.5 hrs" },
      { name: "Table for 4", price: 0, duration: "2 hrs" },
      { name: "Private Dining", price: 50, duration: "3 hrs" },
      { name: "Catering Inquiry", price: 0, duration: "1 hr" },
      { name: "Event Booking", price: 200, duration: "4 hrs" },
    ],
    recentCustomers: [
      { name: "Lisa Park", action: "made a reservation for 4", time: "5 min ago" },
      { name: "James Carter", action: "inquired about catering", time: "20 min ago" },
      { name: "Anika Sharma", action: "booked private dining", time: "1 hr ago" },
      { name: "David Kim", action: "left a review on Google", time: "2 hrs ago" },
      { name: "Maria Santos", action: "confirmed event booking", time: "3 hrs ago" },
      { name: "Tom Bradley", action: "reserved a table for 2", time: "4 hrs ago" },
    ],
  },
  health: {
    businessType: "Health & Wellness",
    appointment: "Appointment",
    customer: "Patient",
    tagline: "Kits Wellness Studio",
    services: [
      { name: "Initial Consultation", price: 120, duration: "1 hr" },
      { name: "Follow-up Visit", price: 80, duration: "30 min" },
      { name: "Massage Therapy", price: 100, duration: "1 hr" },
      { name: "Yoga Class", price: 25, duration: "1 hr" },
      { name: "Wellness Assessment", price: 150, duration: "1.5 hrs" },
    ],
    recentCustomers: [
      { name: "Rachel Wong", action: "booked a massage therapy session", time: "10 min ago" },
      { name: "Kevin Nguyen", action: "completed wellness assessment", time: "30 min ago" },
      { name: "Sophie Martin", action: "signed up for yoga class", time: "1 hr ago" },
      { name: "Ben Taylor", action: "rescheduled follow-up visit", time: "2 hrs ago" },
      { name: "Olivia Chen", action: "paid for consultation", time: "3 hrs ago" },
      { name: "Marcus Johnson", action: "left feedback on session", time: "4 hrs ago" },
    ],
  },
  retail: {
    businessType: "Retail Shop",
    appointment: "Consultation",
    customer: "Customer",
    tagline: "Main Street Boutique",
    services: [
      { name: "Personal Styling", price: 75, duration: "1 hr" },
      { name: "Custom Order", price: 0, duration: "30 min" },
      { name: "Product Consultation", price: 0, duration: "30 min" },
      { name: "Gift Registry Setup", price: 0, duration: "45 min" },
      { name: "VIP Shopping", price: 50, duration: "2 hrs" },
    ],
    recentCustomers: [
      { name: "Nina Patel", action: "booked personal styling", time: "15 min ago" },
      { name: "Chris Anderson", action: "placed a custom order", time: "45 min ago" },
      { name: "Laura Kim", action: "set up gift registry", time: "1 hr ago" },
      { name: "Dylan Moore", action: "purchased VIP shopping pass", time: "2 hrs ago" },
      { name: "Hana Tanaka", action: "inquired about product availability", time: "3 hrs ago" },
      { name: "Ryan Scott", action: "returned for product consultation", time: "5 hrs ago" },
    ],
  },
  professional: {
    businessType: "Professional Services",
    appointment: "Consultation",
    customer: "Client",
    tagline: "Westcoast Advisory Group",
    services: [
      { name: "Initial Consultation", price: 200, duration: "1 hr" },
      { name: "Strategy Session", price: 350, duration: "2 hrs" },
      { name: "Document Review", price: 150, duration: "1 hr" },
      { name: "Follow-up Meeting", price: 100, duration: "30 min" },
      { name: "Ongoing Retainer", price: 500, duration: "Monthly" },
    ],
    recentCustomers: [
      { name: "Victoria Chang", action: "booked strategy session", time: "10 min ago" },
      { name: "Robert Fraser", action: "submitted documents for review", time: "25 min ago" },
      { name: "Angela Wu", action: "signed retainer agreement", time: "1 hr ago" },
      { name: "Patrick O'Brien", action: "paid invoice #2045", time: "2 hrs ago" },
      { name: "Diana Lopez", action: "requested follow-up meeting", time: "3 hrs ago" },
      { name: "Simon Clark", action: "completed onboarding forms", time: "5 hrs ago" },
    ],
  },
};

/* Industry-specific aesthetic overrides applied on top of theme styles */
const industryStylesMap: Record<IndustryContext, Partial<ThemeStyleOverrides>> = {
  trades: {
    "--primary": "oklch(0.55 0.15 45)",       // warm amber/orange — tools, safety, construction
    "--primary-foreground": "oklch(0.99 0 0)",
    "--ring": "oklch(0.55 0.15 45)",
    "--chart-1": "oklch(0.60 0.14 45)",
    "--chart-2": "oklch(0.55 0.10 80)",
    "--radius": "0.5rem",                      // sturdy, squared-off corners
  },
  restaurant: {
    "--primary": "oklch(0.48 0.18 15)",        // rich burgundy/wine
    "--primary-foreground": "oklch(0.99 0 0)",
    "--ring": "oklch(0.48 0.18 15)",
    "--chart-1": "oklch(0.55 0.16 15)",
    "--chart-2": "oklch(0.60 0.12 50)",
    "--radius": "0.875rem",                    // soft, inviting curves
  },
  health: {
    "--primary": "oklch(0.55 0.12 170)",       // calming teal/green
    "--primary-foreground": "oklch(0.99 0 0)",
    "--ring": "oklch(0.55 0.12 170)",
    "--chart-1": "oklch(0.60 0.10 170)",
    "--chart-2": "oklch(0.62 0.08 200)",
    "--radius": "1rem",                        // very rounded, gentle/soothing
  },
  retail: {
    "--primary": "oklch(0.55 0.18 300)",       // modern purple/magenta
    "--primary-foreground": "oklch(0.99 0 0)",
    "--ring": "oklch(0.55 0.18 300)",
    "--chart-1": "oklch(0.60 0.16 300)",
    "--chart-2": "oklch(0.58 0.12 340)",
    "--radius": "0.75rem",                     // balanced/trendy
  },
  professional: {
    "--primary": "oklch(0.42 0.08 240)",       // deep navy blue — trust, authority
    "--primary-foreground": "oklch(0.99 0 0)",
    "--ring": "oklch(0.42 0.08 240)",
    "--chart-1": "oklch(0.50 0.08 240)",
    "--chart-2": "oklch(0.55 0.06 200)",
    "--radius": "0.375rem",                    // sharp, professional corners
  },
};

const themeStylesMap: Record<DemoTheme, ThemeStyleOverrides> = {
  modern: {
    "--primary": "oklch(0.52 0.12 240)",
    "--primary-foreground": "oklch(0.99 0 0)",
    "--accent": "oklch(0.96 0.015 240)",
    "--accent-foreground": "oklch(0.25 0.02 55)",
    "--ring": "oklch(0.52 0.12 240)",
    "--chart-1": "oklch(0.60 0.10 240)",
    "--chart-2": "oklch(0.62 0.06 155)",
    "--chart-3": "oklch(0.65 0.12 310)",
    "--chart-4": "oklch(0.70 0.10 50)",
    "--chart-5": "oklch(0.55 0.15 270)",
    "--radius": "0.75rem",
  },
  classic: {
    "--primary": "oklch(0.42 0.10 25)",
    "--primary-foreground": "oklch(0.99 0 0)",
    "--accent": "oklch(0.95 0.02 25)",
    "--accent-foreground": "oklch(0.25 0.04 25)",
    "--ring": "oklch(0.42 0.10 25)",
    "--chart-1": "oklch(0.50 0.12 25)",
    "--chart-2": "oklch(0.55 0.10 50)",
    "--chart-3": "oklch(0.60 0.08 80)",
    "--chart-4": "oklch(0.50 0.06 150)",
    "--chart-5": "oklch(0.45 0.08 200)",
    "--radius": "0.375rem",
  },
  vibrant: {
    "--primary": "oklch(0.55 0.22 300)",
    "--primary-foreground": "oklch(0.99 0 0)",
    "--accent": "oklch(0.94 0.04 300)",
    "--accent-foreground": "oklch(0.25 0.06 300)",
    "--ring": "oklch(0.55 0.22 300)",
    "--chart-1": "oklch(0.60 0.20 300)",
    "--chart-2": "oklch(0.65 0.18 180)",
    "--chart-3": "oklch(0.60 0.15 60)",
    "--chart-4": "oklch(0.55 0.20 340)",
    "--chart-5": "oklch(0.50 0.15 120)",
    "--radius": "1rem",
  },
  minimal: {
    "--primary": "oklch(0.25 0.00 0)",
    "--primary-foreground": "oklch(0.99 0 0)",
    "--accent": "oklch(0.96 0.00 0)",
    "--accent-foreground": "oklch(0.25 0.00 0)",
    "--ring": "oklch(0.25 0.00 0)",
    "--chart-1": "oklch(0.35 0.00 0)",
    "--chart-2": "oklch(0.50 0.00 0)",
    "--chart-3": "oklch(0.65 0.00 0)",
    "--chart-4": "oklch(0.40 0.00 0)",
    "--chart-5": "oklch(0.55 0.00 0)",
    "--radius": "0.25rem",
  },
};

const DemoThemeContext = createContext<DemoThemeContextValue | null>(null);

export function useDemoTheme() {
  const ctx = useContext(DemoThemeContext);
  if (!ctx)
    throw new Error("useDemoTheme must be used within DemoThemeProvider");
  return ctx;
}

export function DemoThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<DemoTheme>("modern");
  const [industry, setIndustry] = useState<IndustryContext>("trades");

  // Merge: base theme + industry-specific overrides
  const styles = {
    ...themeStylesMap[theme],
    ...industryStylesMap[industry],
  };

  return (
    <DemoThemeContext.Provider
      value={{
        theme,
        setTheme,
        industry,
        setIndustry,
        labels: industryLabelsMap[industry],
      }}
    >
      <div style={styles as React.CSSProperties}>{children}</div>
    </DemoThemeContext.Provider>
  );
}
