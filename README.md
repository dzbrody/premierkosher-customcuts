# Premier Kosher — Custom Cut Kosher Beef Fronts (landing-page concept)

A static landing page showing Premier Kosher's owners a **premium custom-order business model** for
**kosher beef forequarters only** ("fronts"), modelled on the structure of 5S Farms' *Fill Your Freezer*
section, rebuilt with Premier Kosher branding, original graphics and kosher-only cuts.

**The beef:** US Black Angus · pasture-raised · grass-fed · sourced from family farms · certified kosher
(per Daniel Brody). This positioning appears in the title/meta description, hero eyebrow + subhead, the five-attribute
badge row (original inline SVG icons), the "US Black Angus, raised right" sourcing section, package taglines/descriptions,
Our Advantage, the Premier promise, FAQ ("Where does the beef come from?", "Is the beef grass-fed?") and footer.
No 5S sourcing claims (local Alberta farm, regenerative, hormone-free, non-GMO, 21-day aging) are used.

**Live demo:** https://dzbrody.github.io/premierkosher-customcuts/ (GitHub Pages, served from `main` / root; `.nojekyll` keeps assets as-is)

Open `index.html` in any browser — plain HTML/CSS/JS, no build step, no backend.

Pages:
- `index.html` — the landing page (Fill Your Freezer equivalent)
- `half-front.html` — **1/2 Front** product/order page (mirrors 5S `/product-page/copy-of-half-cow`)
- `full-front.html` — **Full Front** product/order page (mirrors 5S `/product-page/half-cow`)

Each product page has: gallery (package photo, Angus pasture, forequarter cuts, cut diagram), title "— Deposit",
price range + $/lb + deposit (from config), options (delivery, preferred contact, include freezer, quantity),
"Reserve — Build My Cut Sheet" (opens `index.html?pkg=…#cutsheet` with the package/freezer/delivery preselected) and
"Email to Order" (mailto), then About, Our Advantage, Custom Cutting Options, What to Expect, Premier Commitment,
What's included (cut list by primal), approximate weights table, Ordering Process, **Terms & Policies**, and a
cross-link to the other package. Terms appear on the page with no review tags. Notes for the owners:
deposit, payment, pricing/hanging weight, weight variance/yield, lead time, pickup/delivery, balance due and freezer
were adapted from the 5S product pages; cancellation & refunds, cut-sheet changes, kosher cuts & offal and food
safety & storage are not on the 5S pages and were drafted as starting points. Review all of them before launch.
The product pages are static files (generated once from a shared template, then committed); edit them directly.

## Packages
| Package | Meaning (assumption — confirm) | Modelled on (5S Farms) |
|---|---|---|
| **1/2 Front** | One forequarter (front of one side) | "Quarter Cow" — `/product-page/copy-of-half-cow` |
| **Full Front** | Both forequarters (whole front of the animal) | "Half Cow" — `/product-page/half-cow` |

## ✏️ Where to edit prices
**`js/config.js` is the only place any price, deposit, weight, freezer size or lead time lives.**
Every number on all three pages is injected from it at load time; no price appears in `index.html` or in any image/SVG.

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
1. Hero ("Fill your freezer. Kosher as it should be.", eyebrow "US Black Angus · Grass-Fed · Certified Kosher", five-attribute badge row) + support strip
2. "A great deal, any way you slice it" — custom-cutting benefits (adapted from 5S)
3. Package cards — 1/2 Front & Full Front (price range, $/lb, deposit, weights, freezer size — all from config)
4. "Our Advantage" — yields, bulk value, US Black Angus grass-fed, certification
5. "US Black Angus, raised right" sourcing section (pasture photo + four attributes)
6. **Interactive kosher cut diagram** (original SVG): hover/tap Head, Chuck, Rib, Brisket, Plate, Shank to see cuts;
   hindquarter beyond the 13th rib is greyed out "Not offered" + "Why fronts only?" (nikkur) explainer
7. 5-step bulk ordering process (adapted from 5S)
8. **Custom cut sheet** — package, cuts per primal, steak thickness, steaks/pack, roast size, stew/cholent cut,
   ground packaging, fat/bones, delivery area, freezer add-on, contact → summary modal with Copy and
   "Email to Premier Kosher" (mailto: `contact.orderEmail`). No data is sent anywhere automatically.
9. Freezer add-on + delivery / pickup
10. Premier promise + certification logos (as shown on premierkosher.com)
11. FAQ (adapted to kosher fronts) and footer with Premier Kosher contact details

Forequarter cuts: **Rib** (ribeye steak, bone-in rib steak, bone-in rib roast, boneless ribeye roast) ·
**Chuck** (chuck eye roast/steak, minute roast, French/brick roast, mock tender/kalochel, London broil, stew/cholent) ·
**Brisket** (first cut, second cut/deckel, whole) · **Plate** (short ribs, flanken, spare ribs) ·
**Foreshank** (foreshank, marrow bones, soup bones) · **Head & Offal, when certified** (cheeks, tongue, liver).
No hindquarter cuts (sirloin, tenderloin, T-bone, striploin, round, flank) are offered.

## Locations (shown in the footer of every page; set in `js/config.js` → `contact`)
- **Beef / Meat Plant:** Premier Kosher Inc., 26 Milford Ave, North York, ON M6M 2V8. Beef pickup points here.
- **Head Office & Chicken Plant:** 1607 Abingdon Road, Caistor Centre, ON L0R 1E0
- Phones as listed on premierkosher.com: Office 905.957.5674 (the site calls it "Plant Office"), Sales 289.241.6869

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
- `assets/img/hero-forequarter.jpg`, `package-half-front.jpg`, `package-full-front.jpg`, `angus-pasture.jpg`
  (black Angus on a family-farm pasture) — AI-generated for this concept
  (no text, no prices). Replace with real product photography before launch.
- Package "fill" mini-icons, freezer illustration and icons are inline SVG.

## Things for the owners to confirm
- 1/2 Front vs Full Front definitions, real pricing/deposits/weights, lead time, payment methods
- Sourcing wording (US Black Angus, pasture-raised, grass-fed, family farms) — confirm grass-fed vs. grass-finished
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
