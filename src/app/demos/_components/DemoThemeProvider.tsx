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
  colors: ThemeColors;
}

interface IndustryLabels {
  businessType: string;
  appointment: string;
  customer: string;
  services: { name: string; price: number; duration: string }[];
}

interface ThemeColors {
  primary: string;
  primaryLight: string;
  accent: string;
}

const industryLabelsMap: Record<IndustryContext, IndustryLabels> = {
  trades: {
    businessType: "Trades & Contractors",
    appointment: "Service Call",
    customer: "Client",
    services: [
      { name: "Pipe Repair", price: 150, duration: "1 hr" },
      { name: "Drain Cleaning", price: 200, duration: "1.5 hrs" },
      { name: "Water Heater Install", price: 500, duration: "3 hrs" },
      { name: "Fixture Installation", price: 175, duration: "1 hr" },
      { name: "Emergency Service", price: 300, duration: "2 hrs" },
    ],
  },
  restaurant: {
    businessType: "Restaurant",
    appointment: "Reservation",
    customer: "Guest",
    services: [
      { name: "Table for 2", price: 0, duration: "1.5 hrs" },
      { name: "Table for 4", price: 0, duration: "2 hrs" },
      { name: "Private Dining", price: 50, duration: "3 hrs" },
      { name: "Catering Inquiry", price: 0, duration: "1 hr" },
      { name: "Event Booking", price: 200, duration: "4 hrs" },
    ],
  },
  health: {
    businessType: "Health & Wellness",
    appointment: "Appointment",
    customer: "Patient",
    services: [
      { name: "Initial Consultation", price: 120, duration: "1 hr" },
      { name: "Follow-up Visit", price: 80, duration: "30 min" },
      { name: "Massage Therapy", price: 100, duration: "1 hr" },
      { name: "Yoga Class", price: 25, duration: "1 hr" },
      { name: "Wellness Assessment", price: 150, duration: "1.5 hrs" },
    ],
  },
  retail: {
    businessType: "Retail Shop",
    appointment: "Consultation",
    customer: "Customer",
    services: [
      { name: "Personal Styling", price: 75, duration: "1 hr" },
      { name: "Custom Order", price: 0, duration: "30 min" },
      { name: "Product Consultation", price: 0, duration: "30 min" },
      { name: "Gift Registry Setup", price: 0, duration: "45 min" },
      { name: "VIP Shopping", price: 50, duration: "2 hrs" },
    ],
  },
  professional: {
    businessType: "Professional Services",
    appointment: "Consultation",
    customer: "Client",
    services: [
      { name: "Initial Consultation", price: 200, duration: "1 hr" },
      { name: "Strategy Session", price: 350, duration: "2 hrs" },
      { name: "Document Review", price: 150, duration: "1 hr" },
      { name: "Follow-up Meeting", price: 100, duration: "30 min" },
      { name: "Ongoing Retainer", price: 500, duration: "Monthly" },
    ],
  },
};

const themeColorsMap: Record<DemoTheme, ThemeColors> = {
  modern: {
    primary: "oklch(0.52 0.12 240)",
    primaryLight: "oklch(0.92 0.03 240)",
    accent: "oklch(0.62 0.06 155)",
  },
  classic: {
    primary: "oklch(0.40 0.08 25)",
    primaryLight: "oklch(0.94 0.02 25)",
    accent: "oklch(0.50 0.10 50)",
  },
  vibrant: {
    primary: "oklch(0.55 0.20 300)",
    primaryLight: "oklch(0.94 0.04 300)",
    accent: "oklch(0.65 0.15 180)",
  },
  minimal: {
    primary: "oklch(0.30 0.00 0)",
    primaryLight: "oklch(0.96 0.00 0)",
    accent: "oklch(0.50 0.00 0)",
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

  return (
    <DemoThemeContext.Provider
      value={{
        theme,
        setTheme,
        industry,
        setIndustry,
        labels: industryLabelsMap[industry],
        colors: themeColorsMap[theme],
      }}
    >
      <div
        style={
          {
            "--demo-primary": themeColorsMap[theme].primary,
            "--demo-primary-light": themeColorsMap[theme].primaryLight,
            "--demo-accent": themeColorsMap[theme].accent,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </DemoThemeContext.Provider>
  );
}
