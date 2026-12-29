# Swastik Arena — Owner Placeholder Checklist

Every unknown value in the website is marked with `[[...]]` so nothing is invented. Complete each item below before launching `swastikarena.com`.

## 1. Business details (`src/data/business.json`)
- [x] `phone.display` — `+91 74879 89888`
- [x] `phone.e164` — `+917487989888`
- [x] `phone.whatsappDigits` — `917487989888`
- [x] `hours.summary` — `Mon–Sun 11:00 AM – 1:00 AM`
- [x] `hours.schedule[].hours`, `opens`, `closes` — all 7 days set to `11:00` – `01:00` (`11:00 AM – 1:00 AM`)
- [x] `socials.instagram` — full Instagram profile URL
- [x] `socials.instagramHandle` — e.g. `@swastikarena`
- [x] `socials.googleMaps` — `https://share.google/nfrhAxjOrLu43yxF3`
- [x] `socials.googleReviews` — `https://share.google/nfrhAxjOrLu43yxF3`
- [ ] `socials.googleWriteReview` — replace `https://share.google/nfrhAxjOrLu43yxF3` with direct `https://g.page/r/.../review` link from Google Business Profile ("Ask for reviews")
- [ ] `geo.latitude` & `geo.longitude` — exact pin coordinates for 209 Emerald, CG Road
- [ ] `priceRange` — e.g. `₹₹`
- [ ] `legalName` — legal business/proprietor name for Privacy Policy

## 2. Analytics & ads (`src/data/business.json`)
- [ ] `analytics.ga4Id` — GA4 Measurement ID (`G-XXXXXXXXXX`)
- [ ] `analytics.googleAdsId` — Google Ads ID (`AW-XXXXXXXXX`)
- [ ] `analytics.conversionLabels.whatsapp` — Google Ads label for `click_whatsapp`
- [ ] `analytics.conversionLabels.call` — Google Ads label for `click_call`
- [ ] `analytics.conversionLabels.directions` — Google Ads label for `click_directions`
- [ ] `analytics.conversionLabels.enquiry` — Google Ads label for `submit_enquiry`

## 3. Pricing (`src/data/pricing.json`)
- [x] `note` — Single player ₹150/hr · Multiplayer ₹120/player/hr · GTA VI ₹220/hr
- [x] `featured[].price` — Single Player ₹150/hr, Multiplayer ₹120/player/hr, GTA VI ₹220/hr
- [x] `rates[]` — confirmed rates updated (`showWeekendRates: false`)
- [ ] `showHappyHour` — set `true` and fill `happyHour` fields if offering happy hours

## 4. Games (`src/data/games.json`)
- [x] Updated with real games: `GTA VI`, `Football`, `Cricket`, `WWE`, `Spider-Man`, and `Game Pass (Download on the go)`
- [ ] Optional: add exact edition names (e.g. game years/versions) or player counts later
- [x] No copyrighted cover art or PlayStation logos used

## 5. FAQ (`src/data/faq.json`)
- [x] "Do I need to book in advance?" — walk-ins depend on which of 3 PS5 stations are free; online booking recommended
- [x] "Can we come as a group or book for a birthday?" — 3 PS5 stations; custom quote via online booking form
- [ ] "Can I play online or use my own PSN account?" — `[[OWNER TO ANSWER]]`
- [x] "Is there parking nearby?" — free two-wheeler parking in front of building; four-wheelers park ahead on the street
- [ ] "Do you sell snacks and drinks?" — `[[OWNER TO ANSWER]]`
- [x] "What are your opening hours?" — `All days (Mon–Sun) 11:00 AM to 1:00 AM`

## 6. House rules & privacy (`src/data/rules.json`, `src/pages/privacy.astro`)
- [ ] Confirm or edit each house rule in `src/data/rules.json`
- [x] Update `[[LAST UPDATED DATE]]` in `src/pages/privacy.astro`

## 7. Brand assets & photos (`public/images/`, `public/`)
- [x] Replace `logo-mark.png` (1200×1200) — updated from real neon reticle (+ WebP header/404 sizes)
- [x] Replace `logo-square-stacked.png` (1200×1200) — updated from real stacked neon logo
- [x] Replace `logo-wide-neon.png` (1600×533) — updated from real wide neon sign (+ WebP footer size)
- [x] Replace `og-image.png` (1200×630) — updated from real OG banner
- [x] Regenerate favicons (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) from final `logo-mark.png`
- [x] Replace placeholder images with real Swastik Arena café photos (plus lounge walkthrough video on `/gallery`)
- [ ] Optional: add 2 more landscape/wide café photos & real verbatim Google reviews to `src/data/reviews.json` (`"enabled": true`)

## 8. Post-launch verification
- [ ] Deploy preview & connect `swastikarena.com` + `www` redirect
- [ ] Test WhatsApp, call, and directions buttons on a real phone (Android + iOS)
- [ ] Verify exact pin on embedded Google Map for 209 Emerald, CG Road
- [ ] Validate `LocalBusiness` & `FAQPage` JSON-LD in Google Rich Results Test
- [ ] Verify GA4 DebugView / Google Tag Assistant events fire
