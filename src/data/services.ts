export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  features: string[];
  relatedDemos: string[];
}

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Custom Web Development",
    shortTitle: "Web Dev",
    description:
      "Modern, responsive websites and web applications tailored to your business. From landing pages to full-featured platforms — built with the latest technology for speed, security, and ease of use.",
    icon: "Globe",
    features: [
      "Responsive, mobile-first design",
      "Fast load times & SEO optimized",
      "Content management you can update yourself",
      "Online booking & scheduling",
      "Contact forms & lead capture",
      "Online payments & deposits (Stripe)",
      "E-commerce ready",
    ],
    relatedDemos: ["booking", "contact-form", "quote-builder"],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting & Support",
    shortTitle: "IT Consulting",
    description:
      "Practical technology guidance for small businesses. I help you choose the right tools, streamline your operations, and solve technical problems without the enterprise price tag.",
    icon: "Settings",
    features: [
      "Technology stack assessment",
      "Cloud migration & setup",
      "Security best practices",
      "Software selection guidance",
      "Workflow automation",
      "Ongoing technical support",
    ],
    relatedDemos: ["dashboard"],
  },
  {
    slug: "custom-solutions",
    title: "Custom Business Solutions",
    shortTitle: "Custom Solutions",
    description:
      "Purpose-built tools that fit your exact workflow. Customer portals, invoicing systems, dashboards, quote generators — designed around how your business actually works.",
    icon: "Wrench",
    features: [
      "Customer-facing portals",
      "Invoicing & billing systems",
      "Analytics dashboards",
      "Quote & estimate generators",
      "Appointment management",
      "Online payments & deposits (Stripe)",
      "Unified business dashboard & reporting",
      "Inventory tracking",
    ],
    relatedDemos: [
      "dashboard",
      "customer-portal",
      "invoice",
      "quote-builder",
    ],
  },
  {
    slug: "maintenance",
    title: "Maintenance & Support",
    shortTitle: "Maintenance",
    description:
      "Keep your website and tools running smoothly. Regular updates, security monitoring, performance optimization, and fast support when you need it.",
    icon: "Shield",
    features: [
      "Regular security updates",
      "Performance monitoring",
      "Content updates & changes",
      "Bug fixes & troubleshooting",
      "Backup management",
      "Uptime monitoring",
      "Staff onboarding sessions & video walkthroughs",
    ],
    relatedDemos: ["dashboard"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing Tools",
    shortTitle: "Marketing",
    description:
      "Email campaigns, review management, Google Business Profile setup, and SEO tools — built into your website so you own your marketing instead of renting it.",
    icon: "Megaphone",
    features: [
      "Google Business Profile setup & optimization",
      "Email campaign builder & newsletter system",
      "Google review management dashboard",
      "Social media content planner",
      "Local SEO audit & optimization",
      "Customer loyalty & rewards programs",
      "Lead tracking CRM",
    ],
    relatedDemos: ["crm", "review-manager", "email-marketing", "seo-scorecard"],
  },
  {
    slug: "operations-tools",
    title: "Operations & Management",
    shortTitle: "Operations",
    description:
      "Streamline the day-to-day — employee scheduling, inventory tracking, online payments, and more. Purpose-built for how your business actually runs.",
    icon: "LayoutDashboard",
    features: [
      "Employee shift scheduling",
      "Inventory & menu management",
      "Online payments & Stripe checkout",
      "Waitlist & queue management",
      "Document & proposal generation",
      "Digital waivers & consent forms",
    ],
    relatedDemos: ["employee-scheduler", "inventory-manager", "waitlist"],
  },
];
