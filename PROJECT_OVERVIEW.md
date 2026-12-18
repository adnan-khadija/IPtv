# TV Suisse (`https://www.tvsuisse.ch`) — Complete Project Documentation

> Bilingual (**German** default `/` & **French** `/fr/`) static IPTV subscription website built with **Next.js 16 (App Router, `output: "export"`)**, **React 19**, **TypeScript**, and **Tailwind CSS**, deployed via static hosting or Docker + Nginx.

---

## 1. Tech Stack & Dependencies

From [`package.json`](package.json):

| Package | Version | Role |
| :--- | :--- | :--- |
| `next` | `16.3.1` | Framework (App Router, static export `output: "export"`) |
| `react` / `react-dom` | `19.2.8` | UI rendering |
| `typescript` | `5.9.3` | Static type checking |
| `tailwindcss` | `3.4.19` | Utility-first styling (`darkMode: ["class"]`) |
| `framer-motion` | `^13.1.0` | Scroll & UI animations |
| `lucide-react` | `^1.31.0` | Icons |
| `next-themes` | `^0.4.6` | Theme provider (dark mode forced via `defaultTheme="dark"`) |
| `@paypal/react-paypal-js` | `^10.4.0` | PayPal JS SDK dependency |
| `clsx` / `tailwind-merge` / `class-variance-authority` | — | Styling utilities |

### Available Scripts

```bash
npm run dev     # Start Next.js development server
npm run build   # Run `next build --webpack` and export static site into out/
npm run start   # Start Next.js server (for non-static usage)
npm run lint    # Run ESLint
```

---

## 2. Next.js Configuration & Static Export

From [`next.config.ts`](next.config.ts):

- `output: "export"` — Generates a purely static site in `out/` (no Node.js server required in production).
- `trailingSlash: true` — Emits `<route>/index.html` for every route so Nginx, Apache, and cPanel resolve URLs without extra rewrite rules.
- `images: { unoptimized: true }` — Compatible with static HTML export.
- `experimental: { cpus: 1 }` — Keeps static build worker usage stable on Windows.
- **Note:** Server-side `redirects()` and API routes are not supported in `output: "export"`.

---

## 3. Project Structure

