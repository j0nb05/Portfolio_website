import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { mainNav } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="text-lg font-bold tracking-tight">
              <span className="text-primary">Web</span>
              <span className="text-foreground">Craft</span>{" "}
              <span className="text-muted-foreground font-normal text-sm">
                Studio
              </span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Custom web development and IT solutions for Vancouver small
              businesses. Built to fit your workflow, not the other way around.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Navigation</h3>
            <ul className="space-y-2">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Demos */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Live Demos</h3>
            <ul className="space-y-2">
              {[
                { label: "Booking System", href: "/demos/booking" },
                { label: "Contact Forms", href: "/demos/contact-form" },
                { label: "Quote Builder", href: "/demos/quote-builder" },
                { label: "Dashboard", href: "/demos/dashboard" },
                { label: "Customer Portal", href: "/demos/customer-portal" },
                { label: "Invoicing", href: "/demos/invoice" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Vancouver, BC, Canada</span>
              </li>
              <li>
                <a
                  href="mailto:hello@webcraftstudio.ca"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  hello@webcraftstudio.ca
                </a>
              </li>
              <li>
                <a
                  href="tel:+16045551234"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  (604) 555-1234
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/50 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} WebCraft Studio. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
