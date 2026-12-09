# Product Requirements Document (PRD): Rosarito Beach View Rental Website

## 1. Executive Summary & Goals

### Overview
**Rosarito Beach View Rental** is a static, single-page promotional website hosted on GitHub Pages to market an ocean-view vacation rental in Rosarito, Mexico (near the K-38 surf break). The site showcases the home through 6 property photos, highlights the Rosarito coastal lifestyle through 10+ destination photos, presents transparent pricing and sleeping arrangements, and drives direct booking inquiries via WhatsApp, phone call, SMS, and Facebook.

### Primary Goals
- **Convert visitors into direct inquiries** via prominent, one-tap WhatsApp, call, text, and Facebook links.
- **Showcase the property and destination visually** with two distinct, fast-loading photo galleries (the house + Rosarito attractions).
- **Communicate key stay facts immediately** ($120/night, max 3 guests, 1 bedroom + sleeping sofa, direct K-38 beach access).
- **Zero-maintenance hosting** on GitHub Pages using pure static HTML, CSS, and minimal vanilla JavaScript.

### Target Audience
- Surfers seeking direct access to the K-38 surf break.
- Weekend travelers (especially from San Diego / Southern California) looking for a coastal getaway.
- Food-and-wine enthusiasts visiting Popotla, Puerto Nuevo, and Valle de Guadalupe.
- Solo travelers, couples, or small groups of up to 3 guests.

### Explicit Non-Goals
- No online payment processing, checkout flow, or credit card handling.
- No backend server, database, or CMS.
- No live availability calendar or automated reservation engine.
- No frontend frameworks, CSS preprocessors, or build steps (no React, Tailwind CLI, Webpack, etc.).

---

## 2. Technical Constraints & Architecture

| Requirement | Specification |
| --- | --- |
| **Tech Stack** | Semantic HTML5, modern CSS3 (Grid, Flexbox, CSS Custom Properties), and **vanilla JavaScript only where needed**. |
| **Hosting** | GitHub Pages (served from repository root `index.html`). All asset paths must be relative (`./css/...`, `./images/...`). |
| **Dependencies** | Zero runtime npm dependencies. Optional: Google Fonts (with clean system font fallbacks) and inline SVG icons. |
| **Browser Support** | Latest 2 versions of Chrome, Safari (iOS & macOS), Firefox, and Edge. |
| **Graceful Degradation** | All content, photos, pricing, and contact links must remain fully readable and usable even if JavaScript is disabled. |

---

## 3. Information Architecture & Page Sections

The website is a single-page layout (`index.html`) with smooth anchor navigation across the following sections:

### 3.1 Sticky Header / Navigation
- **Brand:** `Rosarito Beach View Rental`
- **Navigation Links:** `The House`, `Explore Rosarito`, `Attractions`, `Rates`, `Contact`
- **Primary CTA Button:** `Book via WhatsApp` (links directly to WhatsApp).
- **Mobile Behavior:** Clean hamburger menu toggle (vanilla JS) or compact scrollable nav bar.

### 3.2 Hero Section
- **Visual:** Full-bleed or split-layout featured ocean-view photo (best of the 6 property photos) with a subtle dark gradient overlay for text legibility.
- **Headline:** `Rosarito Beach View Rental`
- **Subheadline:** `Ocean-View Coastal Getaway in Rosarito, Mexico`
- **Quick-Glance Badges:** `$120 / night` • `Up to 3 Guests` • `1 Bedroom + Sleeping Sofa` • `Direct K-38 Beach Access`
- **CTAs:**
  - Primary: **Message on WhatsApp** (`https://wa.me/18582290184?text=Hi%2C%20I%27m%20interested%20in%20the%20Rosarito%20Beach%20View%20Rental.`)
  - Secondary: **View Photos** (scrolls to `#house-gallery`)

### 3.3 Property Overview & Quick Facts
- **Intro Copy:**
  > Wake up to sweeping Pacific views and ocean breezes in this beach-view rental located along Rosarito’s scenic coastline. With direct access to the famous K-38 surf break, this home puts you steps from world-class waves, sandy shores, and unforgettable Baja sunsets.
- **Key Facts Strip (4 cards/icons):**
  - **Rate:** `$120 / night`
  - **Capacity:** `Max 3 guests`
  - **Sleeping Setup:** `1 Bedroom + 1 Sofa (sleeps 3rd guest)`
  - **Beach Access:** `Direct access to K-38 Surf Break`

