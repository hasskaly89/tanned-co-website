// Marketing consent wording shown beside lead forms. Bump the version whenever
// the wording changes so every stored record says exactly what the person saw.
// DRAFT: wording pending owner approval.
export const MARKETING_CONSENT_VERSION = "2026-10-draft-1";

export const MARKETING_CONSENT_TEXT =
  "Also send me Tanned Co. news and offers by SMS and email. I can unsubscribe at any time.";

export const FIRST_TIMER_OFFER = {
  headline: "10% off your first casual tan",
  /**
   * Phone-width label. The full headline wraps a hero button onto two lines, which
   * leaves the secondary offer wider than the primary Book button beside it.
   */
  short: "10% off",
  // Expiry, single use and stacking with other offers: pending Hass, do not add yet.
  terms: "New customers only. One per person. Casual tans only.",
} as const;
