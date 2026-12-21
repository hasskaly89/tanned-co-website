"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import { CASUAL, GLOW_CLUB, GLOW_CLUB_PER_TAN_UNDER, TEN_PACK, formatAud, PRICE_TEXT } from "@/lib/pricing";
import { GLOW_CLUB_SIGNUP_URL } from "@/lib/locations";
import { GLOW_KEY_TITLE } from "@/lib/site";
import StudioBookButton from "@/components/StudioBookButton";
import { CheckIcon } from "@/components/Icons";
import type { BookingPlan } from "@/lib/locations";

function Feature({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className="flex items-start gap-2.5">
      <CheckIcon className={`w-4 h-4 mt-1 shrink-0 ${dark ? "text-bronze-light" : "text-bronze"}`} />
      <span>{children}</span>
    </li>
  );
}

type Plan = {
  key: string;
  /** Small uppercase name above the price. */
  name: string;
  badge: string;
  /** The price itself, plus the "/ month" that only Glow Club carries. */
  price: string;
  priceSuffix?: string;
  /** The one line that shows on phones before anything is expanded. */
  subline: string;
  /** Glow Club's saving line. Desktop only: phones keep the row to one line. */
  extraLine?: string;
  features: React.ReactNode[];
  dark?: boolean;
  /** Casual and 10 pack ask which studio first; Glow Club has one sign-up link. */
  booking: { kind: "studio"; plan: BookingPlan; label: string } | { kind: "link"; label: string };
};

/**
 * The three ways to tan, used on the home, pricing and book-now pages. Prices,
 * expiry and membership terms come from lib/pricing.ts only.
 *
 * Phones get compact rows: name, price, one line, book, and the feature list
 * behind a tap. Three plans then land inside about one screen instead of the
 * 1,956px of stacked cards (or a sideways swipe) they used to need. Desktop
 * keeps the three full cards, unchanged.
 */
