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
  recentCustomers: { name: string; email: string; phone: string; action: string; time: string }[];
  /* Scheduling & hours */
  businessHours: string;
  timeSlots: string[];
  /* Financial */
  taxRate: number;
  depositPercent: number;
  paymentTerms: string;
  /* CRM pipeline */
  pipelineStages: { id: string; label: string }[];
  /* Employee scheduling */
  roles: string[];
  shiftPatterns: { label: string; start: string; end: string }[];
  /* Dashboard KPIs */
  kpiLabels: { revenue: string; bookings: string; avgValue: string; secondary: string };
  /* AI Chat */
  botName: string;
  faqEntries: { question: string; answer: string; keywords: string[] }[];
  /* Email marketing */
  emailTemplates: { name: string; subject: string; previewText: string }[];
  /* Reviews */
  reviewPlatforms: { name: string; url: string }[];
  /* Inventory */
  inventoryCategories: string[];
  inventoryUnit: string;
  /* SEO */
  seoDirectories: string[];
  /* Contact form */
  responseTime: string;
  contactFields: string[];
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
      { name: "Sarah Chen", email: "sarah.chen@gmail.com", phone: "(604) 555-0123", action: "booked a service call", time: "5 min ago" },
      { name: "Mike Wilson", email: "mike.w@shaw.ca", phone: "(778) 555-0456", action: "requested a quote for pipe repair", time: "23 min ago" },
      { name: "Priya Patel", email: "priya.patel@outlook.com", phone: "(604) 555-0789", action: "paid invoice #1042", time: "1 hr ago" },
      { name: "Jordan Lee", email: "jordan.lee@telus.net", phone: "(778) 555-0234", action: "submitted an emergency request", time: "2 hrs ago" },
      { name: "Alex Rivera", email: "alex.r@gmail.com", phone: "(604) 555-0567", action: "left a 5-star review", time: "3 hrs ago" },
      { name: "Emma Thompson", email: "emma.t@hotmail.com", phone: "(778) 555-0890", action: "booked drain cleaning", time: "5 hrs ago" },
    ],
    businessHours: "Mon–Fri 7:00 AM – 5:00 PM, Sat 8:00 AM – 2:00 PM",
    timeSlots: ["7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"],
    taxRate: 12,
    depositPercent: 50,
    paymentTerms: "50% deposit required, balance due on completion",
    pipelineStages: [
      { id: "lead", label: "New Lead" },
      { id: "quoted", label: "Quoted" },
      { id: "scheduled", label: "Scheduled" },
      { id: "completed", label: "Completed" },
      { id: "lost", label: "Lost" },
    ],
    roles: ["Technician", "Apprentice", "Dispatcher", "Driver", "Lead Tech"],
    shiftPatterns: [
      { label: "Early", start: "6:00", end: "14:00" },
      { label: "Standard", start: "8:00", end: "16:00" },
      { label: "Late", start: "10:00", end: "18:00" },
    ],
    kpiLabels: { revenue: "Revenue", bookings: "Jobs Completed", avgValue: "Avg Job Value", secondary: "Emergency Calls" },
    botName: "ServiceBot",
    faqEntries: [
      { question: "What are your hours?", answer: "We're available Monday to Friday 7 AM – 5 PM, and Saturday 8 AM – 2 PM. For emergencies, call our 24/7 line.", keywords: ["hours", "open", "available", "when"] },
      { question: "Do you offer free estimates?", answer: "Yes! We provide free on-site estimates for all non-emergency work. Book online or call us.", keywords: ["estimate", "quote", "free", "cost", "price"] },
      { question: "How fast can you come for emergencies?", answer: "We aim to arrive within 60 minutes for emergency calls in the Vancouver area.", keywords: ["emergency", "urgent", "fast", "asap", "flood", "leak"] },
      { question: "What areas do you serve?", answer: "We serve all of Metro Vancouver — from North Van to Surrey, Richmond to Burnaby.", keywords: ["area", "location", "where", "serve", "vancouver"] },
      { question: "Are you licensed and insured?", answer: "Absolutely. We're fully licensed, bonded, and insured. Happy to provide proof on request.", keywords: ["license", "insured", "bonded", "certified"] },
    ],
    emailTemplates: [
      { name: "Seasonal Maintenance Reminder", subject: "Time for your fall plumbing checkup", previewText: "Prevent frozen pipes this winter — book your inspection today." },
      { name: "Follow-Up After Service", subject: "How did we do?", previewText: "We'd love your feedback on the recent service call." },
      { name: "Referral Incentive", subject: "Refer a neighbour, get $50 off", previewText: "Know someone who needs plumbing help? Share the love." },
      { name: "Emergency Prep Guide", subject: "5 things to do before a pipe bursts", previewText: "Quick tips to protect your home this season." },
    ],
    reviewPlatforms: [
      { name: "Google", url: "https://g.page/pacific-rim-plumbing/review" },
      { name: "HomeStars", url: "https://homestars.com/pacific-rim-plumbing" },
    ],
    inventoryCategories: ["Pipes & Fittings", "Tools", "Fixtures", "Safety Gear", "Consumables"],
    inventoryUnit: "units",
    seoDirectories: ["Google Business Profile", "HomeStars", "Yelp", "Better Business Bureau", "Yellow Pages"],
    responseTime: "Same-day response, usually within 2 hours",
    contactFields: ["Full Name", "Email", "Phone", "Address", "Describe the Issue"],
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
      { name: "Lisa Park", email: "lisa.park@gmail.com", phone: "(604) 555-1001", action: "made a reservation for 4", time: "5 min ago" },
      { name: "James Carter", email: "james.c@outlook.com", phone: "(778) 555-1002", action: "inquired about catering", time: "20 min ago" },
      { name: "Anika Sharma", email: "anika.s@shaw.ca", phone: "(604) 555-1003", action: "booked private dining", time: "1 hr ago" },
      { name: "David Kim", email: "david.kim@telus.net", phone: "(778) 555-1004", action: "left a review on Google", time: "2 hrs ago" },
      { name: "Maria Santos", email: "maria.santos@gmail.com", phone: "(604) 555-1005", action: "confirmed event booking", time: "3 hrs ago" },
      { name: "Tom Bradley", email: "tom.b@hotmail.com", phone: "(778) 555-1006", action: "reserved a table for 2", time: "4 hrs ago" },
    ],
    businessHours: "Tue–Sun 11:30 AM – 2:30 PM, 5:00 PM – 10:00 PM. Closed Mondays",
    timeSlots: ["11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"],
    taxRate: 12,
    depositPercent: 0,
    paymentTerms: "Payment at time of service. Deposits required for private events only.",
    pipelineStages: [
      { id: "inquiry", label: "Inquiry" },
      { id: "reserved", label: "Reserved" },
      { id: "confirmed", label: "Confirmed" },
      { id: "completed", label: "Completed" },
      { id: "noshow", label: "No-Show" },
    ],
    roles: ["Server", "Line Cook", "Host", "Bartender", "Manager"],
    shiftPatterns: [
      { label: "Lunch", start: "10:30", end: "15:00" },
      { label: "Dinner", start: "16:00", end: "23:00" },
      { label: "Double", start: "10:30", end: "23:00" },
    ],
    kpiLabels: { revenue: "Revenue", bookings: "Covers Served", avgValue: "Avg Check", secondary: "Table Turnover" },
    botName: "Hostess",
    faqEntries: [
      { question: "What are your hours?", answer: "We're open Tuesday to Sunday for lunch (11:30–2:30) and dinner (5–10 PM). Closed Mondays.", keywords: ["hours", "open", "when", "closed"] },
      { question: "Do you take reservations?", answer: "Yes! Book online or call us. Walk-ins are welcome but we recommend reserving, especially on weekends.", keywords: ["reservation", "book", "table", "walk-in"] },
      { question: "Do you have a patio?", answer: "Yes, our heated patio seats 24 and is open seasonally from April through October.", keywords: ["patio", "outside", "outdoor", "terrace"] },
      { question: "Can you accommodate dietary restrictions?", answer: "Absolutely — we have vegetarian, vegan, and gluten-free options. Let your server know about any allergies.", keywords: ["vegetarian", "vegan", "gluten", "allergy", "dietary", "menu"] },
      { question: "Do you do private events?", answer: "Yes! Our private dining room seats up to 20 guests. Contact us for event packages and pricing.", keywords: ["event", "private", "party", "group", "catering"] },
    ],
    emailTemplates: [
      { name: "This Week's Specials", subject: "New seasonal dishes just landed", previewText: "Chef's fresh picks for the week — limited availability." },
      { name: "Happy Hour Reminder", subject: "Happy Hour: daily 4–6 PM", previewText: "$8 cocktails and half-price appetizers, every day this week." },
      { name: "Event Invitation", subject: "You're invited: Wine & Dine evening", previewText: "Join us for a 5-course tasting menu paired with BC wines." },
      { name: "Loyalty Reward", subject: "Your next visit is on us", previewText: "You've earned a complimentary dessert — claim it this week." },
    ],
    reviewPlatforms: [
      { name: "Google", url: "https://g.page/gastown-bistro/review" },
      { name: "Yelp", url: "https://yelp.com/biz/gastown-bistro" },
      { name: "OpenTable", url: "https://opentable.com/gastown-bistro" },
    ],
    inventoryCategories: ["Proteins", "Produce", "Dairy", "Beverages", "Dry Goods"],
    inventoryUnit: "portions",
    seoDirectories: ["Google Business Profile", "Yelp", "OpenTable", "TripAdvisor", "DoorDash"],
    responseTime: "We respond within a few hours during business hours",
    contactFields: ["Full Name", "Email", "Phone", "Party Size", "Special Requests"],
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
      { name: "Rachel Wong", email: "rachel.w@gmail.com", phone: "(604) 555-2001", action: "booked a massage therapy session", time: "10 min ago" },
      { name: "Kevin Nguyen", email: "kevin.n@shaw.ca", phone: "(778) 555-2002", action: "completed wellness assessment", time: "30 min ago" },
      { name: "Sophie Martin", email: "sophie.m@outlook.com", phone: "(604) 555-2003", action: "signed up for yoga class", time: "1 hr ago" },
      { name: "Ben Taylor", email: "ben.t@telus.net", phone: "(778) 555-2004", action: "rescheduled follow-up visit", time: "2 hrs ago" },
      { name: "Olivia Chen", email: "olivia.c@gmail.com", phone: "(604) 555-2005", action: "paid for consultation", time: "3 hrs ago" },
      { name: "Marcus Johnson", email: "marcus.j@hotmail.com", phone: "(778) 555-2006", action: "left feedback on session", time: "4 hrs ago" },
    ],
    businessHours: "Mon–Fri 8:00 AM – 7:00 PM, Sat 9:00 AM – 4:00 PM",
    timeSlots: ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"],
    taxRate: 0,
    depositPercent: 25,
    paymentTerms: "25% deposit at booking, balance due at appointment. Direct billing available for extended health.",
    pipelineStages: [
      { id: "inquiry", label: "New Inquiry" },
      { id: "consulted", label: "Consulted" },
      { id: "booked", label: "Treatment Booked" },
      { id: "ongoing", label: "Ongoing Care" },
      { id: "inactive", label: "Inactive" },
    ],
    roles: ["Therapist", "Receptionist", "Instructor", "Practitioner", "Manager"],
    shiftPatterns: [
      { label: "Morning", start: "7:30", end: "13:00" },
      { label: "Afternoon", start: "12:30", end: "19:30" },
      { label: "Full Day", start: "8:00", end: "17:00" },
    ],
    kpiLabels: { revenue: "Revenue", bookings: "Appointments", avgValue: "Avg Session Value", secondary: "No-Show Rate" },
    botName: "Wellness Guide",
    faqEntries: [
      { question: "What are your hours?", answer: "We're open Monday–Friday 8 AM – 7 PM and Saturday 9 AM – 4 PM. Closed Sundays.", keywords: ["hours", "open", "available", "when"] },
      { question: "Do you direct bill insurance?", answer: "Yes, we direct bill most extended health plans including Pacific Blue Cross, Manulife, and Sun Life.", keywords: ["insurance", "direct bill", "coverage", "extended health", "benefits"] },
      { question: "How do I cancel or reschedule?", answer: "You can cancel or reschedule up to 24 hours before your appointment at no charge through our online portal.", keywords: ["cancel", "reschedule", "change", "appointment"] },
      { question: "What should I bring to my first visit?", answer: "Bring your health card, insurance info, comfortable clothing, and any relevant medical records.", keywords: ["first", "visit", "bring", "new", "prepare"] },
      { question: "Do you offer virtual appointments?", answer: "Yes — initial consultations and follow-ups can be done via secure video call.", keywords: ["virtual", "online", "video", "telehealth", "remote"] },
    ],
    emailTemplates: [
      { name: "Wellness Tips Newsletter", subject: "5 stretches to start your morning right", previewText: "Simple routines to boost your energy and reduce stiffness." },
      { name: "Appointment Reminder", subject: "Your appointment is tomorrow", previewText: "Just a reminder about your session with us. See you soon!" },
      { name: "New Service Announcement", subject: "Now offering acupuncture", previewText: "Expand your wellness journey with our newest treatment." },
      { name: "Seasonal Self-Care", subject: "Winter wellness: stay healthy this season", previewText: "Tips from our practitioners on staying well through the cold months." },
    ],
    reviewPlatforms: [
      { name: "Google", url: "https://g.page/kits-wellness/review" },
      { name: "RateMDs", url: "https://ratemds.com/kits-wellness" },
      { name: "Jane App", url: "https://janeapp.com/kits-wellness" },
    ],
    inventoryCategories: ["Supplements", "Oils & Lotions", "Equipment", "Linens", "Retail Products"],
    inventoryUnit: "units",
    seoDirectories: ["Google Business Profile", "RateMDs", "Healthgrades", "Jane App", "Yelp"],
    responseTime: "We respond within 24 hours, usually same-day",
    contactFields: ["Full Name", "Email", "Phone", "Preferred Service", "Health Concerns"],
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
      { name: "Nina Patel", email: "nina.p@gmail.com", phone: "(604) 555-3001", action: "booked personal styling", time: "15 min ago" },
      { name: "Chris Anderson", email: "chris.a@shaw.ca", phone: "(778) 555-3002", action: "placed a custom order", time: "45 min ago" },
      { name: "Laura Kim", email: "laura.k@outlook.com", phone: "(604) 555-3003", action: "set up gift registry", time: "1 hr ago" },
      { name: "Dylan Moore", email: "dylan.m@telus.net", phone: "(778) 555-3004", action: "purchased VIP shopping pass", time: "2 hrs ago" },
      { name: "Hana Tanaka", email: "hana.t@gmail.com", phone: "(604) 555-3005", action: "inquired about product availability", time: "3 hrs ago" },
      { name: "Ryan Scott", email: "ryan.s@hotmail.com", phone: "(778) 555-3006", action: "returned for product consultation", time: "5 hrs ago" },
    ],
    businessHours: "Mon–Sat 10:00 AM – 6:00 PM, Sun 11:00 AM – 5:00 PM",
    timeSlots: ["10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
    taxRate: 12,
    depositPercent: 0,
    paymentTerms: "Payment at time of purchase. Custom orders require 50% deposit.",
    pipelineStages: [
      { id: "browsing", label: "Browsing" },
      { id: "interested", label: "Interested" },
      { id: "quoted", label: "Quoted" },
      { id: "purchased", label: "Purchased" },
      { id: "lost", label: "Lost" },
    ],
    roles: ["Sales Associate", "Cashier", "Stock Associate", "Visual Merchandiser", "Manager"],
    shiftPatterns: [
      { label: "Opening", start: "9:30", end: "15:30" },
      { label: "Closing", start: "14:00", end: "18:30" },
      { label: "Full Day", start: "9:30", end: "18:30" },
    ],
    kpiLabels: { revenue: "Sales", bookings: "Transactions", avgValue: "Avg Order Value", secondary: "Items per Transaction" },
    botName: "Style Assistant",
    faqEntries: [
      { question: "What are your hours?", answer: "We're open Monday–Saturday 10 AM – 6 PM and Sunday 11 AM – 5 PM.", keywords: ["hours", "open", "when", "closed"] },
      { question: "Do you ship orders?", answer: "Yes! We offer local delivery in Vancouver and ship across Canada. Free shipping on orders over $100.", keywords: ["ship", "delivery", "online", "order", "mail"] },
      { question: "Can I return or exchange?", answer: "Absolutely — returns and exchanges within 30 days with receipt. Sale items are final sale.", keywords: ["return", "exchange", "refund", "policy"] },
      { question: "Do you offer gift wrapping?", answer: "Yes, complimentary gift wrapping is available on all purchases.", keywords: ["gift", "wrap", "present", "packaging"] },
      { question: "Do you carry local brands?", answer: "We're proud to feature over 15 local Vancouver designers and makers in our collection.", keywords: ["local", "brand", "designer", "vancouver", "made"] },
    ],
    emailTemplates: [
      { name: "New Arrivals", subject: "Just in: spring collection is here", previewText: "Fresh styles just landed — shop before they sell out." },
      { name: "Sale Announcement", subject: "25% off this weekend only", previewText: "Our biggest sale of the season starts Friday." },
      { name: "VIP Early Access", subject: "VIP exclusive: shop the sale early", previewText: "As a valued customer, you get first dibs before it goes public." },
      { name: "Restock Alert", subject: "Back in stock: your wishlist items", previewText: "The items you've been waiting for are back — grab them now." },
    ],
    reviewPlatforms: [
      { name: "Google", url: "https://g.page/main-street-boutique/review" },
      { name: "Yelp", url: "https://yelp.com/biz/main-street-boutique" },
      { name: "Facebook", url: "https://facebook.com/mainstreetboutique/reviews" },
    ],
    inventoryCategories: ["Clothing", "Accessories", "Home Goods", "Beauty", "Gifts"],
    inventoryUnit: "units",
    seoDirectories: ["Google Business Profile", "Yelp", "Facebook", "Instagram", "Shopify"],
    responseTime: "We typically respond within a few hours",
    contactFields: ["Full Name", "Email", "Phone", "What are you looking for?", "Message"],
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
      { name: "Victoria Chang", email: "victoria.c@westcoastadvisory.ca", phone: "(604) 555-4001", action: "booked strategy session", time: "10 min ago" },
      { name: "Robert Fraser", email: "robert.f@lawfirm.ca", phone: "(778) 555-4002", action: "submitted documents for review", time: "25 min ago" },
      { name: "Angela Wu", email: "angela.wu@techstartup.io", phone: "(604) 555-4003", action: "signed retainer agreement", time: "1 hr ago" },
      { name: "Patrick O'Brien", email: "patrick.ob@obrien.ca", phone: "(778) 555-4004", action: "paid invoice #2045", time: "2 hrs ago" },
      { name: "Diana Lopez", email: "diana.l@innovate.ca", phone: "(604) 555-4005", action: "requested follow-up meeting", time: "3 hrs ago" },
      { name: "Simon Clark", email: "simon.c@clarkconsulting.ca", phone: "(778) 555-4006", action: "completed onboarding forms", time: "5 hrs ago" },
    ],
    businessHours: "Mon–Fri 9:00 AM – 5:00 PM. By appointment only.",
    timeSlots: ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM"],
    taxRate: 5,
    depositPercent: 0,
    paymentTerms: "Net 30. Retainer clients billed monthly.",
    pipelineStages: [
      { id: "prospect", label: "Prospect" },
      { id: "discovery", label: "Discovery Call" },
      { id: "proposal", label: "Proposal Sent" },
      { id: "engaged", label: "Engaged" },
      { id: "lost", label: "Lost" },
    ],
    roles: ["Associate", "Analyst", "Senior Advisor", "Office Manager", "Partner"],
    shiftPatterns: [
      { label: "Standard", start: "9:00", end: "17:00" },
      { label: "Extended", start: "8:00", end: "18:00" },
      { label: "Half Day", start: "9:00", end: "13:00" },
    ],
    kpiLabels: { revenue: "Billings", bookings: "Active Engagements", avgValue: "Avg Engagement Value", secondary: "Retainer Clients" },
    botName: "Advisory Assistant",
    faqEntries: [
      { question: "What are your hours?", answer: "We're available Monday to Friday, 9 AM – 5 PM. All meetings are by appointment.", keywords: ["hours", "open", "available", "when"] },
      { question: "Do you offer a free consultation?", answer: "Yes — we offer a complimentary 30-minute discovery call to discuss your needs and see if we're a good fit.", keywords: ["free", "consultation", "discovery", "initial", "cost"] },
      { question: "What industries do you specialize in?", answer: "We work with tech startups, professional practices, and growing SMBs across Metro Vancouver.", keywords: ["industry", "specialize", "focus", "who", "work with"] },
      { question: "How are your fees structured?", answer: "We offer project-based pricing and monthly retainers. You'll always know the cost upfront — no surprises.", keywords: ["fee", "price", "cost", "rate", "retainer", "billing"] },
      { question: "Can we meet virtually?", answer: "Absolutely. We offer video consultations via Zoom or Google Meet, or in-person at our downtown Vancouver office.", keywords: ["virtual", "zoom", "remote", "video", "online", "meet"] },
    ],
    emailTemplates: [
      { name: "Quarterly Insights", subject: "Q1 business trends you should know", previewText: "Key market shifts and what they mean for your business." },
      { name: "Client Newsletter", subject: "What we've been working on", previewText: "Updates, wins, and resources from the Westcoast Advisory team." },
      { name: "Webinar Invitation", subject: "Free webinar: tax planning for 2026", previewText: "Join our senior advisors for practical tax strategies." },
      { name: "Engagement Follow-Up", subject: "How was your experience?", previewText: "We'd love your feedback on our recent work together." },
    ],
    reviewPlatforms: [
      { name: "Google", url: "https://g.page/westcoast-advisory/review" },
      { name: "LinkedIn", url: "https://linkedin.com/company/westcoast-advisory" },
      { name: "Clutch", url: "https://clutch.co/westcoast-advisory" },
    ],
    inventoryCategories: ["Office Supplies", "Software Licenses", "Documents", "Marketing Materials", "Equipment"],
    inventoryUnit: "items",
    seoDirectories: ["Google Business Profile", "LinkedIn", "Clutch", "Yelp", "Better Business Bureau"],
    responseTime: "We respond within 1 business day",
    contactFields: ["Full Name", "Email", "Phone", "Company Name", "How Can We Help?"],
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
