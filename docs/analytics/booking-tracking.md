# Booking tracking: what GA4 can and cannot see

Written 17 Dec 2026, after "are Edensor bookings broken?" turned out to be a
measurement problem rather than a site problem.

## The short version

GA4 has never recorded a single booking, and still does not. Bookings complete
on **GymMaster** (`tannedco.gymmasteronline.com`), a separate domain that carries
no tag of ours. The website can only see the moment a visitor leaves for it.

The website side of the fix is done (below). The GymMaster side is not, and
cannot be done from this repo. Until step 3 is finished, treat `booking_handoff`
as the best available proxy for a booking, never as a booking.

## 1. What the website now sends

| Event | Fires when | Always carries |
|---|---|---|
| `booking_handoff` | The visitor actually leaves for GymMaster to book or buy. **This is the one to watch.** | `source`, `plan`, `destination` (path and query only, GA4 cuts a parameter off at 100 characters), and `location_slug` for anything studio specific |
| `book_now_click` | Any Book CTA is clicked, including ones that only move around our own site | `source`, `handoff: true \| false` |
| `glow_club_join_click` | A Glow Club join button is clicked | `source`, `plan: "membership"`, `handoff: true` |

**Why two events.** `book_now_click` was firing both on real departures to
GymMaster *and* on the navbar and sticky bar, which are plain links to our own
`/book-now`. The count mixed intent with departures, and the navbar ones carried
no `location_slug`, so per studio booking intent could not be read at all. The
`handoff` param now separates them, and `booking_handoff` counts departures only.

**Plan names.** The code calls the 10 pack `tenPack` in some places and `10_pack`
in others. Everything now goes through `planLabel()` in `lib/analytics.ts`, so
GA4 sees one spelling: `casual`, `10_pack`, `membership`.

Relevant files: `lib/analytics.ts` (helpers), `app/layout.tsx` (gtag config),
`components/{ExternalBookButton,StudioBookButton,BookingPicker,MobileCTA,Navbar,PricingPlans}.tsx`,
`app/glow-club/page.tsx`.

`ExternalBookButton` decides `handoff` from the href itself via `isBookingUrl()`,
so a new booking button cannot quietly go uncounted.

## 2. GA4 admin, still to do

Nobody can do these from the repo. In GA4, property `G-TY1H7HH0NF`:

1. **Admin > Data streams > the web stream > Configure tag settings > Configure
   your domains.** Add both `tannedco.com.au` and `tannedco.gymmasteronline.com`.
   The gtag config in `app/layout.tsx` already declares the same `linker.domains`,
   but GA4 treats the admin list as authoritative, so both need to agree.
2. **Admin > Events > Mark as key event:** `booking_handoff`.
3. **Admin > Custom definitions > Create custom dimensions** (event scoped) for
   `location_slug`, `plan`, `source` and `handoff`. Without these the params are
   collected but cannot be used as a breakdown in reports, which is why
   per studio reporting looked empty.

Dimensions only apply from creation onward. They do not backfill.

## 3. GymMaster, the actual blocker

The portal currently loads no Google tag at all: no `gtag`, no `dataLayer`, no
measurement id, no hits. Verified 17 Dec 2026 on the Edensor Park booking URL.

To close the loop, the same GA4 measurement id has to load inside the member
portal. **Check with GymMaster support whether the member portal allows custom
tracking code or a Google Analytics / Tag Manager id**, and if so, set it to
`G-TY1H7HH0NF`. This has not been confirmed as possible, so do not plan around
it until GymMaster answers.

Once it is tagged, and only then:

- The `_gl` parameter the linker adds to outbound links stitches the two domains
  into one session, so the original source survives the hop.
- A `purchase` event on GymMaster's confirmation step would give real booking
  counts and revenue.

Until then, note the side effect: because GymMaster is untagged and not yet in
the domains list, **every visitor who goes to book and comes back starts a second
session credited to `tannedco.gymmasteronline.com` as the referrer**. That both
inflates session counts and overwrites the real acquisition source. Step 2.1
fixes the referrer part on our side.

## 4. Reading the numbers, caveats

- **GymMaster is the source of truth for bookings.** The Tradius lead sheet
  already marks Purchased and first visit Value. Use GA4 for traffic and intent,
  GymMaster for what was actually booked and paid.
- **Do not compare against Black Friday week.** The Glow Trio ran 25 to 30 Nov
  and sold prepaid 3 tan packs. Those are now being redeemed, and a redemption is
  not a new booking.
- **Promo traffic is not attributable.** The buy link was `bit.ly/bronze-friday`.
  bit.ly strips the original referrer, so most of that traffic landed as
  direct / none. Any channel comparison across that week is distorted.
- **Do not add UTM parameters to the outbound GymMaster links.** Once GymMaster
  is tagged, a `utm_source` on those links would start a new campaign session and
  overwrite the visitor's real acquisition source. The linker's `_gl` is the
  correct mechanism and is already in place.

## 5. Checking it still works

Analytics only load on production builds that are not Vercel previews, so a
`next dev` run sends nothing. To test locally:

```
npm run build && npm run start -- --port 3002
```

Then in the browser console, stub the tag before clicking so test hits do not
reach the real property:

```js
window.__captured = [];
window.gtag = function () { window.__captured.push(Array.from(arguments)); };
// click a Book button, then:
window.__captured.map((c) => JSON.stringify(c));
```

A studio Book button should produce `book_now_click` with `handoff: true`
followed by `booking_handoff`, both carrying the right `location_slug`. A navbar
Book now should produce `book_now_click` with `handoff: false` and no
`booking_handoff`.
