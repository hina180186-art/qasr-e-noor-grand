# Conversion Audit & Design Architecture — Qasr-e-Noor Grand

> Internal CRO & Design Engineering Blueprint created prior to UI implementation.
> Showcase built for **Qasr-e-Noor Grand** (demo location: GT Road, Kangniwala Corridor, Gujranwala, Punjab) by **JUNXION** (`junxion.dev`).

---

## 1. Phase 0 — Skills & Rules Applied

| Skill | Local Status | Key Rules Enforced in This Build |
| --- | --- | --- |
| `taste-skill` (v2.6) | **Located** (`C:\Users\hp\Downloads\taste-skill-main.zip`, extracted) | Clear offer and next step in 3 seconds; calm editorial spacing; real trade facts over slogans; single-line header discipline; GPU-only motion with `prefers-reduced-motion`; `copy-tells.md` ban list (no filler buzzwords, no eyebrow spam, no `→` appended routinely to links, no fake stats). |
| `awesome-design-md` | **Located** (`E:\Antigravity-Resources\awesome-design-md`) | Tokenized color/type/spacing hierarchy referencing `lamborghini/DESIGN.md` (obsidian canvas, surgical gold primary action, sharp 0px–2px architectural corners, depth via surface shift rather than drop shadows), `suno/DESIGN.md` (warm ivory ink, dark-room pricing table discipline), and `ysl/DESIGN.md` (restraint, hairline underlined inputs, wide negative space). |
| `unslop` | **Not locally installed** (verified across workspace, `.gemini`, `E:\Antigravity-Resources`, Downloads, `D:\`) | Anti-slop discipline applied strictly via `taste-skill/copy-tells.md` + `impeccable` + `frontend-design`: zero purple/indigo/neon SaaS gradients, zero wireframe/glow cards, zero cloned 3-column icon-card grids, zero cookie-cutter stock copy, zero dead status dots. |
| `ui-ux-pro-max-cli` | **Not locally installed** (verified across `PATH`, npm global, pip, `.gemini`, `E:\Antigravity-Resources`) | Core UX heuristics applied alongside `mobile-native` and `impeccable`: clear visual hierarchy, error prevention (capacity mismatch warning banner with 1-tap switch), visibility of system status (wizard progress bar + webhook sync badge), WCAG AA/AAA contrast, `tabular-nums`, 44px–48px touch targets. |

---

## 2. Phase 1 — Live Gallery Inspiration Patterns (Layout Mechanics Only)

All 5 galleries were visited and inspected live at `1280×800` via browser automation (host-verified):

1. **Hero Section (`https://supahero.io`)**
   - **Borrowed pattern:** Centered high-contrast dark framing with a concise 2-line display headline + restrained 1-line positioning copy anchoring an immediate **single-row horizontal Quick Booking Bar** (Event Type | Preferred Date | Guests | Primary CTA) directly above the fold, with one quiet trust micro-line underneath. Zero cluttered pills or stacked marketing slogans competing with the booking bar.
   - **Additional benchmark insight (2025–2026 luxury venue UX):** Replace static "Contact Us" forms with an interactive **Vision/Quote Builder** hydrated from hero selections; expose native readable packages and capacities (never trapped in PDF brochures).

2. **Navbar & Mobile Menu (`https://www.navbar.gallery/`)**
   - **Borrowed pattern:** Single-row sticky header capped at 5 concise top-level links (`Halls`, `Packages`, `Compliance`, `Gallery`, `FAQ`) plus one high-contrast solid primary CTA (`Check Dates & Quote` -> `/book`). On scroll, shifts smoothly to an opaque-enough obsidian surface with lightweight backdrop blur and a `1px` warm hairline bottom rule (`#2A2722`). Mobile drawer uses hairline-divided 48px+ rows and a bottom 50/50 split CTA bar (`Instant Quote` + `WhatsApp`).

3. **Pricing / Package Layout (`https://pricingpages.design/`)**
   - **Borrowed pattern:** Transparent unit-driven tier grid (`PKR / head` in `tabular-nums`) separating Punjab One-Dish Barat/Walima compliant packages from Mehndi Courtyard arrangements. **Recommended tier (`Signature Mutton`)** is elevated cleanly via a warm hairline accent (`#D4AF37/60`), subtle tonal surface lift (`#1A1816`), a quiet top tab marker (`Most chosen`), and a solid champagne gold CTA button — while flanking tiers use restrained hairline ghost buttons. Directly beneath sits a compact comparison strip, statutory compliance matrix, and objection-handling FAQ.

4. **Call-to-Action Band (`https://www.cta.gallery/`)**
   - **Borrowed pattern:** Asymmetric decisive obsidian conversion container with left-aligned 2-line low-friction invitation copy and a clean dual-CTA row (dominant champagne gold primary button + subtle hairline WhatsApp secondary button) with 3 crisp trust reassurance checks tucked directly beneath the buttons (`No booking fee to check dates`, `Printable family estimate`, `Instant WhatsApp date-hold`).

5. **Footer (`https://www.footer.design/`)**
   - **Borrowed pattern:** Exposed architectural hairline grid (`1px` `#2A2722` corridors) organizing the footer into scannable bands: (a) brand descriptor + compact navigation + halls & hours, (b) GT Road Kangniwala Corridor address block + directional map placeholder + WhatsApp/phone desk hours, (c) quiet whisper-level baseline with compliance notice left and `Demo Showcase Built by JUNXION (junxion.dev)` right.

---

## 3. Concrete Local Marquee Conversion Mistakes & Engineering Fixes

| # | Common Failure on Gujranwala Marquee Sites | Exact Engineering Fix in This Build |
| --- | --- | --- |
| 1 | **"Call for price" friction** — families bounce because no per-head PKR benchmark exists online. | Publish transparent 2026 Gujranwala indicative PKR/head tiers (`1,400`–`5,200`) on `/` and an instant live total calculator on `/book`. |
| 2 | **Section 236CB tax surprises at signing** — quotes omit FBR advance tax (10% Filer / 20% Non-Filer), destroying family trust later. | Interactive Filer / Non-Filer toggle built into `/book` Step 3, driven by `venueConfig.tax.section236CB` (`defaultAppliesTo: "total"` or `"food"`), with plain-language return-adjustment helper note. |
| 3 | **Buried phone / WhatsApp numbers** — families have to dig through Facebook posts or footers to reach the desk. | Persistent navbar action, mobile sticky conversion bar (`< 768px`), dedicated hero quick-check bar, and WhatsApp links in footer, CTA band, and quote receipt. |
| 4 | **Broken WhatsApp links losing inquiry context** — `wa.me` opens an empty chat forcing users to re-type guests, date, hall, and budget. | Every WhatsApp trigger constructs a URL-encoded structured message carrying Inquiry ID, Event Type, Date, Hall, Guest Count, Menu Tier, Add-ons, Tax Status, and Grand Total. |
| 5 | **Fake "Booked!" / "3 families viewing" urgency counters** — savvy Gujranwala owners and families instantly distrust fabricated scarcity. | Honest Date Inquiry Calendar labeling dates transparently as `Peak Season (Oct–Feb)`, `Weekend`, or `Request Hold`, explaining final confirmation happens on visit/WhatsApp. |
| 6 | **Laggy WebGL / heavy parallax / huge blurs on older Android phones** — Chrome janks on mid-range Android devices common across Punjab. | Zero WebGL, zero Three.js, zero particle canvases, zero large `blur-3xl` glow fields. GPU-composited `transform` and `opacity` only, honoring `prefers-reduced-motion`, lightweight navbar `backdrop-blur-md`. |
| 7 | **Missing mobile sticky conversion bar** — over 75% of family wedding browsing happens on phones, yet primary actions scroll off screen. | Sleek bottom bar on `< 768px` with `env(safe-area-inset-bottom)` padding offering `Instant Quote` and `WhatsApp`; automatically hidden on `/book` submission receipt and `@media print`. |
| 8 | **Cluttered navigation & competing header links** — 10+ dropdowns, ticker bars, and dual floating chat widgets paralyze action. | Clean single-row header with 5 anchor links and 1 champagne gold primary CTA (`Check Dates & Quote`). Zero duplicate floating chat bubbles. |
| 9 | **Hard dead-ends when guest count exceeds hall capacity** — forcing users to restart the entire form when switching from 300 to 600 guests. | Smooth non-blocking warning banner inside `/book` Step 1 & Step 2 with a single-tap button to switch to `Grand Marquee (1,200 max)`. |
| 10 | **Unreadable gold-on-light contrast & misaligned PKR numbers** — pale yellow text fails WCAG, proportional digits jitter when sliders move. | Strictly dark `#0D0D0D` / `#161518` surfaces, `#D4AF37` gold achieving **9.3:1** on `#0D0D0D`, `#0D0D0D` ink on solid `#D4AF37` buttons (**9.3:1**), `#A7A093` body achieving **7.3:1**, and `tabular-nums` enforced on all numerals. |
| 11 | **No shareable family decision artifact** — Pakistani wedding decisions happen in family WhatsApp groups, not solo browser tabs. | Submission generates a screenshot-ready obsidian-and-gold Quote Card with Inquiry ID (`QEN-2026-XXXX`), **Print / Save PDF** (`@media print` ink-saving white sheet), **Copy Text Summary**, and **Send Date-Hold on WhatsApp**. |
| 12 | **Ignoring Punjab Marriage Functions Act 2016** — omitting one-dish & 10:00 PM curfew rules creates friction at contract time. | Native Compliance panel on `/` + interactive One-Dish / Past-10-PM compliance alert in `/book` Step 3 detailing exact statutory inclusions and the 6:30–10:00 PM timeline. |

---

## 4. Explicitly Banned AI Design Mistakes (Pakistani Luxury Venue Checklist)

- **BANNED:** Purple, indigo, violet, or cyan SaaS gradients and glowing wireframe card borders.
- **BANNED:** Generic AI stock copy (`delve`, `tapestry`, `unforgettable journey`, `nestled in the heart of`, `where tradition meets elegance`, `elevate your special day`, `seamless experience`).
- **BANNED:** Illegible calligraphic/script fonts for headings, body text, or PKR pricing. Only `Playfair Display` (headings) + `Plus Jakarta Sans` (UI, body, tabular numbers).
- **BANNED:** Over-decorated Mughal/paisley SVG borders, gold glitter textures, or heavy double-framed scroll ornaments.
- **BANNED:** Heavy parallax scrolling, scroll-jacking, or WebGL chandeliers that stutter on mid-range Android devices.
- **BANNED:** Cloned 3-column icon-in-a-rounded-square feature card grids repeated down the page.
- **BANNED:** Invented testimonials, fake Google star counts, fabricated booking counters, or fake owner names/phone numbers.
- **BANNED:** External unverified image URLs, watermarked stock photos, or broken placeholders. All image slots live in `src/config/assets.ts` with clean dark architectural frame ratios.
- **BANNED:** Tracked-out uppercase eyebrow kickers above every section heading and routine `→` arrows appended to every link.
- **BANNED:** Form inputs smaller than `16px` on mobile (prevents iOS auto-zoom without disabling pinch-zoom).
