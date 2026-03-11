"use client";

import { useState, useMemo } from "react";
import {
  Star,
  MessageSquare,
  Send,
  TrendingUp,
  Clock,
  ThumbsUp,
  BarChart3,
  Copy,
  Check,
  Mail,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDemoTheme } from "../_components/DemoThemeProvider";

/* ------------------------------------------------------------------ */
/*  Stars helper                                                      */
/* ------------------------------------------------------------------ */

function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          className={
            i < rating
              ? "fill-yellow-400 text-yellow-400"
              : "fill-muted text-muted"
          }
        />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Mock review data factory (depends on labels)                      */
/* ------------------------------------------------------------------ */

interface Review {
  id: number;
  name: string;
  rating: number;
  date: string;
  text: string;
  replied: boolean;
}

function buildReviews(
  businessName: string,
  services: { name: string; price: number; duration: string }[]
): Review[] {
  const svc = (i: number) => services[i % services.length].name;

  return [
    {
      id: 1,
      name: "Jessica Lam",
      rating: 5,
      date: "2 days ago",
      text: `Absolutely outstanding experience at ${businessName}! The ${svc(0)} was handled with such professionalism. Will definitely be coming back.`,
      replied: true,
    },
    {
      id: 2,
      name: "Derek Okafor",
      rating: 5,
      date: "4 days ago",
      text: `Best ${svc(1).toLowerCase()} service in Vancouver. Punctual, transparent pricing, and the results speak for themselves. Highly recommend!`,
      replied: true,
    },
    {
      id: 3,
      name: "Anh Nguyen",
      rating: 4,
      date: "1 week ago",
      text: `Great service overall. The ${svc(2).toLowerCase()} was done well, though the scheduling took a bit longer than expected. Would still recommend.`,
      replied: false,
    },
    {
      id: 4,
      name: "Marcus Tremblay",
      rating: 2,
      date: "1 week ago",
      text: `Waited over 30 minutes past my scheduled time for ${svc(3).toLowerCase()}. The service itself was fine, but the wait was frustrating. Communication could be better.`,
      replied: false,
    },
    {
      id: 5,
      name: "Priya Sandhu",
      rating: 5,
      date: "2 weeks ago",
      text: `${businessName} never disappoints. This was my third visit and the quality is always consistent. The team really knows what they're doing.`,
      replied: true,
    },
    {
      id: 6,
      name: "Tyler Whitfield",
      rating: 4,
      date: "2 weeks ago",
      text: `Solid ${svc(0).toLowerCase()} work. Fair pricing compared to others in the area. The only reason I'm not giving 5 stars is the parking situation.`,
      replied: false,
    },
    {
      id: 7,
      name: "Emily Tanaka",
      rating: 3,
      date: "3 weeks ago",
      text: `Mixed feelings. The ${svc(1).toLowerCase()} was adequate but I expected more for the price. Staff were friendly though, so I'd give them another shot.`,
      replied: false,
    },
    {
      id: 8,
      name: "Raj Bhatti",
      rating: 5,
      date: "3 weeks ago",
      text: `Found ${businessName} through a friend's recommendation and I'm so glad I did. The ${svc(4 % services.length).toLowerCase()} exceeded my expectations. Five stars all the way.`,
      replied: true,
    },
  ];
}

/* ------------------------------------------------------------------ */
/*  Response templates                                                */
/* ------------------------------------------------------------------ */

const responseTemplates = [
  {
    label: "Thank You (Positive)",
    icon: ThumbsUp,
    text: "Thank you so much for your kind words! We're thrilled you had a great experience. We look forward to seeing you again soon.",
  },
  {
    label: "Apologize (Negative)",
    icon: MessageSquare,
    text: "We're sorry to hear about your experience. This is not the standard we hold ourselves to. We'd love the chance to make it right -- please reach out to us directly so we can address your concerns.",
  },
  {
    label: "Scheduling Apology",
    icon: Clock,
    text: "We sincerely apologize for the wait. We understand your time is valuable and we're actively working to improve our scheduling process. Thank you for your patience and feedback.",
  },
  {
    label: "General Follow-up",
    icon: Send,
    text: "Thank you for taking the time to leave a review. Your feedback helps us improve. If there's anything else we can do for you, please don't hesitate to reach out.",
  },
];

/* ------------------------------------------------------------------ */
/*  Main component                                                    */
/* ------------------------------------------------------------------ */