```text
TVsuisse/
├── Dockerfile                          # 2-stage Node 20 build -> Nginx Alpine serving out/
├── next.config.ts                      # Static export + trailingSlash config
├── package.json                        # Project metadata ("tvsuisse") & npm scripts
├── tailwind.config.js                  # Tailwind CSS font & class dark-mode setup
├── public/
│   ├── films/                          # VOD movie/series poster images (9 items)
│   ├── flags/                          # Country SVG flags
│   ├── playlist/                       # On-demand JSON channel lists per country (40 files)
│   ├── whatsapp-screenshots/           # Customer review screenshots (image.png, image2.png, image3.png)
│   ├── hero-poster.jpg                 # Instant LCP hero background image
│   ├── hero.mp4                        # Lazy-loaded hero background video
│   ├── og-image.png                    # OpenGraph / Twitter social preview (1200x630)
│   └── favicon.* / apple-touch-icon.png
└── src/
    ├── app/
    │   ├── globals.css                 # Theme CSS variables, fonts (Inter, Oswald), utility classes
    │   ├── robots.ts                   # Generates out/robots.txt
    │   ├── sitemap.ts                  # Generates out/sitemap.xml (20 URLs with hreflang)
    │   ├── (de)/                       # German root layout group (<html lang="de">)
    │   │   ├── layout.tsx              # German default metadata + RootHtmlShell
    │   │   ├── page.tsx                # /
    │   │   ├── channels/page.tsx       # /channels/
    │   │   ├── contact/page.tsx        # /contact/
    │   │   ├── blog/                   # /blog/ + 3 German SEO articles
    │   │   ├── terms/page.tsx          # /terms/
    │   │   ├── privacy/page.tsx        # /privacy/
    │   │   └── refund/page.tsx         # /refund/
    │   └── (fr)/                       # French root layout group (<html lang="fr">)
    │       ├── layout.tsx              # French default metadata + RootHtmlShell
    │       └── fr/
    │           ├── page.tsx            # /fr/
    │           ├── channels/page.tsx   # /fr/channels/
    │           ├── contact/page.tsx    # /fr/contact/
    │           ├── blog/               # /fr/blog/ + 3 French SEO articles
    │           ├── terms/page.tsx      # /fr/terms/
    │           ├── privacy/page.tsx    # /fr/privacy/
    │           └── refund/page.tsx     # /fr/refund/
    ├── components/
    │   ├── layout/
    │   │   ├── RootHtmlShell.tsx       # Shared <html>, <head> (GA + JSON-LD), Navbar, Footer, WhatsApp FAB
    │   │   ├── Navbar.tsx              # Promo banner, responsive nav, smart DE|FR language switcher
    │   │   ├── Footer.tsx              # Bilingual footer links, branding, WhatsApp/Instagram links
    │   │   └── WhatsAppButton.tsx      # Floating WhatsApp action button (DE/FR localized)
    │   ├── providers/
    │   │   └── ThemeProvider.tsx       # next-themes wrapper
    │   └── sections/
    │       ├── Hero.tsx                # Hero banner + lazy-injected hero.mp4 + 12-month CTA
    │       ├── ChannelsAndVOD.tsx      # Dual marquee sliders (Live TV/Platforms + VOD posters)
    │       ├── ChannelsBrowser.tsx     # Interactive country grid & live channel search (/playlist/*.json)
    │       ├── Features.tsx            # 4 service feature cards
    │       ├── Pricing.tsx             # 4 subscription tiers (1, 3, 6, 12 months) + WhatsApp order links
    │       ├── Devices.tsx             # Supported devices overview
    │       ├── WhatsAppReviews.tsx     # Screenshot carousel + fullscreen lightbox
    │       ├── FAQ.tsx                 # Interactive accordion FAQ
    │       └── ContactContent.tsx      # Bilingual WhatsApp + Instagram contact cards
    └── lib/
        ├── seo.ts                      # BASE_URL ("https://www.tvsuisse.ch"), buildAlternates(), icons/robots
        ├── whatsapp.ts                 # WHATSAPP_NUMBER ("212699105831") + waLink() helper
        ├── utils.ts                    # Classname utilities
        ├── content/
        │   ├── de.ts                   # German site copy, pricing, FAQ
        │   ├── fr.ts                   # French site copy, pricing, FAQ
        │   └── en.ts                   # English copy archive
        └── data/
            ├── channel-countries.ts    # 40 countries/groups totaling 41,116 channels
            ├── plans.ts / devices.ts / features.ts / faq.ts / testimonials.ts
```

---

## 4. Complete Route & SEO Map (20 Pages)

Every page has a unique localized `<title>`, unique `<meta name="description">`, unique `<h1>`, self-referencing `canonical` (`https://www.tvsuisse.ch/...`), `hreflang` (`fr`, `de`, `x-default`), and language-specific `<html lang="de">` or `<html lang="fr">`:

| German Route (`<html lang="de">`) | French Route (`<html lang="fr">`) | Primary Intent |
| :--- | :--- | :--- |
| `/` | `/fr/` | Subscription landing page (transactional) |
| `/channels/` | `/fr/channels/` | Interactive 41,116-channel directory across 40 countries |
| `/contact/` | `/fr/contact/` | 24/7 WhatsApp & Instagram customer support |
| `/blog/` | `/fr/blog/` | Editorial blog index |
| `/blog/bestes-iptv-schweiz-2026/` | `/fr/blog/meilleur-iptv-suisse-2026/` | 2026 IPTV comparison & pricing table |
| `/blog/iptv-schweiz-komplett-anleitung/` | `/fr/blog/iptv-suisse-guide-complet/` | Informational guide (how IPTV works in Switzerland) |
| `/blog/iptv-smart-tv-einrichten/` | `/fr/blog/installer-iptv-smart-tv/` | Smart TV setup tutorial (Samsung, LG, Android TV, Apple TV, Fire Stick) |
| `/terms/` | `/fr/terms/` | Terms & Conditions (CGV / AGB) |
| `/privacy/` | `/fr/privacy/` | Privacy Policy (revDSG / LPD) |
| `/refund/` | `/fr/refund/` | 24-hour Refund Policy |

### Technical SEO Files
- **`robots.txt` (`src/app/robots.ts` -> `out/robots.txt`):**
  - Allows `/` for `User-Agent: *` (disallows `/api/`).
  - Points to `Sitemap: https://www.tvsuisse.ch/sitemap.xml`.
