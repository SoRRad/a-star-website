import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import Script from "next/script";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { ScrollToTop } from "@/components/site/scroll-to-top";
import { RevealController } from "@/components/motion/reveal-controller";
import { CosmicBackground } from "@/components/cosmic/cosmic-background";
import { CursorGlow } from "@/components/cosmic/cursor-glow";
import { siteConfig } from "@/lib/site-config";
import { defaultOgImage } from "@/lib/metadata";
import { corporateSafeDetectScript } from "@/lib/corporate-safe";
import "./globals.css";

// Self-hosted latin subsets of the Google fonts (variable weight axes), so a
// flaky fonts.googleapis.com response can't fail the build.
const sans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const display = localFont({
  src: "./fonts/bricolage-grotesque-latin.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const technical = localFont({
  src: "./fonts/orbitron-latin.woff2",
  variable: "--font-orbitron",
  weight: "700 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} - ${siteConfig.fullName}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "surgical AI",
    "surgical computer vision",
    "AI in surgery",
    "Mayo Clinic",
    "decision support",
    "surgical education",
    "MOSI",
    "SIRIS",
    "A-STAR",
    "surgical augmentation",
  ],
  openGraph: {
    title: `${siteConfig.name} - ${siteConfig.fullName}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.tagline,
    images: [siteConfig.ogImage],
  },
  icons: {
    icon: [
      { url: "/logos/astar/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/logos/astar/favicon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/logos/astar/favicon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/logos/astar/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#000814",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${sans.variable} ${mono.variable} ${display.variable} ${technical.variable}`}
    >
      <head>
        {/* Detect corporate web-isolation proxies (e.g. Zscaler) before hydration so
            heavy effects (WebGL, smooth-scroll, cursor glow) never get a chance to start. */}
        <Script id="corporate-safe-detect" strategy="beforeInteractive">
          {corporateSafeDetectScript}
        </Script>
      </head>
      <body
        suppressHydrationWarning
        className="relative isolate min-h-screen overflow-x-hidden font-sans antialiased"
      >
        <CosmicBackground />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[var(--color-foreground)] focus:px-4 focus:py-2 focus:text-[var(--color-background)]"
        >
          Skip to main content
        </a>
        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>
        <RevealController />
        <CursorGlow />
        <SiteHeader />
        <main id="main" className="relative z-10 pt-12">
          {children}
        </main>
        <div className="relative z-10">
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
