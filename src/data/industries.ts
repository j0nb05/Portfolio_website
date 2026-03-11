export interface Industry {
  slug: string;
  title: string;
  headline: string;
  description: string;
  icon: string;
  painPoints: string[];
  solutions: string[];
  relatedDemos: string[];
}

export const industries: Industry[] = [
  {
    slug: "trades",
    title: "Trades & Contractors",
    headline: "Web Solutions for Vancouver Trades & Contractors",
    description:
      "Plumbers, electricians, HVAC, landscapers — you're great at what you do, but managing bookings, quotes, and customers by phone and paper is holding you back.",
    icon: "Wrench",
    painPoints: [
      "Losing leads because you can't answer the phone on a job",
      "Spending evenings writing quotes by hand",
      "No easy way for customers to book service calls",
      "Tracking jobs and invoices in spreadsheets",
    ],
    solutions: [
      "Online booking so customers schedule while you work",
      "Instant quote generator for common services",
      "Customer portal for job tracking and invoices",
      "Professional website that builds trust",
      "Google Business Profile setup & local SEO",
    ],
    relatedDemos: ["booking", "quote-builder", "invoice", "customer-portal", "seo-scorecard"],
  },
  {
    slug: "restaurants",
    title: "Restaurants & Cafes",
    headline: "Web Solutions for Vancouver Restaurants",
    description:
      "Whether you're a cozy cafe on Main Street or a busy restaurant in Gastown, your online presence should work as hard as your kitchen.",
    icon: "UtensilsCrossed",
    painPoints: [
      "Relying on third-party platforms that take big commissions",
      "Menu updates are a hassle",
      "Can't take reservations online easily",
      "No way to collect customer feedback digitally",
    ],
    solutions: [
      "Online reservation system you control",
      "Digital menu that's easy to update",
      "Customer contact and feedback forms",
      "Simple analytics to understand your busiest times",
      "Google Business Profile setup & local SEO",
    ],
    relatedDemos: ["booking", "contact-form", "dashboard", "seo-scorecard"],
  },
  {
    slug: "retail",
    title: "Retail & Shops",
    headline: "Web Solutions for Vancouver Retail Shops",
    description:
      "From Kitsilano boutiques to Commercial Drive shops, a strong online presence helps you reach more customers and keep regulars coming back.",
    icon: "ShoppingBag",
    painPoints: [
      "Customers can't check what's in stock",
      "No way to collect leads or run promotions",
      "Website doesn't reflect your brand",
      "Managing orders and customer inquiries manually",
    ],
    solutions: [
      "Beautiful, brand-aligned website",
      "Customer contact and inquiry forms",
      "Analytics dashboard for sales and traffic",
      "Invoice and billing management",
      "Google Business Profile setup & local SEO",
    ],
    relatedDemos: ["contact-form", "dashboard", "invoice", "seo-scorecard"],
  },
  {
    slug: "health-wellness",
    title: "Health & Wellness",
    headline: "Web Solutions for Vancouver Health & Wellness",
    description:
      "Yoga studios, dental offices, physiotherapy clinics, spas — your clients expect easy online booking and a professional digital experience.",
    icon: "Heart",
    painPoints: [
      "Phone tag for appointment booking",
      "No-shows because there's no reminder system",
      "Paper intake forms slow everything down",
      "Hard to showcase services and pricing online",
    ],
    solutions: [
      "Online appointment scheduling with confirmations",
      "Digital intake and contact forms",
      "Client portal for appointment history",
      "Service and pricing showcase",
      "Google Business Profile setup & local SEO",
    ],
    relatedDemos: ["booking", "contact-form", "customer-portal", "seo-scorecard"],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    headline: "Web Solutions for Vancouver Professional Services",
    description:
      "Accountants, lawyers, consultants, agencies — your expertise deserves a web presence that's as polished and professional as the services you deliver.",
    icon: "Briefcase",
    painPoints: [
      "Client onboarding is manual and slow",
      "No central place for clients to access documents",
      "Generating and tracking invoices takes too long",
      "Website doesn't generate enough leads",
    ],
    solutions: [
      "Client portal for documents and communication",
      "Automated invoicing and billing",
      "Lead capture with consultation booking",
      "Professional, trustworthy web presence",
      "Google Business Profile setup & local SEO",
    ],
    relatedDemos: [
      "customer-portal",
      "invoice",
      "booking",
      "quote-builder",
      "seo-scorecard",
    ],
  },
];
