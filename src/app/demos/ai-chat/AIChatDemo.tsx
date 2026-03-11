"use client";

import { useState, useEffect, useRef } from "react";
import {
  Send,
  Bot,
  User,
  Settings,
  MessageCircle,
  Sparkles,
  X,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useDemoTheme } from "../_components/DemoThemeProvider";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

function getFAQs(labels: { tagline: string; businessType: string; services: { name: string; price: number; duration: string }[]; appointment: string }): FAQItem[] {
  const s = labels.services;
  return [
    {
      question: "What are your hours?",
      answer: `${labels.tagline} is open Monday to Friday, 9 AM – 6 PM, and Saturday 10 AM – 4 PM. We're closed on Sundays and statutory holidays.`,
    },
    {
      question: "How much does it cost?",
      answer: `Our pricing varies by service. For example, ${s[0]?.name} starts at $${s[0]?.price}, and ${s[1]?.name} is $${s[1]?.price}. Contact us for a custom quote!`,
    },
    {
      question: `How do I book ${labels.appointment.toLowerCase()}?`,
      answer: `You can book a ${labels.appointment.toLowerCase()} right through our website! Just visit our booking page, pick a date and time that works for you, and you'll get a confirmation email right away.`,
    },
    {
      question: "Where are you located?",
      answer: `We're located in Vancouver, BC. You can find us easily on Google Maps — just search for "${labels.tagline}". Free street parking is usually available nearby.`,
    },
    {
      question: "Do you offer free consultations?",
      answer: `Yes! We offer a free initial consultation to understand your needs and see if we're a good fit. No pressure, no obligation — just a friendly conversation.`,
    },
    {
      question: `What ${labels.services.length > 0 ? "services" : "products"} do you offer?`,
      answer: `We offer a range of services including ${s.slice(0, 3).map((sv) => sv.name).join(", ")}${s.length > 3 ? `, and more` : ""}. Each can be customized to your specific needs.`,
    },
  ];
}

function findBestMatch(input: string, faqs: FAQItem[]): string | null {
  const lower = input.toLowerCase();
  const keywords: Record<string, number[]> = {
    hour: [0],
    open: [0],
    time: [0],
    close: [0],
    cost: [1],
    price: [1],
    much: [1],
    expensive: [1],
    book: [2],
    appointment: [2],
    schedule: [2],
    reserv: [2],
    where: [3],
    location: [3],
    address: [3],
    find: [3],
    free: [4],
    consult: [4],
    service: [5],
    offer: [5],
    do: [5],
    what: [5, 1],
  };

  let bestIdx: number | null = null;
  let bestScore = 0;

  for (const [keyword, indices] of Object.entries(keywords)) {
    if (lower.includes(keyword)) {
      for (const idx of indices) {
        const score = keyword.length;
        if (score > bestScore) {
          bestScore = score;
          bestIdx = idx;
        }
      }
    }
  }

  if (bestIdx !== null) return faqs[bestIdx].answer;
  return null;
}

