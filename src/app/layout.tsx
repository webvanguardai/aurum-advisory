import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Aurum Advisory — Accounting & Business Consulting Dubai",
  description:
    "Aurum Advisory provides expert bookkeeping, VAT compliance, business setup, and financial consulting services in Dubai, UAE. UAE-licensed accountants serving 100+ businesses.",
  keywords:
    "accounting Dubai, bookkeeping Dubai, VAT consultant UAE, corporate tax UAE, business setup Dubai, financial consulting DIFC, VAT returns Dubai",
  metadataBase: new URL("https://aurum-advisory-jet.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Aurum Advisory — Accounting & Business Consulting Dubai",
    description:
      "Expert bookkeeping, VAT compliance, and financial consulting for businesses in Dubai.",
    url: "https://aurum-advisory-jet.vercel.app",
    siteName: "Aurum Advisory",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Aurum Advisory - Accounting & Business Consulting Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurum Advisory — Accounting & Business Consulting Dubai",
    description:
      "Expert bookkeeping, VAT compliance, and financial consulting in Dubai.",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
    ],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "Aurum Advisory",
  description:
    "Expert bookkeeping, VAT compliance, business setup, and financial consulting services in Dubai, UAE.",
  url: "https://aurum-advisory-jet.vercel.app",
  logo: "https://aurum-advisory-jet.vercel.app/favicon.svg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "DIFC",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.2131,
    longitude: 55.2796,
  },
  areaServed: "AE",
  telephone: "+971585324519",
  email: "hello@webvanguard.co",
  priceRange: "$$",
  sameAs: [],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-XXXXXXXXXX');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased bg-[#0F1117] text-[#E8ECF1]`}
      >
        {children}
      </body>
    </html>
  );
}
