export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$1,500",
    period: "one-time",
    description:
      "Perfect for small businesses that need a professional web presence without the complexity.",
    features: [
      "Custom responsive website (up to 5 pages)",
      "Contact form with email notifications",
      "Mobile-friendly design",
      "Basic SEO setup",
      "Google Analytics integration",
      "1 onboarding session + video walkthrough",
      "1 month of free support",
    ],
    highlighted: false,
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: "$3,500",
    period: "one-time",
    description:
      "For growing businesses that need interactive features and tools to manage customers efficiently.",
    features: [
      "Everything in Starter",
      "Online booking / scheduling system",
      "Customer portal or dashboard",
      "Quote or invoice generator",
      "Database & backend integration",
      "Custom branding & animations",
      "2 training sessions + video library for your team",
      "3 months of free support",
    ],
    highlighted: true,
    cta: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "quote",
    description:
      "Full-scale custom solutions tailored to your exact business workflow and requirements.",
    features: [
      "Everything in Professional",
      "Multiple integrated modules",
      "Advanced analytics & reporting",
      "Third-party integrations (CRM, payment, etc.)",
      "User roles & permissions",
      "Priority support & maintenance",
      "Unlimited training, documentation & staff onboarding",
    ],
    highlighted: false,
    cta: "Let's Talk",
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const pricingFAQs: FAQ[] = [
  {
    question: "How long does a typical project take?",
    answer:
      "A Starter website typically takes 2-3 weeks. Professional projects run 4-8 weeks depending on complexity. Enterprise solutions are scoped individually — we'll discuss timelines during our consultation.",
  },
  {
    question: "Do you offer ongoing maintenance?",
    answer:
      "Yes! After the free support period, I offer monthly maintenance plans starting at $150/month. This covers security updates, content changes, monitoring, and priority support.",
  },
  {
    question: "Can I upgrade my plan later?",
    answer:
      "Absolutely. Every project is built with clean, modular code specifically so new features can be added later. Start with what you need now and grow as your business grows.",
  },
  {
    question: "What if I already have a website?",
    answer:
      "I can work with your existing site — whether that means a redesign, adding new features, or migrating to a better platform. We'll discuss the best approach during our consultation.",
  },
  {
    question: "Do you work with businesses outside Vancouver?",
    answer:
      "While I focus on the Vancouver area, I work with businesses anywhere in BC and across Canada. All collaboration is done remotely with regular video check-ins.",
  },
  {
    question: "What if my staff can't figure it out?",
    answer:
      "Every project includes hands-on training and short video walkthroughs your team can reference anytime. I don't just build it and disappear — I make sure your team is comfortable using it.",
  },
];
