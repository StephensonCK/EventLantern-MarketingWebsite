# Groundswell Startups case study

**Size:** small change. **Status:** approved and built.

## Why

Win over site visitors with the first real proof from an organizer.

## Approaches

1. **Page plus homepage quote (chosen).** Visitors see proof on the homepage and can read the whole story. Most work.
2. **Homepage quote only.** Quickest, but loses the before-and-after and the RSVP number.
3. **Page only, linked from the meetup and workshop page.** Reaches a closer audience, but few visitors would see it.

## What gets built

- **Data:** a `caseStudies` list in `src/data/proof.ts`. It stays empty, so nothing appears on the site, until Groundswell approves. No placeholder names or photos.
- **Page:** `/case-studies/groundswell-startups`, built from that list. Sections in the order below, ending with the existing "Start free" band.
- **Homepage:** one large quote with a "Read their story" link, where testimonials appear now (after Pricing). The three-column testimonial grid is left unused.
- **Discovery:** the page is in the sitemap with real dates (`src/lib/page-dates.mjs` needs `case-studies` added) and listed in `public/llms.txt` when it goes live.

## Draft copy

**Title:** How Groundswell Startups ran Pitch the Future
**Lede:** Over 100 RSVPs, with volunteers checking attendees in.

**Before.** Groundswell Startups managed events with spreadsheets for check-in and Google Forms.
> "We were hoping to have a better way to track attendance and an easy link to attach to our website to promote our events."

**What they used.** Details, Registration, Attendees, Website, Check-in, Emails and Sponsors.

**What we worked out together.** Early on, website customization was limited. Over email, the team and Courtney worked through what they needed, including an RSVP page closer to Groundswell's branding and a problem with the RSVP confirmation email.

**Result.** Over 100 people RSVP'd, and volunteers used Check-in to get attendees in quickly.

**What they'd do differently.** Many people arrived without an RSVP, and the team didn't know they could check them in manually. Doing so would have made their attendance numbers more accurate.

**Homepage and closing quote** (edited for grammar):
> "I will recommend it to other startup incubators organizing community events who want to personalize and get specialized support from the founder of this platform."

Original: "Yes, I will recommend it to other startup incubators organizing events to the community who want to have the ability to personalize and get specialized support from the founder of this event platform."

## Received

- Groundswell approves their name, logo and quotes, including light edits.
- Quoted: Marifer Sagastume, Managing Director.
- Event date: November 13, 2026.
- Dashboard: 106 registrations, 32 checked in.

## Still open

- Logo file, only if it is wanted alongside the photo.
- Whether the RSVP branding change and confirmation email fix both shipped.

## Not included

- No time-saved figure; none was given.
- No check-in count. The recorded 32 leaves out walk-ins, so it would understate attendance.
- No navigation or footer link while there is only one story.
- The setup FAQ changes already in the working tree are left alone.