- **`sitemap.xml` (`src/app/sitemap.ts` -> `out/sitemap.xml`):**
  - Lists all 20 German & French URLs with `xhtml:link` alternates for `fr`, `de`, and `x-default`.

### JSON-LD Structured Data
- **Global (on every page via `RootHtmlShell.tsx`):** `Organization` (`#organization`) and localized `WebSite` (`#website`) with `SearchAction`.
- **Homepages (`/` and `/fr/`):** `WebPage`, `ItemList` (`ListItem` -> `Offer` in CHF), and localized `FAQPage` (6 questions each).
- **Channel Directories (`/channels/`, `/fr/channels/`):** `CollectionPage` + `ItemList` of 40 country entries.
- **Contact Pages (`/contact/`, `/fr/contact/`):** `ContactPage`.
- **Blog Indexes & Articles:** `Blog`, `BlogPosting` (with `image`, `author`, `publisher`, `inLanguage`), and `HowTo` on Smart TV installation guides.

---

## 5. Subscription Pricing & Conversion Flow

All plans are single-payment (no auto-renewal) for **1 device / 1 screen**, priced in **CHF**, and convert directly via pre-filled WhatsApp messages (`WHATSAPP_NUMBER = "212699105831"` in `src/lib/whatsapp.ts`):

| Duration | Normal Price | Promo Price | Per Month |
| :--- | :--- | :--- | :--- |
| 1 Month | 21.99 CHF | **11.99 CHF** | 11.99 CHF/mo |
| 3 Months | 35.99 CHF | **19.99 CHF** | 6.66 CHF/mo |
| 6 Months | 55.99 CHF | **30.99 CHF** | 5.17 CHF/mo |
| 12 Months *(Bestseller)* | 83.99 CHF | **45.99 CHF** | 3.83 CHF/mo |

---

## 6. Design System & Performance Details

Defined in [`src/app/globals.css`](src/app/globals.css):
- **Palette:** Primary background `#050505`, secondary `#0a0a0a`, card `#141414`, primary accent `#e50914`.
- **Typography:** `Inter` (`--font-sans`) for body copy and `Oswald` (`--font-title`) for uppercase display headings.
- **LCP Optimization (`Hero.tsx`):** Renders `/hero-poster.jpg` immediately on initial paint and lazy-injects `/hero.mp4` via `IntersectionObserver` (skipped if `prefers-reduced-motion: reduce`).
- **On-Demand Channel Data (`ChannelsBrowser.tsx`):** Only fetches `/playlist/<slug>.json` when a user clicks a country card; search caps rendered hits at `300` results (`MAX_RESULTS = 300`).

---

## 7. Analytics, Deployment & Maintenance

### Google Analytics Placeholder
In [`src/components/layout/RootHtmlShell.tsx`](src/components/layout/RootHtmlShell.tsx), replace `G-XXXXXXXXXX` with your Google Analytics 4 Measurement ID before deploying if you want traffic & conversion tracking.

### Build & Deploy
1. **Static Web Hosting (cPanel / Apache / Nginx / Cloudflare Pages):**
   ```bash
   npm install
   npm run build
   ```
   Upload the entire contents of `out/` to your web root.
2. **Docker + Nginx ([`Dockerfile`](Dockerfile)):**
   ```bash
   docker build -t tvsuisse .
   docker run -d -p 80:80 tvsuisse
   ```

### Where to Edit Common Things
- **Prices, FAQ, Hero, Features, Testimonials:** [`src/lib/content/de.ts`](src/lib/content/de.ts) and [`src/lib/content/fr.ts`](src/lib/content/fr.ts)
- **WhatsApp Number:** [`src/lib/whatsapp.ts`](src/lib/whatsapp.ts), [`src/components/layout/Footer.tsx`](src/components/layout/Footer.tsx), and [`src/components/sections/ContactContent.tsx`](src/components/sections/ContactContent.tsx)
- **Domain / Canonical / SEO Helpers:** [`src/lib/seo.ts`](src/lib/seo.ts), [`src/app/robots.ts`](src/app/robots.ts), and [`src/app/sitemap.ts`](src/app/sitemap.ts)
- **Language Cross-Mapping for Blog Articles:** `articleMap` inside [`src/components/layout/Navbar.tsx`](src/components/layout/Navbar.tsx)