export function AIChatDemo() {
  const { labels } = useDemoTheme();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showConfig, setShowConfig] = useState(true);
  const [widgetOpen, setWidgetOpen] = useState(false);
  const [botName, setBotName] = useState("Assistant");
  const [greeting, setGreeting] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  let nextId = useRef(1);

  const faqs = getFAQs(labels);

  useEffect(() => {
    setGreeting(
      `Hi! 👋 Welcome to ${labels.tagline}. I'm here to help with any questions about our ${labels.businessType.toLowerCase()} services. What can I help you with?`
    );
    setMessages([]);
    setWidgetOpen(false);
  }, [labels]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend() {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: nextId.current++,
      role: "user",
      text: input.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const match = findBestMatch(userMsg.text, faqs);
      const botResponse = match
        || `That's a great question! I'd recommend reaching out to our team directly for the most accurate answer. You can contact us through our website or call during business hours. Is there anything else I can help with?`;
      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, role: "bot", text: botResponse },
      ]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  }

  return (
    <div className="p-6 sm:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Configuration panel */}
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Widget Configurator
          </h2>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Bot Name</Label>
              <Input
                value={botName}
                onChange={(e) => setBotName(e.target.value)}
                placeholder="e.g., Helper, Assistant"
              />
            </div>

            <div className="space-y-2">
              <Label>Welcome Message</Label>
              <textarea
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm min-h-[80px] resize-none"
              />
            </div>

            <Separator />

            <div>
              <Label className="mb-2 block">FAQ Knowledge Base</Label>
              <p className="text-xs text-muted-foreground mb-3">
                The chatbot answers questions based on these trained responses.
                In a real implementation, this would be customized with your
                specific business information.
              </p>
              <div className="space-y-2">
                {faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg border bg-muted/30 text-sm"
                  >
                    <p className="font-medium text-xs mb-1">Q: {faq.question}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      A: {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div className="p-3 rounded-lg bg-accent/50 text-xs text-muted-foreground">
              <p className="font-medium text-foreground mb-1">How it works:</p>
              <p>
                This demo matches user questions against trained FAQ pairs using
                keyword matching. A real implementation would use AI (Claude API)
                for natural language understanding, handle follow-up questions,
                and escalate to a human when needed.
              </p>
            </div>
          </div>
        </div>

        {/* Chat widget preview */}
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Live Preview
          </h2>

          <div className="relative bg-muted/20 rounded-xl border p-6 min-h-[500px] flex items-end justify-end">
            {/* Mock website background */}
            <div className="absolute inset-0 p-6 opacity-30">
              <div className="h-4 w-32 bg-muted rounded mb-4" />
              <div className="h-3 w-48 bg-muted rounded mb-2" />
              <div className="h-3 w-40 bg-muted rounded mb-6" />
              <div className="h-24 w-full bg-muted rounded mb-4" />
              <div className="h-3 w-56 bg-muted rounded mb-2" />
              <div className="h-3 w-44 bg-muted rounded" />
            </div>

            {/* Chat widget */}
            {widgetOpen ? (
              <Card className="w-full max-w-[360px] shadow-xl relative z-10">
                <div className="flex items-center justify-between p-3 border-b bg-primary text-primary-foreground rounded-t-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{botName}</p>
                      <p className="text-[10px] opacity-80">
                        {labels.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setWidgetOpen(false)}
                      className="p-1 hover:bg-primary-foreground/10 rounded"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        setWidgetOpen(false);
                        setMessages([]);
                      }}
                      className="p-1 hover:bg-primary-foreground/10 rounded"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="h-[320px] overflow-y-auto p-3 space-y-3">
                  {/* Greeting */}
                  <div className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <div className="bg-muted rounded-lg rounded-tl-none px-3 py-2 text-sm max-w-[85%]">
                      {greeting}
                    </div>
                  </div>

                  {/* Suggested questions */}
                  {messages.length === 0 && (
                    <div className="flex flex-wrap gap-1.5 pl-8">
                      {faqs.slice(0, 3).map((faq, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setInput(faq.question);
                          }}
                          className="text-[11px] px-2.5 py-1 rounded-full border hover:bg-primary/5 hover:border-primary/30 transition-colors text-muted-foreground"
                        >
                          {faq.question}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Messages */}
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-2 ${msg.role === "user" ? "justify-end" : ""}`}
                    >
                      {msg.role === "bot" && (
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Bot className="h-3.5 w-3.5 text-primary" />
                        </div>
                      )}
                      <div
                        className={`rounded-lg px-3 py-2 text-sm max-w-[85%] ${
                          msg.role === "user"
                            ? "bg-primary text-primary-foreground rounded-tr-none"
                            : "bg-muted rounded-tl-none"
                        }`}
                      >
                        {msg.text}
                      </div>
                      {msg.role === "user" && (
                        <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5">
                          <User className="h-3.5 w-3.5 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Bot className="h-3.5 w-3.5 text-primary" />
                      </div>
                      <div className="bg-muted rounded-lg rounded-tl-none px-3 py-2 text-sm">
                        <span className="flex gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "300ms" }} />
                        </span>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="p-3 border-t">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSend();
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Type your message..."
                      className="text-sm h-9"
                    />
                    <Button size="sm" type="submit" className="h-9 px-3">
                      <Send className="h-3.5 w-3.5" />
                    </Button>
                  </form>
                </div>
              </Card>
            ) : (
              <button
                onClick={() => setWidgetOpen(true)}
                className="relative z-10 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl flex items-center justify-center transition-shadow"
              >
                <MessageCircle className="h-6 w-6" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-chart-2 text-[9px] font-bold text-white flex items-center justify-center">
                  1
                </span>
              </button>
            )}
          </div>

          <p className="mt-3 text-xs text-muted-foreground text-center">
            Click the chat bubble to open the widget. Try asking about hours,
            pricing, or booking.
          </p>
        </div>
      </div>
    </div>
  );
}
