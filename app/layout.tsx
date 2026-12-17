import type { Metadata, Viewport } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ChatbotWidget from "@/components/ChatbotWidget";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

import StructuredData from "./Components/StructuredData";

export const metadata: Metadata = {
  metadataBase: new URL("https://velantrio.com"),
  title: {
    default: "Velantrio | Tele Data Validation, BPO & KPO Services, Mohali",
    template: "%s | Velantrio"
  },
  description: "Velantrio provides tele data validation, BPO, KPO, and dedicated offshore support from Mohali, India with SLA-backed accuracy and daily reporting.",
  authors: [{ name: "Velantrio" }],
  creator: "Velantrio",
  publisher: "Velantrio",
  alternates: {
    canonical: "https://velantrio.com",
  },
  openGraph: {
    title: "Velantrio | Tele Data Validation, BPO & KPO Services, Mohali",
    description: "Velantrio provides tele data validation, BPO, KPO, and dedicated offshore support from Mohali, India with SLA-backed accuracy and daily reporting.",
    url: "https://velantrio.com",
    siteName: "Velantrio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Velantrio — Tele Data Validation, BPO & KPO Services in Mohali",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Velantrio | Tele Data Validation, BPO & KPO Services, Mohali",
    description: "Velantrio provides tele data validation, BPO, KPO, and dedicated offshore support from Mohali, India with SLA-backed accuracy and daily reporting.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "CuBrkL8RCk4f9JPoFHCUpGdMvltucTpRTtByr66kCQ0",
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col">
        <StructuredData />
        {children}
        <ChatbotWidget />
      </body>
    </html>
  );
}