### 3.4 The House — Photo Gallery (6 Photos)
- **Layout:** Responsive CSS Grid (1 column on mobile, 2 on tablet, 3 on desktop) showcasing all **6 house photos** (`images/house/house-01.jpg` through `house-06.jpg`).
- **Features:**
  - Descriptive `alt` text and optional subtle captions (e.g., Ocean View, Living Area & Sleeping Sofa, Bedroom, Terrace, etc.).
  - Clicking any photo opens a **vanilla JS Lightbox** with Next/Previous controls, image counter (`1 / 6`), caption, Escape key close, arrow key navigation, and touch swipe support.

### 3.5 Location & Nearby Attractions
- **Section Intro:**
  > Positioned in the heart of Baja’s best coastal attractions, you are minutes from iconic dining, shopping, and local culture:
- **Attraction Cards (5 structured cards):**
  1. **Beach & Surf:** Direct access to K-38 beach for surfing, morning walks, and oceanfront relaxation.
  2. **Local Dining & Nightlife:** Minutes from fresh seafood in Popotla, lobster dinners in Puerto Nuevo, oceanfront drinks at Los Portales, and the vibrant energy of Downtown Rosarito.
  3. **Shopping & Culture:** Close to the Artesanal Zone for handcrafted Mexican goods, pottery, and local art.
  4. **Wine Country Day Trips:** Just a short, scenic drive to the vineyards and tasting rooms of Valle de Guadalupe.
  5. **Best Dance Clubs:** Experience vibrant dancing clubs in Downtown Rosarito.
- **Closing Copy:**
  > Whether you are planning a surf trip, a food-and-wine weekend, or a relaxing coastal escape, this home serves as the ideal basecamp to experience the best of Rosarito and Baja California.

### 3.6 Explore Rosarito — Destination Photo Gallery (10+ Photos)
- **Purpose:** Promote the town, beaches, food, culture, and nearby places guests can visit during their stay.
- **Assets:** Supports **10+ photos** stored in `images/rosarito/` (`rosarito-01.jpg`, `rosarito-02.jpg`, ..., easily extensible by adding entries).
- **Layout & UX:**
  - Responsive masonry-style or uniform aspect-ratio grid so 10–15+ images stay clean and scannable without overwhelming mobile users.
  - Optional lightweight **"Show all photos" / category filter** (e.g., `All`, `Beaches & Surf`, `Food & Wine`, `Town & Culture`) or compact preview with expandable grid so the page stays fast and balanced.
  - Uses the same reusable **vanilla JS Lightbox** (scoped to the Rosarito gallery so users can browse all 10+ destination photos seamlessly).
  - All images in this section must use `loading="lazy"` and `decoding="async"`.

### 3.7 Rates & Stay Details
- **Prominent Rate Card:**
  - **$120 USD / night**
  - **Maximum Occupancy:** 3 guests
  - **Sleeping Arrangements:** 1 private bedroom + 1 sofa suitable for a 3rd guest
  - **Editable Placeholders (optional to fill in later):** Minimum stay, check-in/check-out times, parking/Wi-Fi notes, and house rules.
- **Booking Note:** Direct booking with the host—no platform service fees. Contact directly to check dates and reserve.

### 3.8 Contact & Direct Booking Section
Clear, mobile-friendly action buttons for every contact channel:
- **WhatsApp (Primary CTA):** `https://wa.me/18582290184?text=Hi%2C%20I%27m%20interested%20in%20booking%20the%20Rosarito%20Beach%20View%20Rental.`
- **Call:** `tel:+18582290184` (displays `+1 (858) 229-0184`)
- **Text / SMS:** `sms:+18582290184` (displays `Send a Text`)
- **Facebook:** `https://www.facebook.com/pau.menz.9` (`target="_blank" rel="noopener noreferrer"`)
- **Bonus Utility (optional vanilla JS):** One-click "Copy Phone Number" button with brief `"Copied!"` confirmation feedback.

### 3.9 Footer
- Property name, location (`K-38, Rosarito, Baja California, Mexico`), quick anchor links, phone/WhatsApp/Facebook links, and copyright notice.

---

## 4. Design & Visual Direction

- **Aesthetic:** Warm, modern Baja coastal vibe—clean whitespace, airy typography, and photography as the focal point.
- **Color Palette:**
  - Primary Ocean Blue: `#0F4C5C` (headings, primary accents)
  - Coastal Teal / Hover: `#1B6B7A`
  - Warm Sand Background: `#FAF7F2` (alternating section backgrounds)
  - Crisp White: `#FFFFFF` (cards and base background)
  - Sunset Terracotta Accent: `#D96B43` (price highlights / secondary accents)
  - WhatsApp Green (for WhatsApp CTA): `#25D366` (darkened `#1B8A44` for WCAG AA text contrast)
  - Charcoal Body Text: `#1F2933` and Muted Slate `#52606D`
