import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WebCraft Studio | Vancouver Web Developer & IT Consultant",
  description:
    "Custom web development and IT solutions for Vancouver small businesses. Booking systems, dashboards, customer portals, and more — built to fit your business.",
  metadataBase: new URL("https://webcraftstudio.ca"),
  openGraph: {
    locale: "en_CA",
    type: "website",
    siteName: "WebCraft Studio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>
        <Navbar />
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
