import type { Metadata } from "next";
import { Geist, Jost } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import MobileCTA from "@/components/MobileCTA";
import ExitIntent from "@/components/ExitIntent";
import BronzeBot from "@/components/BronzeBot";
import PageViewTracker from "@/components/PageViewTracker";
import PreviewRibbon from "@/components/PreviewRibbon";
import ScrollReveal from "@/components/ScrollReveal";
import AnnouncementBar from "@/components/AnnouncementBar";
import PromoModal from "@/components/PromoModal";
import { ANNOUNCEMENT } from "@/lib/site";
import { BF_GLOW_TRIO, announcementHeadScript } from "@/lib/promos/black-friday-glow-trio";
import { IS_PREVIEW, isPreviewRequest } from "@/lib/preview";
import { GA_ID, BOOKING_HOST } from "@/lib/analytics";
import { SITE_URL } from "@/lib/locations";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Heading typeface, chosen to match the Tanned Co. logo lettering.
const displayFont = Jost({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const OG_IMAGE =
  `${SITE_URL}/images/hero-group-five-white.jpg`;

// Analytics only load on production builds that are not Vercel preview deployments,
// so local runs and partner previews don't pollute GA. Same VERCEL_ENV=preview check
// as lib/preview.ts (build-time NEXT_PUBLIC_VERCEL_ENV, plus server VERCEL_ENV).
const ANALYTICS_ENABLED = process.env.NODE_ENV === "production" && !IS_PREVIEW && !isPreviewRequest();

export const metadata: Metadata = {
  title: {
    default: "Tanned Co. | Sydney's Automated Spray Tan Studio",
    template: "%s | Tanned Co.",
  },
  description:
    "Sydney's first automated spray tan studio. Your own private room, open 7 days, 6am to midnight, at 5 studios across Sydney.",
  metadataBase: new URL(SITE_URL),
  // Preview deployments only (VERCEL_ENV=preview, same check as lib/preview.ts): keep them out of
  // search results. Production and local builds stay indexable. Vercel also sends
  // "x-robots-tag: noindex" on preview URLs by itself.
  ...(process.env.VERCEL_ENV === "preview" || process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"
    ? { robots: { index: false, follow: false } }
    : {}),
  alternates: { canonical: SITE_URL },
  openGraph: {
    siteName: "Tanned Co.",
    locale: "en_AU",
    type: "website",
    url: SITE_URL,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 800,
        alt: "Tanned Co. Sydney's Automated Spray Tan Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-AU"
      // Lets Next.js switch smooth scrolling off during page changes, so new pages open at the top
      // while in-page anchor links still scroll smoothly (globals.css sets scroll-behavior: smooth).
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${displayFont.variable} h-full antialiased${ANNOUNCEMENT.enabled || BF_GLOW_TRIO.enabled ? "" : " announce-off"}${IS_PREVIEW ? " is-preview" : ""}`}
      // The inline script below may add "promo-on" / "announce-off" before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Pick the Black Friday or franchise strip, and hide a dismissed one, before first paint
            (no flash, no layout shift). Falls back to the franchise strip by itself once the promo ends. */}
        <script dangerouslySetInnerHTML={{ __html: announcementHeadScript() }} />
      </head>
      {ANALYTICS_ENABLED && (
        <>
          {/* Google Analytics 4 */}
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          {/* `linker` below: bookings complete on GymMaster, a separate domain. Without it,
              every visitor who goes to book and comes back starts a second session credited to
              gymmasteronline.com as the referrer, which both inflates session counts and
              overwrites the real source. gtag decorates links to the listed domains with _gl so
              the client id carries across. This only takes effect on the GymMaster side once
              that portal also loads this same measurement id; see
              docs/analytics/booking-tracking.md.

              Keep this comment out here, not inside the script string below: a `//` comment in
              there would comment out the rest of the config if the markup is ever minified. */}
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', {
                send_page_view: false,
                linker: {
                  domains: ['${BOOKING_HOST}', 'tannedco.com.au', 'www.tannedco.com.au'],
                  accept_incoming: true,
                },
              });
            `}
          </Script>
        </>
      )}
      <body className="min-h-full flex flex-col pt-[var(--top-h)] pb-[calc(var(--cta-h)+env(safe-area-inset-bottom,0px))] md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-5 focus:py-3 btn btn-dark"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <PageViewTracker />
        {children}
        <ScrollReveal />
        <MobileCTA />
        <ExitIntent />
        <PromoModal />
        <BronzeBot />
        <PreviewRibbon />
      </body>
    </html>
  );
}
