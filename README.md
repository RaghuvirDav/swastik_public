# Swastik Arena Website

Official static website for **Swastik Arena** — PS5 gaming café at 209, 2nd Floor, Emerald, near Choice Circle, opp. Aditya Building, C.G. Road, Navrangpura, Ahmedabad, Gujarat 380009.

Built with **Astro** + **Tailwind CSS v4**. Zero backend, zero database, self-hosted fonts (`Unbounded` and `Space Grotesk`), fast mobile-first loading, and all business content stored in easy-to-edit JSON files.

---

## 1. Before You Launch

Open [`PLACEHOLDERS.md`](./PLACEHOLDERS.md) for the complete checklist of `[[PLACEHOLDER]]` values that still need to be filled in (phone, WhatsApp, hours, prices, games, FAQs, real photos, logos, analytics IDs).

---

## 2. How to Edit Business Content (No Coding Needed)

All editable text, prices, games, hours, and links live in `src/data/`:

| What you want to change | File to edit |
|---|---|
| Phone number, WhatsApp number, opening hours, Instagram URL, Google Maps / Reviews URL, GA4 & Google Ads IDs, legal name | `src/data/business.json` |
| Hourly prices, weekend rates, extra controller price, happy-hour offer | `src/data/pricing.json` |
| List of PS5 games, genres, player counts, tags (`Online`, `Local multiplayer`, `New`) | `src/data/games.json` |
| Frequently asked questions & answers | `src/data/faq.json` |
| Birthday / group / tournament packages (or hide the section with `"enabled": false`) | `src/data/packages.json` |
| House rules shown on `/pricing` | `src/data/rules.json` |
| Gallery photo captions & filenames | `src/data/gallery.json` |
| Real Google reviews (copied verbatim with approval; keep `"enabled": false` until added) | `src/data/reviews.json` |

### Quick tips when editing JSON files
- Keep double quotes `"` around every piece of text and commas `,` between items (never put a comma after the very last item in a list).
- For WhatsApp routing, set `phone.whatsappDigits` in `src/data/business.json` to digits only with country code — e.g. `"917487989888"` (no `+`, no spaces).
- For calling links, set `phone.e164` to e.g. `"+917487989888"`.
- For `openingHoursSpecification` SEO schema, fill `opens` and `closes` in 24-hour format (e.g. `"11:00"`, `"23:00"`).
- To hide the **Packages & events** section on Home, change `"enabled": true` to `"enabled": false` in `src/data/packages.json`.
- To enable **Happy Hour** on `/pricing`, change `"showHappyHour": false` to `"showHappyHour": true` in `src/data/pricing.json`.

---

## 3. How to Replace Logos & Photos

Currently, `public/images/` contains **branded dark/neon placeholder graphics** (no stock photos of other venues and no copyrighted artwork).

1. **Logos & OG image** — replace these files in `public/images/` with your final files using the exact same filenames:
   - `logo-mark.png` (1200×1200, transparent icon only) + smaller WebP copies `logo-mark-96.webp` (96×96, header icon) and `logo-mark-208.webp` (208×208, 404 icon)
   - `logo-square-stacked.png` (1200×1200, used in structured data)
   - `logo-wide-neon.png` (wide neon sign, transparent background) + smaller WebP copy `logo-wide-600.webp` (600×150, footer)
   - `og-image.png` (1200×630 for WhatsApp/Instagram/social link previews)
2. **Real café photos** — save optimised **WebP** images (ideally 1200×800, under ~200 KB each) into `public/images/` using the existing filenames, or add new filenames and update `src/data/gallery.json` and `hero.image` in `src/data/business.json`:
   - `swastik-arena-ps5-gaming-room.webp` (used as the Home hero background + gallery item 1)
   - `swastik-arena-4k-tv-station.webp`
   - `swastik-arena-bean-bag-seating.webp`
   - `swastik-arena-squad-zone.webp`
   - `swastik-arena-neon-lounge-vibe.webp`
   - `swastik-arena-emerald-cg-road.webp`