export function ReviewManagerDemo() {
  const { labels } = useDemoTheme();

  const reviews = useMemo(
    () => buildReviews(labels.tagline, labels.services),
    [labels.tagline, labels.services]
  );

  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [repliedIds, setRepliedIds] = useState<Set<number>>(
    () => new Set(reviews.filter((r) => r.replied).map((r) => r.id))
  );
  const [copiedTemplate, setCopiedTemplate] = useState<number | null>(null);

  // Review request state
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [requestChannel, setRequestChannel] = useState<"email" | "sms">(
    "email"
  );
  const [requestSent, setRequestSent] = useState(false);

  // Stats
  const avgRating =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const totalReviews = reviews.length;
  const responseRate = Math.round(
    (reviews.filter((r) => repliedIds.has(r.id)).length / totalReviews) * 100
  );
  const reviewsThisMonth = reviews.filter(
    (r) => r.date.includes("day") || r.date.includes("week")
  ).length;

  function handleReply(reviewId: number) {
    if (!replyText.trim()) return;
    setRepliedIds((prev) => new Set(prev).add(reviewId));
    setReplyingTo(null);
    setReplyText("");
  }

  function handleUseTemplate(index: number) {
    setReplyText(responseTemplates[index].text);
    setCopiedTemplate(index);
    setTimeout(() => setCopiedTemplate(null), 1500);
  }

  function handleSendRequest() {
    if (!selectedCustomer) return;
    setRequestSent(true);
    setTimeout(() => setRequestSent(false), 3000);
  }

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* ---- Overview Stats ---- */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="text-2xl font-bold">
                {avgRating.toFixed(1)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">Average Rating</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <BarChart3 className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{totalReviews}</span>
            </div>
            <p className="text-xs text-muted-foreground">Total Reviews</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <MessageSquare className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{responseRate}%</span>
            </div>
            <p className="text-xs text-muted-foreground">Response Rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{reviewsThisMonth}</span>
            </div>
            <p className="text-xs text-muted-foreground">This Month</p>
          </CardContent>
        </Card>
      </div>

      {/* ---- Tabbed Sections ---- */}
      <Tabs defaultValue="reviews">
        <TabsList className="mb-4">
          <TabsTrigger value="reviews" className="gap-1.5">
            <Star className="h-3.5 w-3.5" />
            Reviews
          </TabsTrigger>
          <TabsTrigger value="templates" className="gap-1.5">
            <Copy className="h-3.5 w-3.5" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="request" className="gap-1.5">
            <Send className="h-3.5 w-3.5" />
            Request Review
          </TabsTrigger>
        </TabsList>

        {/* ---- Review Feed ---- */}
        <TabsContent value="reviews">
          <div className="space-y-3">
            {reviews.map((review) => {
              const isReplied = repliedIds.has(review.id);
              const isReplying = replyingTo === review.id;

              return (
                <Card key={review.id}>
                  <CardContent className="p-4 space-y-3">
                    {/* Header row */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-sm">
                            {review.name}
                          </span>
                          <Stars rating={review.rating} size={14} />
                          {isReplied && (
                            <Badge
                              variant="secondary"
                              className="text-[10px] px-1.5 py-0"
                            >
                              Replied
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {review.date}
                        </p>
                      </div>
                      {review.rating <= 3 && (
                        <Badge
                          variant="destructive"
                          className="text-[10px] shrink-0"
                        >
                          Needs Attention
                        </Badge>
                      )}
                    </div>

                    {/* Review body */}
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {review.text}
                    </p>

                    {/* Reply area */}
                    {isReplying ? (
                      <div className="space-y-2 pt-1">
                        <Separator />
                        <Textarea
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Write your reply..."
                          className="text-sm min-h-20"
                        />
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleReply(review.id)}
                            disabled={!replyText.trim()}
                          >
                            <Send className="h-3.5 w-3.5 mr-1.5" />
                            Post Reply
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setReplyingTo(null);
                              setReplyText("");
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      !isReplied && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setReplyingTo(review.id)}
                        >
                          <MessageSquare className="h-3.5 w-3.5 mr-1.5" />
                          Reply
                        </Button>
                      )
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* ---- Response Templates ---- */}
        <TabsContent value="templates">
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Click a template to copy it into your reply. Open a review reply
              first, then use a template to pre-fill your response.
            </p>
            {responseTemplates.map((tpl, i) => {
              const Icon = tpl.icon;
              return (
                <Card key={i}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-primary shrink-0" />
                          <span className="text-sm font-medium">
                            {tpl.label}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {tpl.text}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="shrink-0"
                        onClick={() => handleUseTemplate(i)}
                      >
                        {copiedTemplate === i ? (
                          <>
                            <Check className="h-3.5 w-3.5 mr-1" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 mr-1" />
                            Use
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* ---- Review Request Composer ---- */}
        <TabsContent value="request">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Form */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Select {labels.customer}
                </label>
                <div className="grid gap-2">
                  {labels.recentCustomers.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => {
                        setSelectedCustomer(c.name);
                        setRequestSent(false);
                      }}
                      className={`flex items-center justify-between p-3 rounded-lg border text-left text-sm transition-colors ${
                        selectedCustomer === c.name
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <div>
                        <span className="font-medium">{c.name}</span>
                        <span className="text-muted-foreground ml-2 text-xs">
                          {c.action}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {c.time}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <label className="text-sm font-medium">Send via</label>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={requestChannel === "email" ? "default" : "outline"}
                    onClick={() => setRequestChannel("email")}
                  >
                    <Mail className="h-3.5 w-3.5 mr-1.5" />
                    Email
                  </Button>
                  <Button
                    size="sm"
                    variant={requestChannel === "sms" ? "default" : "outline"}
                    onClick={() => setRequestChannel("sms")}
                  >
                    <Smartphone className="h-3.5 w-3.5 mr-1.5" />
                    SMS
                  </Button>
                </div>
              </div>

              <Button
                className="w-full"
                disabled={!selectedCustomer || requestSent}
                onClick={handleSendRequest}
              >
                {requestSent ? (
                  <>
                    <Check className="h-4 w-4 mr-1.5" />
                    Request Sent!
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-1.5" />
                    Send Review Request
                  </>
                )}
              </Button>
            </div>

            {/* Preview */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                {requestChannel === "email" ? "Email" : "SMS"} Preview
              </label>
              <Card className="bg-muted/30">
                <CardContent className="p-4 space-y-3 text-sm">
                  {requestChannel === "email" ? (
                    <>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <p>
                          <span className="font-medium text-foreground">
                            To:
                          </span>{" "}
                          {selectedCustomer
                            ? labels.recentCustomers.find((c) => c.name === selectedCustomer)?.email ?? `${selectedCustomer.toLowerCase().replace(" ", ".")}@email.com`
                            : "Select a customer"}
                        </p>
                        <p>
                          <span className="font-medium text-foreground">
                            Subject:
                          </span>{" "}
                          How was your experience at {labels.tagline}?
                        </p>
                      </div>
                      <Separator />
                      <div className="space-y-3">
                        <p>
                          Hi{" "}
                          {selectedCustomer
                            ? selectedCustomer.split(" ")[0]
                            : "there"}
                          ,
                        </p>
                        <p className="text-muted-foreground">
                          Thank you for choosing {labels.tagline}! We hope you
                          had a great experience. Your feedback means the world
                          to us and helps other customers find us.
                        </p>
                        <p className="text-muted-foreground">
                          Would you mind taking a moment to share your thoughts?
                        </p>
                        <div className="pt-1">
                          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
                            <Star className="h-4 w-4" />
                            Leave Us a Review on {labels.reviewPlatforms[0]?.name ?? "Google"}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground pt-2">
                          -- The {labels.tagline} Team
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <div className="text-xs text-muted-foreground">
                        <span className="font-medium text-foreground">
                          To:
                        </span>{" "}
                        {selectedCustomer
                          ? labels.recentCustomers.find((c) => c.name === selectedCustomer)?.phone ?? selectedCustomer
                          : "Select a customer"}
                      </div>
                      <Separator />
                      <div className="bg-background rounded-lg p-3 space-y-2">
                        <p>
                          Hi{" "}
                          {selectedCustomer
                            ? selectedCustomer.split(" ")[0]
                            : "there"}
                          ! Thanks for visiting {labels.tagline}. We&apos;d love
                          to hear how it went.
                        </p>
                        <p className="text-primary underline text-xs">
                          {labels.reviewPlatforms[0]?.url ?? `g.page/${labels.tagline.toLowerCase().replace(/\s+/g, "-")}/review`}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