export default function PricingPlans({
  source,
  glowClubAction = "learn",
}: {
  source: string;
  /** "learn" links to the Glow Club page; "join" goes straight to sign-up. */
  glowClubAction?: "learn" | "join";
}) {
  const plans: Plan[] = [
    {
      key: "casual",
      name: "Casual tan",
      badge: "Pay as you go",
      price: formatAud(CASUAL.price),
      subline: "Per session. No commitment.",
      features: [
        "1 automated spray tan session",
        "Pay when you book your time",
        "Private room, just you",
        "Choose your shade and depth",
      ],
      booking: { kind: "studio", plan: "casual", label: "Book a tan" },
    },
    {
      key: "tenPack",
      name: "10 pack",
      badge: `Save ${formatAud(TEN_PACK.saving)}`,
      price: formatAud(TEN_PACK.price),
      subline: `${formatAud(TEN_PACK.perTan)} per tan.`,
      features: [
        `${TEN_PACK.sessions} automated spray tan sessions`,
        `Valid for ${TEN_PACK.validity}`,
        "Name-specific booking",
        "Best for regular tanners",
      ],
      booking: { kind: "studio", plan: "tenPack", label: "Buy a 10 pack" },
    },
    {
      key: "glowClub",
      name: "Glow Club",
      badge: "Best value",
      price: formatAud(GLOW_CLUB.monthly),
      priceSuffix: " / month",
      subline: `${GLOW_CLUB.tansPerMonth} tans a month. Under ${formatAud(GLOW_CLUB_PER_TAN_UNDER)} a tan.`,
      extraLine: `${GLOW_CLUB.tansPerMonth} casual tans would cost ${formatAud(
        GLOW_CLUB.casualEquivalent,
      )}. You save ${formatAud(GLOW_CLUB.monthlySaving)} a month.`,
      features: [
        `${GLOW_CLUB.tansPerMonth} automated spray tans every month`,
        // Commas, not brackets: glowClubMinimum already carries its own "(3 x $89)".
        `${GLOW_CLUB.minimumMonths}-month minimum, ${PRICE_TEXT.glowClubMinimum}, then month to month`,
        GLOW_KEY_TITLE,
        "Birthday tan on us",
        "Founding member perks",
      ],
      dark: true,
      booking: { kind: "link", label: glowClubAction === "join" ? "Join Glow Club" : "See Glow Club" },
    },
  ];

  /** Glow Club's button: an outside sign-up link, or the Glow Club page. */
  const glowClubButton = (className: string) =>
    glowClubAction === "join" ? (
      <a
        href={GLOW_CLUB_SIGNUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("glow_club_join_click", { source, plan: "membership" })}
        className={className}
      >
        Join Glow Club
      </a>
    ) : (
      <Link href="/glow-club" onClick={() => trackEvent("glow_club_click", { source })} className={className}>
        See Glow Club
      </Link>
    );

  return (
    <>
      {/* PHONES: compact rows, features behind a tap. */}
      <div className="md:hidden flex flex-col gap-3">
        {plans.map((p) => (
          <div
            key={p.key}
            className={`rounded-3xl p-5 ${
              p.dark ? "bg-espresso text-white" : "bg-white border border-line"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <p className={p.dark ? "eyebrow-light" : "eyebrow"}>{p.name}</p>
              <span
                className={`text-[11px] font-semibold uppercase tracking-wider rounded-full px-2.5 py-1 ${
                  p.dark ? "text-white bg-bronze" : "text-muted bg-cream border border-line"
                }`}
              >
                {p.badge}
              </span>
            </div>
            <div className="flex items-baseline gap-2.5 mt-2">
              {/* shrink-0 and nowrap keep "$89 / month" on one line; the subline wraps instead. */}
              <p className="font-display font-medium text-[40px] leading-none shrink-0 whitespace-nowrap">
                {p.price}
                {p.priceSuffix && (
                  <span className={`font-sans text-sm font-normal ${p.dark ? "text-on-dark-muted" : "text-muted"}`}>
                    {p.priceSuffix}
                  </span>
                )}
              </p>
              <p className={`text-[13px] leading-snug ${p.dark ? "text-on-dark" : "text-body"}`}>{p.subline}</p>
            </div>
            <div className="mt-4">
              {p.booking.kind === "studio" ? (
                <StudioBookButton
                  plan={p.booking.plan}
                  source={source}
                  label={p.booking.label}
                  tone={p.dark ? "dark" : "light"}
                  buttonClassName={p.dark ? "btn btn-light" : "btn btn-outline"}
                />
              ) : (
                glowClubButton("btn btn-light w-full")
              )}
            </div>
            <details className="group mt-3">
              <summary
                className={`flex items-center justify-between gap-3 cursor-pointer list-none text-sm font-medium min-h-[36px] ${
                  p.dark ? "text-on-dark" : "text-body"
                }`}
              >
                What&apos;s included
                <span
                  aria-hidden="true"
                  className={`text-xl leading-none transition-transform group-open:rotate-45 ${
                    p.dark ? "text-bronze-light" : "text-bronze"
                  }`}
                >
                  +
                </span>
              </summary>
              <ul className={`space-y-2.5 text-[15px] pt-1 pb-1 ${p.dark ? "text-on-dark" : "text-body"}`}>
                {p.features.map((f, i) => (
                  <Feature key={i} dark={p.dark}>
                    {f}
                  </Feature>
                ))}
                {p.extraLine && (
                  <li className={`pt-1 text-sm font-medium ${p.dark ? "text-bronze-light" : "text-bronze-text"}`}>
                    {p.extraLine}
                  </li>
                )}
              </ul>
            </details>
          </div>
        ))}
      </div>

      {/* DESKTOP: the three full cards, as before. */}
      <div className="hidden md:grid gap-6 md:grid-cols-3 items-stretch">
        {plans.map((p) => (
          <div
            key={p.key}
            className={`rounded-[28px] p-8 md:p-9 flex flex-col ${
              p.dark
                ? "relative bg-espresso text-white shadow-xl"
                : p.key === "tenPack"
                  ? "bg-white border-[1.5px] border-bronze/50"
                  : "bg-white border border-line"
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-5">
              <p className={p.dark ? "eyebrow-light" : "eyebrow"}>{p.name}</p>
              <span
                className={`text-[11px] font-semibold uppercase tracking-wider rounded-full px-3 py-1 ${
                  p.dark
                    ? "text-white bg-bronze"
                    : p.key === "tenPack"
                      ? "text-bronze-text bg-bronze/10"
                      : "text-muted bg-cream border border-line"
                }`}
              >
                {p.badge}
              </span>
            </div>
            <p className={`font-display font-medium text-6xl leading-none ${p.dark ? "" : "text-ink"}`}>
              {p.price}
              {p.priceSuffix && (
                <span className="font-sans text-base font-normal text-on-dark-muted">{p.priceSuffix}</span>
              )}
            </p>
            <p className={`text-sm mt-3 ${p.dark ? "text-on-dark" : "text-body"}`}>{p.subline}</p>
            {p.extraLine && <p className="text-bronze-light text-sm font-medium mt-1.5">{p.extraLine}</p>}
            <div className={`border-t my-6 ${p.dark ? "border-white/15" : "border-line"}`} />
            <ul className={`space-y-3 text-[15px] flex-1 mb-8 ${p.dark ? "text-on-dark" : "text-body"}`}>
              {p.features.map((f, i) => (
                <Feature key={i} dark={p.dark}>
                  {f}
                </Feature>
              ))}
            </ul>
            {p.booking.kind === "studio" ? (
              <StudioBookButton
                plan={p.booking.plan}
                source={source}
                label={p.booking.label}
                buttonClassName="btn btn-outline"
              />
            ) : (
              glowClubButton("btn btn-light w-full")
            )}
          </div>
        ))}
      </div>
    </>
  );
}