3. **Favicons** — once you supply your final `logo-mark.png`, regenerate these files in `public/`:
   - `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180×180), `icon-192.png`, `icon-512.png`.

> **Important:** Do not upload PlayStation logos or copyrighted game cover art unless licensed.

---

## 4. Running Locally & Building

Install Node.js 20+ (if not already installed), then from this folder run:

```bash
npm install        # first time only
npm run dev        # local preview at http://localhost:4321
npm run build      # builds the production site into dist/
npm run preview    # previews the built dist/ site locally
```

---

## 5. Deploying (Free Tier Options)

Ready-to-use config files are already included in this repo. Pick **one** host:

### Option A: Cloudflare Pages (recommended — fast in India + unlimited bandwidth)
1. Push this folder to a GitHub repository.
2. Log in to Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repo and set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**. Every future push to `main` redeploys automatically.
5. `public/_redirects` handles the `www.swastikarena.com` → `swastikarena.com` redirect (also add both domains under **Custom domains**).

### Option B: Vercel
1. Push this folder to GitHub.
2. Import the repo in Vercel → framework preset **Astro** is auto-detected.
3. Click **Deploy**. `vercel.json` is pre-configured with `www` → apex redirect and caching headers.

### Option C: Netlify
1. Push this folder to GitHub.
2. Import the repo in Netlify. `netlify.toml` auto-configures build, `dist`, caching, and `www` → apex redirect.

### Option D: Firebase Hosting
1. Install Firebase CLI (`npm install -g firebase-tools`), log in (`firebase login`), and select your project (`firebase use <PROJECT_ID>`).
2. Run:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```
3. `firebase.json` is pre-configured for `dist/`, clean URLs, and long-lived asset caching.

---

## 6. DNS Records for `swastikarena.com` (and `www` → apex)

Add these records at your domain registrar (GoDaddy, Namecheap, Hostinger, etc.) after adding `swastikarena.com` and `www.swastikarena.com` in your host dashboard. Replace the target values with the exact ones your chosen host displays:

### If using Cloudflare Pages (easiest when DNS is on Cloudflare)
| Type | Name | Target / Value | Proxy |
|---|---|---|---|
| `CNAME` | `@` (or `swastikarena.com`) | `<your-project>.pages.dev` | Proxied |
| `CNAME` | `www` | `<your-project>.pages.dev` | Proxied |

### If using Vercel
| Type | Name | Value |
|---|---|---|
| `A` | `@` | `76.76.21.21` (confirm in Vercel dashboard) |
| `CNAME` | `www` | `cname.vercel-dns.com` |

### If using Netlify
| Type | Name | Value |
|---|---|---|
| `A` | `@` | `75.2.60.5` (confirm in Netlify dashboard) |
| `CNAME` | `www` | `<your-site>.netlify.app` |

### If using Firebase Hosting
- Follow the exact `A` and `TXT` verification records shown inside **Firebase Console → Hosting → Add custom domain** for both `swastikarena.com` and `www.swastikarena.com` (set `www` to **Redirect to `swastikarena.com`** inside the Firebase wizard).

HTTPS certificates are issued automatically on all four platforms within a few minutes to an hour.

---

## 7. Analytics & Google Ads Setup

1. Create a **GA4** property and copy the Measurement ID (`G-XXXXXXXXXX`).
2. Paste it into `src/data/business.json` → `analytics.ga4Id`.
3. (Optional) Paste your **Google Ads** ID (`AW-XXXXXXXXX`) into `analytics.googleAdsId` and the 4 conversion labels into `analytics.conversionLabels` (`whatsapp`, `call`, `directions`, `enquiry`).
4. Tracked events fire automatically on click/submit with a `location` parameter (`header`, `hero`, `home_pricing`, `pricing_page_card`, `home_location`, `footer`, `floating_button`, `contact_form`, etc.):
   - `click_whatsapp`
   - `click_call`
   - `click_directions`
   - `submit_enquiry`
5. Analytics scripts load only after the page is interactive, and the site works cleanly if scripts are blocked.
