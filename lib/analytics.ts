// Google Analytics 4 helper
// Add NEXT_PUBLIC_GA_ID to env to override the default.

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-TY1H7HH0NF";

type GtagFn = (
  command: "event" | "config" | "set" | "consent",
  target: string,
  params?: Record<string, unknown>
) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
    dataLayer?: unknown[];
  }
}

/**
 * Fire a custom GA4 event.
 * Usage: trackEvent("book_now_click", { source: "navbar" });
 */
export function trackEvent(
  name: string,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

/**
 * Explicitly fire a page_view (for SPA route changes).
 */
export function trackPageView(url: string, title?: string): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", "page_view", {
    page_location: url,
    page_title: title ?? document.title,
    page_path: new URL(url).pathname,
  });
}

/**
 * Host of the GymMaster portal, where every booking and pack purchase actually
 * completes. The site itself can only ever see the moment a visitor leaves for
 * it, so that moment is tracked as its own event (below).
 */
export const BOOKING_HOST = "tannedco.gymmasteronline.com";

/**
 * Base for resolving a relative href. Only ever used to give `new URL()` a base
 * so site-relative hrefs parse; the value never reaches GA4. Deliberately a
 * local constant rather than an import of SITE_URL from lib/locations, which
 * would pull the whole studio data array into every bundle that touches
 * analytics, the root layout included.
 */
const URL_BASE = "https://www.tannedco.com.au";

/** True when a link sends the visitor to the GymMaster booking portal. */
export function isBookingUrl(href: string): boolean {
  try {
    return new URL(href, URL_BASE).hostname === BOOKING_HOST;
  } catch {
    return false;
  }
}

/**
 * Path and query of a link, for the `destination` param.
 *
 * GA4 truncates an event parameter value at 100 characters, silently. The
 * 10 pack booking URLs are already 99, so a three digit companyid
 * ("?companyid=100") or any extra query param would tip them over and GA4
 * would cut the end off without reporting it. Handoffs all go to one host, so
 * the origin carries no information worth the 36 characters it costs.
 */
export function destinationLabel(href: string): string {
  try {
    const url = new URL(href, URL_BASE);
    return url.pathname + url.search + url.hash;
  } catch {
    return href;
  }
}

/**
 * One spelling per plan in GA4.
 *
 * The code calls the 10 pack `tenPack` (the BookingPlan type) in some places and
 * `10_pack` in others. Sent raw, those become two separate rows in every report,
 * so every plan param goes through here first.
 */
const PLAN_LABELS: Record<string, string> = {
  casual: "casual",
  tenPack: "10_pack",
  ten_pack: "10_pack",
  "10_pack": "10_pack",
  membership: "membership",
};

export function planLabel(plan?: string): string | undefined {
  if (!plan) return undefined;
  return PLAN_LABELS[plan] ?? plan;
}

/**
 * The visitor is leaving for GymMaster to book or buy.
 *
 * This is the last step the website can observe: GymMaster is a separate domain
 * and carries no tag of ours, so nothing past this point (time chosen, payment,
 * abandonment) reaches GA4. Mark `booking_handoff` as a key event in GA4 and
 * treat it as the closest available proxy for a booking, not as a booking.
 *
 * Kept separate from `book_now_click`, which also fires on buttons that only
 * move the visitor around our own site (navbar, sticky bar) and so counts
 * intent rather than departures.
 */
export function trackBookingHandoff(params: {
  /** Which CTA, matching the `source` on the paired book_now_click. */
  source: string;
  /** "casual", "10_pack", "membership". */
  plan?: string;
  /** Studio slug, e.g. "edensor-park". Required for per-studio reporting. */
  location_slug?: string;
  /** Full href. Sent as path and query only, see destinationLabel. */
  destination: string;
}): void {
  trackEvent("booking_handoff", {
    ...params,
    plan: planLabel(params.plan),
    destination: destinationLabel(params.destination),
  });
}
