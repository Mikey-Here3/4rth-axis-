import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { buildMetadata, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { PublicChrome, PublicFooter } from "@/components/layout/public-chrome";
import { MotionProvider, PageTransition } from "@/components/providers/page-transition";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { JsonLd } from "@/components/shared/json-ld";

/* Fonts — self-hosted Satoshi variable font via next/font */
const satoshi = localFont({
  src: "../public/fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...buildMetadata({}),
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand-mark.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#111A20",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={satoshi.variable}>
      <body>
        <div id="app-shell">
          <a
            href="#main"
            className="bg-lime-400 text-dark-950 fixed top-4 left-4 z-[100] -translate-y-24 rounded-lg px-5 py-3 text-sm font-semibold transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <MotionProvider>
            <SmoothScroll />
            <TooltipProvider delayDuration={150}>
              <PublicChrome />
              <main id="main">
                <PageTransition>{children}</PageTransition>
              </main>
              <PublicFooter />
              <Toaster />
            </TooltipProvider>
          </MotionProvider>
        </div>
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
      </body>
    </html>
  );
}
