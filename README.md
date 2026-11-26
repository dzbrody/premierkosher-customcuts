# Premier Kosher — Custom Cut Kosher Beef Fronts (landing-page concept)

A static landing page showing Premier Kosher's owners a **premium custom-order business model** for
**kosher beef forequarters only** ("fronts"), modelled on the structure of 5S Farms' *Fill Your Freezer*
section, rebuilt with Premier Kosher branding, original graphics and kosher-only cuts.

Open `index.html` in any browser — plain HTML/CSS/JS, no build step, no backend.

## Packages
| Package | Meaning (assumption — confirm) | Modelled on (5S Farms) |
|---|---|---|
| **1/2 Front** | One forequarter (front of one side) | "Quarter Cow" — `/product-page/copy-of-half-cow` |
| **Full Front** | Both forequarters (whole front of the animal) | "Half Cow" — `/product-page/half-cow` |

## ✏️ Where to edit prices
**`js/config.js` is the only place any price, deposit, weight, freezer size or lead time lives.**
Every number on the page is injected from it at load time; no price appears in `index.html` or in any image/SVG.

Every value marked `// 5S PLACEHOLDER` was copied from 5S Farms as a stand-in:

| Setting | 1/2 Front | Full Front | Source |
|---|---|---|---|
| `priceLow`–`priceHigh` | $1,700–$2,000 | $3,000–$3,600 | 5S quarter / half pages |
| `pricePerLbHanging` | $9.50 | $9.50 | 5S ("incl. cut & wrap") |
| `deposit` | $800 | $1,500 | 5S |
| `hangingLbLow/High` | 180–210 lb | 315–380 lb | *derived* from 5S range ÷ $9.50 — confirm |
| `takeHomePct` | 60% | 60% | 5S |
| `freezer` | 7 cu ft | 10–12 cu ft | 5S |
| `addOns.freezerFrom` / `freezerDeliveredFrom` | $275 / $450 | | 5S |
| `ordering.leadTime` | 2–3 weeks | | 5S |
| `ordering.paymentMethods` | cash, debit, credit, e-Transfer | | 5S |

When real numbers are in, set `showPlaceholderNotice: false` to remove the "Concept preview" ribbon and the
"placeholder" badges.

Cuts, notes and cut-sheet options (no prices) live in `js/cuts.js`.

## What's on the page
1. Hero ("Fill your freezer. Kosher as it should be.") + support strip
2. "A great deal, any way you slice it" — custom-cutting benefits (adapted from 5S)
3. Package cards — 1/2 Front & Full Front (price range, $/lb, deposit, weights, freezer size — all from config)
4. "Our Advantage" — yields, bulk value, custom packaging, certification
5. **Interactive kosher cut diagram** (original SVG): hover/tap Head, Chuck, Rib, Brisket, Plate, Shank to see cuts;
   hindquarter beyond the 13th rib is greyed out "Not offered" + "Why fronts only?" (nikkur) explainer
6. 5-step bulk ordering process (adapted from 5S)
7. **Custom cut sheet** — package, cuts per primal, steak thickness, steaks/pack, roast size, stew/cholent cut,
   ground packaging, fat/bones, delivery area, freezer add-on, contact → summary modal with Copy and
   "Email to Premier Kosher" (mailto: `contact.orderEmail`). No data is sent anywhere automatically.
8. Freezer add-on + delivery / pickup
9. Premier promise + certification logos (as shown on premierkosher.com)
10. FAQ (adapted to kosher fronts) and footer with Premier Kosher contact details

Forequarter cuts: **Rib** (ribeye steak, bone-in rib steak, bone-in rib roast, boneless ribeye roast) ·
**Chuck** (chuck eye roast/steak, minute roast, French/brick roast, mock tender/kalochel, London broil, stew/cholent) ·
**Brisket** (first cut, second cut/deckel, whole) · **Plate** (short ribs, flanken, spare ribs) ·
**Foreshank** (foreshank, marrow bones, soup bones) · **Head & Offal, when certified** (cheeks, tongue, liver).
No hindquarter cuts (sirloin, tenderloin, T-bone, striploin, round, flank) are offered.

## Branding (from premierkosher.com)
- Logo `assets/brand/logo.svg`, crown icon, star, decorative textures, certification logos — downloaded from premierkosher.com
- Colours: navy `#22326E`, navy-dark `#1D2B60`, gold `#BD9B60`, sky blue `#8BBEE8`, purple `#6D6DBE`, cream `#F7F7F2`
- Fonts: site uses **Larken** (Adobe Fonts, headings) + **Inter** (body). This concept loads **Fraunces** from Google
  Fonts as a free stand-in for Larken (`--serif` in `css/styles.css` lists `larken` first, so adding the Adobe kit swaps it in).
- Copy/tone reused from premierkosher.com: "Kosher as it should be", "Live your beliefs and love what you eat",
  "Serve with certainty", the Premier promise list, contact info.

## Graphics
All new / original:
- `assets/kosher-forequarter-diagram.svg` (also inlined in `index.html`) — original illustration; layout inspired by
  STAR-K's *Kashrus Kurrents* Summer 2026 forequarter/hindquarter figure, redrawn from scratch.
- `assets/img/hero-forequarter.jpg`, `package-half-front.jpg`, `package-full-front.jpg` — AI-generated for this concept
  (no text, no prices). Replace with real product photography before launch.
- Package "fill" mini-icons, freezer illustration and icons are inline SVG.

## Things for the owners to confirm
- 1/2 Front vs Full Front definitions, real pricing/deposits/weights, lead time, payment methods
- Which hechsher applies to this program (page shows the logos displayed on premierkosher.com)
- Delivery areas/fees, plant pickup, freezer add-on (5S offer — may not apply)
- Offal availability and how liver is supplied (kashering by broiling)

## Sources
- Branding/copy: https://premierkosher.com/
- Structure/copy template: https://www.5sfarms.ca/fill-your-freezer ,
  https://www.5sfarms.ca/product-page/copy-of-half-cow , https://www.5sfarms.ca/product-page/half-cow
- Diagram layout reference: https://www.star-k.org/articles/wp-content/uploads/KK-Summer2026_cow-1024x611.jpg
- Cut references: jzaventura.com/kosher-steak-guide, torontokosher.com/pages/know-your-cuts,
  busyinbrooklyn.com/kosher-meat-guide-cuts-cooking-methods, growandbehold.com/know-your-cuts,
  satmarmeatsbp.com (cholent cuts guide), kosher.com (pro's guide to cuts of beef), yossiscuts.com/cuts
