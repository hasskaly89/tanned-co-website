import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/locations";
import { CONTACT, GIFT_CARDS, SUPPORT_HOURS_LINE } from "@/lib/site";
import { CASUAL, TEN_PACK, formatAud } from "@/lib/pricing";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Gift Cards",
  description: "Give someone a spray tan. Buy a Tanned Co. gift card online, valid for 3 years and redeemable when booking at any of our 5 Sydney studios.",
  alternates: { canonical: `${SITE_URL}/gift-cards` },
};

// Purchase link, steps, delivery and terms live in GIFT_CARDS in lib/site.ts.
// The $39 and $360 vouchers are the casual tan and the 10 pack, so they are read from
// lib/pricing.ts and cannot drift from the real prices. These three match the dropdown
// in the GymMaster voucher page, which also takes any custom amount.
const amounts = [
  { price: formatAud(CASUAL.price), label: "One casual tan" },
  { price: formatAud(GIFT_CARDS.roundAmount), label: "Towards any tan" },
  { price: formatAud(TEN_PACK.price), label: `${TEN_PACK.sessions} tans, saving ${formatAud(TEN_PACK.saving)}` },
];

export default function GiftCardsPage() {
  return (
    <div className="min-h-screen bg-cream text-ink font-sans">
      <JsonLd data={breadcrumbSchema([{ name: "Gift cards", path: "/gift-cards" }])} />
      <Navbar activePath="/gift-cards" />
      <main id="main" tabIndex={-1} className="outline-none">

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-14 md:pt-40 md:pb-28 grid md:grid-cols-[1.15fr_1fr] gap-10 md:gap-16 items-center">
        <div>
          <p className="eyebrow mb-4">Gift cards</p>
          <h1 className="display-xl">Gift a tan.</h1>
          <p className="text-body text-base md:text-lg leading-relaxed mt-6">
            Buy online in a couple of minutes. We can email the voucher straight to them,
            so it works as a last minute present.
          </p>

          {/* The amounts are the point of the page, so they sit above the button. */}
          <ul className="grid grid-cols-3 gap-2.5 md:gap-3 mt-7">
            {amounts.map((a) => (
              <li key={a.price} className="bg-white rounded-2xl border border-line px-3 py-4 text-center">
                <p className="font-display font-medium text-2xl md:text-3xl leading-none">{a.price}</p>
                <p className="text-muted text-xs md:text-sm leading-snug mt-1.5">{a.label}</p>
              </li>
            ))}
          </ul>
          <p className="text-muted text-sm mt-2.5">Or any amount you choose.</p>

          <a href={GIFT_CARDS.shopUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-7 max-sm:w-full">
            Buy a gift card
          </a>
          <p className="text-sm text-muted mt-3">Opens our booking portal in a new tab.</p>

          <div className="mt-9 bg-white rounded-3xl border border-line p-6 md:p-7">
            <h2 className="text-lg font-semibold mb-2">How it works</h2>
            <p className="text-body leading-relaxed">{GIFT_CARDS.steps}</p>
            <p className="text-body leading-relaxed mt-3">{GIFT_CARDS.delivery}</p>
            <p className="text-body leading-relaxed mt-3">{GIFT_CARDS.terms}</p>
          </div>

          <p className="text-body leading-relaxed mt-8">
            Questions? Call <a href={CONTACT.phoneHref} className="text-link">{CONTACT.phone}</a> ({SUPPORT_HOURS_LINE.split(".")[0]}) or email{" "}
            <a href={`mailto:${CONTACT.email}?subject=Gift%20card`} className="text-link">{CONTACT.email}</a>.
          </p>
        </div>
        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden max-md:hidden">
          <Image
            src="/locations-hero.jpg"
            alt="Inside a Tanned Co. studio: the lit Tanned Co. sign and waiting area"
            fill
            priority
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      </main>

      <Footer />
    </div>
  );
}