- **Typography:**
  - Headings: Clean serif or geometric sans-serif (e.g., `Playfair Display` or `DM Sans` with system fallbacks).
  - Body: Readable sans-serif (`Inter` or system UI stack), base size `16px–18px`, line-height `1.6`.
- **Responsive Breakpoints:**
  - Mobile: `< 640px` (single-column layout, tap targets `>= 44x44px`, optional sticky bottom bar with `Call` & `WhatsApp` buttons on mobile).
  - Tablet: `640px – 1023px` (2-column grids).
  - Desktop: `>= 1024px` (max container width `1140px`, 3-column house gallery, 3–4 column Rosarito gallery).

---

## 5. Vanilla JavaScript Scope

Keep JavaScript minimal, modular, and dependency-free (`js/main.js`, `< 200` lines):
1. **Reusable Lightbox Modal:**
   - Works independently for the **House Gallery (6 photos)** and the **Rosarito Gallery (10+ photos)**.
   - Supports click-to-open, Prev/Next buttons, keyboard (`Escape`, `ArrowLeft`, `ArrowRight`), backdrop click to close, touch swipe (left/right), and focus management/ARIA attributes (`role="dialog"`, `aria-modal="true"`).
2. **Mobile Navigation Toggle:** Accessible menu button (`aria-expanded`) for small screens.
3. **Optional "Show More" Toggle for Rosarito Gallery:** Initially shows 6–8 Rosarito photos on mobile with a `"View all X photos"` button to reduce vertical scroll, while still keeping all images accessible.
4. **Optional Copy Phone Number:** Copies `+1 (858) 229-0184` to clipboard with accessible live-region feedback.

*Everything else—smooth scrolling (`scroll-behavior: smooth`), sticky header, responsive grids, hover transitions—should be handled purely with CSS.*

---

## 6. Performance, SEO & Social Sharing

- **Image Optimization:**
  - Export photos in `.webp` (with `.jpg` fallback or compressed `.jpg` at 80% quality).
  - Max width: `1600px` for hero/lightbox display; keep file sizes `< 250KB` per image so 16+ photos load quickly on mobile data.
  - Hero image: eager loading (`fetchpriority="high"`).
  - All other gallery images: `loading="lazy"` and explicit `width`/`height` (or CSS `aspect-ratio`) to prevent Cumulative Layout Shift (CLS).
- **SEO & Metadata:**
  - Descriptive `<title>`: `Rosarito Beach View Rental | Ocean-View Getaway Near K-38 ($120/night)`
  - `<meta name="description">` summarizing ocean views, K-38 surf access, $120/night, max 3 guests.
  - **Open Graph (`og:title`, `og:description`, `og:image`, `og:url`)** and Twitter Card tags so sharing the link on **WhatsApp and Facebook** displays a rich preview card with the hero ocean-view photo.
  - JSON-LD structured data (`VacationRental` / `LodgingBusiness` schema) with price and location.

---

## 7. Repository & File Structure (GitHub Pages)

```text
rosarito/
├── docs/
│   └── PRD.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
│   ├── house/
│   │   ├── house-01.jpg   (Hero / main ocean view)
│   │   ├── house-02.jpg
│   │   ├── house-03.jpg
│   │   ├── house-04.jpg
│   │   ├── house-05.jpg
│   │   └── house-06.jpg
│   └── rosarito/
│       ├── rosarito-01.jpg
│       ├── rosarito-02.jpg
│       └── ... (10+ destination photos)
└── README.md              (How to swap photos, update price/text, and deploy to GitHub Pages)
```

---

## 8. Acceptance Criteria & Launch Checklist

- [ ] **Content Accuracy:** All provided property copy, attractions, `$120/night` rate, `max 3 guests`, and `1 bedroom + sleeping sofa` details are clearly displayed.
- [ ] **Contact Links Verified:**
  - WhatsApp button opens `https://wa.me/18582290184` with a pre-filled inquiry message.
  - Phone link uses `tel:+18582290184` and SMS link uses `sms:+18582290184`.
  - Facebook link opens `https://www.facebook.com/pau.menz.9` in a new tab with `rel="noopener noreferrer"`.
- [ ] **Galleries:** All 6 house photos and all 10+ Rosarito photos render cleanly without distortion, broken links, or layout shift; lightbox works via mouse, keyboard, and touch.
- [ ] **Static & Portable:** Works locally by opening `index.html` and deploys cleanly to GitHub Pages with relative paths and zero console errors.
- [ ] **Accessibility:** WCAG 2.1 AA contrast, descriptive `alt` attributes on all images, logical heading hierarchy (`h1` -> `h2` -> `h3`), and keyboard-navigable lightbox and menu.
- [ ] **Performance:** Lighthouse scores `>= 90` on Mobile and Desktop for Performance, Accessibility, Best Practices, and SEO.
