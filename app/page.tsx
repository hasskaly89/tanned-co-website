import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoogleReviews from "@/components/GoogleReviews";
import HomeSchema from "@/components/HomeSchema";
import PricingPlans from "@/components/PricingPlans";
import SectionHeading from "@/components/SectionHeading";
import OfferButton from "@/components/OfferButton";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import { LOCATIONS } from "@/lib/locations";
import { FIRST_TIMER_OFFER } from "@/lib/consent";
import { CASUAL, formatAud, PRICE_TEXT } from "@/lib/pricing";
import StudioStrip from "@/components/StudioStrip";
import BoothVideo from "@/components/BoothVideo";
import HeroBackdrop from "@/components/HeroBackdrop";
import { HERO_OFFER_LINK, RINSE_LINE, DEVELOP_LINE, CHECK_IN_TEXT } from "@/lib/site";
import SupportBlock from "@/components/SupportBlock";
import LatestGoogleReview from "@/components/LatestGoogleReview";

const IMGS = {
  about: "/images/tan-close-up-torso.jpg",
};

const whyPoints = [
  "Private room: lock the door, it's just you",
  "Heated, self-cleaning booths",
  "Choose your shade and depth in the room",
];

// Each photo is a side-by-side pair: before on the left, after on the right.
const results = [
  { src: "/before-after-venetian.jpg", alt: "Before (left) and after (right) a Rapid Venetian Medium spray tan", shade: "Rapid Venetian", depth: "Medium" },
  { src: "/before-after-tan.jpg", alt: "Before (left) and after (right) a Malibu Medium spray tan", shade: "Malibu", depth: "Medium" },
  { src: "/before-after-monterey-dark.jpg", alt: "Before (left) and after (right) a Monterey Dark spray tan", shade: "Monterey", depth: "Dark" },
];

