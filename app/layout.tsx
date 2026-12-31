import type { Metadata } from "next";
import React from "react";
import { Archivo_Black, Bitcount_Prop_Single, Advent_Pro } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from '@vercel/speed-insights/next';
import SmoothScroll from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/ThemeProvider";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo-black",
});

const bitcount = Bitcount_Prop_Single({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bitcount",
  display: "swap",
  fallback: ["monospace"],
  adjustFontFallback: false,
});

const adventPro = Advent_Pro({
  subsets: ["latin"],
  variable: "--font-advent-pro",
});

const siteUrl = "https://holyarsenic.vercel.app";
const siteDescription =
  "Portfolio of Rohan Kamat (holyarsenic) — Full Stack Developer building scalable web applications with Next.js, React, TypeScript, Node.js, and MongoDB.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Rohan Kamat | Full Stack Developer",
    template: "%s | Rohan Kamat",
  },

  description: siteDescription,

  keywords: [
    "Rohan Kamat",
    "holyarsenic",
    "Full Stack Developer",
    "Software Engineer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "Portfolio",
    "Web Development",
  ],

  authors: [
    {
      name: "Rohan Kamat",
      url: siteUrl,
    },
  ],

  creator: "holyarsenic",
  publisher: "holyarsenic",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Rohan Kamat",
    title: "Rohan Kamat | Full Stack Developer",
    description: siteDescription,
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Rohan Kamat - Full Stack Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Rohan Kamat | Full Stack Developer",
    description: siteDescription,
    creator: "@holyarsenic",
    images: ["/profile.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Rohan Kamat",
      alternateName: "holyarsenic",
      url: siteUrl,
      image: `${siteUrl}/profile.jpg`,
      jobTitle: "Full Stack Developer",
      description: siteDescription,
      sameAs: [
        "https://github.com/holyarsenic",
        "https://www.linkedin.com/in/rohankt4/",
        "https://x.com/holyarsenic",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "Full-Stack Web Development",
      ],
    },
    {
      "@type": "WebSite",
      name: "Rohan Kamat Portfolio",
      url: siteUrl,
      author: {
        "@type": "Person",
        name: "Rohan Kamat",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivoBlack.variable} ${bitcount.variable} ${adventPro.variable} antialiased`}
    >
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          enableColorScheme={false}
        >
        <SmoothScroll />
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}