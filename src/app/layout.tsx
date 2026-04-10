import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Aurum Advisory | Wealth Management & Family Office | DIFC Dubai",
  description:
    "Aurum Advisory is a DFSA-regulated boutique wealth management and family office firm in DIFC, Dubai. Personalized strategies for high-net-worth individuals and families.",
  keywords:
    "wealth management Dubai, DIFC wealth management, family office Dubai, HNWI advisory, portfolio management UAE, tax efficiency Dubai, DFSA regulated, financial planning DIFC",
  metadataBase: new URL("https://aurum-advisory.vercel.app"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Aurum Advisory | Wealth Management & Family Office | DIFC Dubai",
    description:
      "DFSA-regulated boutique wealth management for high-net-worth individuals and families in Dubai.",
    url: "https://aurum-advisory.vercel.app",
    siteName: "Aurum Advisory",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Aurum Advisory - DIFC Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurum Advisory | Wealth Management | DIFC Dubai",
    description:
      "DFSA-regulated boutique wealth management for HNWIs in Dubai.",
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
  "@type": "FinancialService",
  name: "Aurum Advisory",
  description:
    "DFSA-regulated boutique wealth management and family office firm in DIFC, Dubai.",
  url: "https://aurum-advisory.vercel.app",
  logo: "https://aurum-advisory.vercel.app/favicon.svg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Gate Village, DIFC",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  areaServed: "AE",
  telephone: "+971585324519",
  priceRange: "$$$$$",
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
          src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-PLACEHOLDER');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-[#0a0a0f] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