const steps = [
  { num: "01", title: "Book", desc: "Choose your studio, date and time online or in the app." },
  { num: "02", title: "Check in", desc: CHECK_IN_TEXT },
  { num: "03", title: "Prep and spray", desc: "Pop on the hair net, sticky feet and barrier cream, pick your shade on the in-room menu, and step in. Voice prompts guide every position." },
  { num: "04", title: "Glow", desc: `${RINSE_LINE} ${DEVELOP_LINE}` },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-cream text-ink font-sans">
      <HomeSchema />
      <Navbar activePath="/" />
      <main id="main" tabIndex={-1} className="outline-none">

      {/* HERO: one headline, one line, one button. Text sits in the bottom third on a dark gradient. */}
      {/* Fills the screen: below the top strips (--top-h) and, on phones, above the sticky Book bar.
          The navbar overlays the top 68px (pt-[68px]). See .hero-fill in globals.css. */}
      <section className="hero-fill relative flex items-end min-h-[480px] md:min-h-[640px] md:max-h-[920px] bg-espresso pt-[68px]">
        <HeroBackdrop />
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-8 md:pb-16">
          <h1 className="display-xl text-white max-w-4xl md:[text-shadow:0_1px_3px_rgba(0,0,0,0.4),0_2px_24px_rgba(0,0,0,0.35)]">Private, automated spray tanning.</h1>
          {/* "about 4 minutes" in the booth: confirmed by Hass.
              Desktop subline is 24px so it counts as large text for WCAG AA (3:1) over the photo. */}
          <p className="text-white/90 md:text-white text-lg md:text-2xl leading-relaxed max-w-xl md:max-w-2xl mt-4 md:[text-shadow:0_1px_3px_rgba(0,0,0,0.5),0_1px_16px_rgba(0,0,0,0.4)]">
            Your own private room. Book, let yourself in, tan in about 4 minutes.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 md:mt-7 empty:hidden">
            {/* Goes to the studio picker, which books the chosen studio's casual tan */}
            {/* Desktop only: phones use the always-visible sticky Book bar */}
            <Link href="/book-now" className="btn btn-light max-md:hidden">Book a tan, {formatAud(CASUAL.price)}</Link>
            {/* inline-flex with a 44px minimum gives the thumb a full-size target
                without changing how the link looks. */}
            {HERO_OFFER_LINK && (
              <OfferButton
                source="home_hero"
                className="inline-flex items-center min-h-[44px] text-sm font-medium text-white/90 underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white transition-colors cursor-pointer"
              >
                First visit? {FIRST_TIMER_OFFER.headline}
              </OfferButton>
            )}
          </div>
        </div>
      </section>

      {/* STUDIOS, straight under the hero */}
      <StudioStrip />

      {/* BOOTH WALKTHROUGH: hidden while BOOTH_VIDEO_SECTION is false in lib/site.ts (renders nothing) */}
      <BoothVideo />

      {/* WHY TANNED CO */}
      <section className="py-9 md:py-28">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <p className="eyebrow mb-4">Sydney&apos;s first automated spray tan studio</p>
            <h2 className="display-lg mb-6">A calm, private tan in minutes.</h2>
            {/* Phones stop after the first sentence: the booth and the four positions
                are spelled out again in step 03 below and on /how-it-works. */}
            <p className="text-body text-base md:text-lg leading-relaxed mb-5 md:mb-8">
              Book a time, let yourself in and tan in your own heated VersaSpa Pro booth.{" "}
              <span className="max-md:hidden">
                The booth senses your height and voice prompts guide you through four positions for an even,
                natural-looking result.
              </span>
            </p>
            <ul className="space-y-3 md:space-y-3.5 mb-6 md:mb-9">
              {whyPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 font-medium">
                  <CheckIcon className="w-4 h-4 mt-1.5 text-bronze shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/how-it-works" className="btn btn-outline max-md:hidden">See how it works</Link>
              <Link href="/about" className="text-link">Our story</Link>
            </div>
          </div>
          {/* Photo hidden on phones to cut scrolling; it is also on the About page */}
          <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] max-md:hidden">
            <Image
              src={IMGS.about}
              alt="A golden, even Tanned Co. spray tan result"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* REAL RESULTS */}
      {/* The "results vary" half of the intro stays on every screen: it is the
          disclaimer for the before and after photos under it. */}
      <section className="py-9 md:py-28 bg-sand">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading
            eyebrow="Real results"
            title="One tan, before and after."
            intro="What a single Tanned Co. session looks like on real skin. Results vary with skin tone, prep and aftercare."
          />
          <div className="grid md:grid-cols-3 gap-5 md:gap-7 swipe-row" style={{ ["--swipe-w" as string]: "78%" }}>
            {results.map((r) => (
              <figure key={r.src}>
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
                  <Image src={r.src} alt={r.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
                  <span aria-hidden="true" className="absolute top-3 left-3 rounded-full bg-espresso/80 text-white text-[11px] font-semibold uppercase tracking-[0.14em] px-3 py-1.5">Before</span>
                  <span aria-hidden="true" className="absolute top-3 right-3 rounded-full bg-espresso/80 text-white text-[11px] font-semibold uppercase tracking-[0.14em] px-3 py-1.5">After</span>
                </div>
                <figcaption className="text-center mt-3 md:mt-4">
                  <span className="eyebrow block">Shade: {r.shade} <span className="ml-2">Depth: {r.depth}</span></span>
                  {/* Hidden on phones: it repeats the section title directly above. */}
                  <span className="max-md:hidden block text-xs text-muted mt-1.5">One session, before and after</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="text-center mt-5 md:mt-12">
            <p className="text-xs text-muted md:hidden">Swipe for more results</p>
            <Link href="/book-now" className="btn btn-dark max-md:hidden">{PRICE_TEXT.bookTan}</Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-9 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading eyebrow="The process" title="Four simple steps." />
          <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-14 items-start">
          <div>
          {/* Phones: the four steps as an accordion */}
          <ol className="md:hidden border-t border-line mobile-acc">
            {steps.map(({ num, title, desc }) => (
              <li key={num} className="border-b border-line">
                <details className="group">
                  <summary className="flex items-center gap-4 py-4 cursor-pointer list-none">
                    <span className="font-display text-2xl text-bronze w-9 shrink-0">{num}</span>
                    <span className="text-lg font-semibold flex-1">{title}</span>
                    <span aria-hidden="true" className="text-2xl leading-none text-bronze transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="text-body leading-relaxed pb-5 pl-[3.25rem]">{desc}</p>
                </details>
              </li>
            ))}
          </ol>
          <ol className="hidden md:grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {steps.map(({ num, title, desc }) => (
              <li key={num} className="border-t border-line pt-7">
                <p className="font-display font-normal text-5xl text-bronze leading-none mb-5">{num}</p>
                <h3 className="text-xl font-semibold mb-2.5">{title}</h3>
                <p className="text-body leading-relaxed">{desc}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-5 md:mt-12">
            <Link href="/how-it-works" className="btn btn-outline">Read the full guide</Link>
            <Link href="/faq" className="text-link">First time? Read the FAQ</Link>
          </div>
          </div>
          {/* Genuine review from the live Google feed; renders nothing if the feed is unavailable */}
          {/* Hidden on phones: the reviews carousel further down covers it */}
          <LatestGoogleReview className="max-md:hidden" repuFallbackKey={LOCATIONS[0].repuWidgetKey} />
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <SupportBlock />

      {/* PRICING */}
      <section className="py-9 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading
            eyebrow="Simple pricing"
            title="Pick how you pay."
            intro={
              <>
                Upfront prices. Every session includes your own private room and your choice of shade.{" "}
                {/* Phones drop the aside and keep the terms link, which has to stay. */}
                <span className="max-md:hidden">Spray tanning is for everyone. </span>
                Read the <Link href="/terms" className="text-link">purchase terms</Link>.
              </>
            }
          />
          <PricingPlans source="home_pricing" />
          <p className="text-center mt-5 md:mt-8">
            <OfferButton source="home_pricing" className="text-link cursor-pointer">
              First visit? Get {FIRST_TIMER_OFFER.headline}
            </OfferButton>
          </p>
        </div>
      </section>

      {/* GIFT CARDS
          Gift cards were linked from the footer only until 21 Dec 2026, so people rang
          the studios rather than find them. This band catches anyone who has just read
          the prices, which is when gifting one occurs to you. */}
      <section className="pb-9 md:pb-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-espresso text-white rounded-3xl p-6 md:p-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
            <div className="md:flex-1">
              <p className="eyebrow-light mb-2">Gift cards</p>
              <h2 className="display-md">Give someone a tan.</h2>
              <p className="text-on-dark text-base md:text-lg leading-relaxed mt-2.5">
                From {formatAud(CASUAL.price)}, valid 3 years, emailed straight to them.
              </p>
            </div>
            <Link href="/gift-cards" className="btn btn-light shrink-0 max-sm:w-full text-center">
              Buy a gift card
            </Link>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <GoogleReviews className="bg-sand" />

      {/* STUDIOS + CLOSING CTA */}
      <section className="bg-espresso text-white py-9 md:py-28">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 md:gap-24 items-center">
          <div>
            <p className="eyebrow-light mb-3 md:mb-4">Five studios. Open 7 days.</p>
            <h2 className="display-xl">Ready when you are.</h2>
            <p className="text-on-dark text-base md:text-lg leading-relaxed mt-3 md:mt-6 max-w-md">
              Book in under a minute. First visit? Get {FIRST_TIMER_OFFER.headline}.
            </p>
            <div className="flex flex-wrap gap-3 mt-6 md:mt-9">
              {/* Phones already have the sticky Book bar */}
              <Link href="/book-now" className="btn btn-light max-md:hidden">{PRICE_TEXT.bookTan}</Link>
              <OfferButton source="home_closing" className="btn btn-outline-light">
                Get my 10% code
              </OfferButton>
            </div>
            {/* The mobile way in to franchising, now the top strip is desktop only. */}
            <p className="text-on-dark-muted text-sm mt-6 md:mt-10">
              Want to own a Tanned Co. studio?{" "}
              <Link href="/franchise" className="underline hover:text-white transition-colors">Franchise opportunities are open</Link>.
            </p>
          </div>
          {/* Hidden on phones: the same 5 studios are in the row under the hero and in the footer */}
          <ul className="border-t border-white/15 max-md:hidden">
            {LOCATIONS.map((loc) => (
              <li key={loc.slug}>
                <Link
                  href={`/locations/${loc.slug}`}
                  className="group flex items-center justify-between gap-4 py-5 border-b border-white/15"
                >
                  <span>
                    <span className="block font-display font-medium text-[1.7rem] leading-tight group-hover:text-bronze-light transition-colors">
                      {loc.shortName}
                    </span>
                    <span className="block text-on-dark-muted text-sm mt-1">{loc.address}</span>
                  </span>
                  <ArrowIcon className="w-5 h-5 text-bronze-light shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      </main>

      <Footer />
    </div>
  );
}
