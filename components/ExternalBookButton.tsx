"use client";

import {
  trackEvent,
  trackBookingHandoff,
  isBookingUrl,
  planLabel,
  destinationLabel,
} from "@/lib/analytics";

/**
 * Button that links to the external GymMaster booking portal and fires a
 * `book_now_click` GA4 event with a `source` param so we can break down
 * which CTA on the site is driving bookings.
 *
 * Any href pointing at the GymMaster portal also fires `booking_handoff`, the
 * event that counts visitors actually leaving to book. Detected from the href
 * rather than passed in, so a new button cannot quietly go uncounted.
 */
export default function ExternalBookButton({
  href,
  source,
  children,
  className,
  eventName = "book_now_click",
  extraParams,
}: {
  href: string;
  source: string;
  children: React.ReactNode;
  className?: string;
  eventName?: string;
  extraParams?: Record<string, unknown>;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        const handoff = isBookingUrl(href);
        const plan = typeof extraParams?.plan === "string" ? planLabel(extraParams.plan) : undefined;
        // `handoff` last: it is derived from the href and a caller must not be
        // able to contradict it through extraParams, since the branch below
        // uses the derived value either way.
        trackEvent(eventName, {
          source,
          ...extraParams,
          ...(plan ? { plan } : {}),
          destination: destinationLabel(href),
          handoff,
        });
        if (handoff) {
          trackBookingHandoff({
            source,
            destination: href,
            plan,
            location_slug:
              typeof extraParams?.location_slug === "string" ? extraParams.location_slug : undefined,
          });
        }
      }}
      className={className}
    >
      {children}
    </a>
  );
}
