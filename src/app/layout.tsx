import type { Metadata } from "next";
import { Cormorant_Garamond, Fraunces, Geist, Geist_Mono } from "next/font/google";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OfferModal } from "@/components/OfferModal";
import { SmoothScroll } from "@/components/SmoothScroll";
import ToastProvider from "@/components/ToastProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Home | The Golden Gate Hotel",
    template: "%s | The Golden Gate Hotel",
  },
  description: "Welcome to The Golden Gate Hotel.",
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/img/logo.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: "/img/logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorantGaramond.variable} ${fraunces.variable} antialiased`}
    >
      <body suppressHydrationWarning className="bg-white text-neutral-900">
        <Header />
        <SmoothScroll>
          {children}
          <Footer />
        </SmoothScroll>
        <FloatingWhatsApp />
        <OfferModal />
        <ToastProvider />
      </body>
    </html>
  );
}
