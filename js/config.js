/* ==========================================================================
   PREMIER KOSHER — CUSTOM CUTS · SITE CONFIG
   --------------------------------------------------------------------------
   >>> THIS IS THE ONLY PLACE PRICES, DEPOSITS, WEIGHTS AND LEAD TIMES LIVE. <<<
   Nothing in index.html or in any graphic contains a price. Every price on
   the page is injected from this file at load time.

   ALL NUMBERS MARKED  // 5S PLACEHOLDER  were copied from 5S Farms'
   "Fill Your Freezer" pages (Quarter Cow -> 1/2 Front, Half Cow -> Full Front)
   as stand-ins only. Replace them with Premier Kosher's real numbers.
   Set `showPlaceholderNotice: false` once real pricing is in.
   ========================================================================== */
window.PK_CONFIG = {
  showPlaceholderNotice: true,          // shows the "concept pricing" ribbon + badges
  currency: "CAD",
  locale: "en-CA",

  packages: {
    halfFront: {
      name: "1/2 Front",
      tagline: "One US Black Angus forequarter, custom cut",
      // 5S PLACEHOLDER — 5S "Quarter Cow": "$1,700 to $2,000", "$9.50/lb hanging incl. cut & wrap", "$800 deposit"
      priceLow: 1700,
      priceHigh: 2000,
      pricePerLbHanging: 9.5,
      deposit: 800,
      // Estimates (derived from the 5S range ÷ price/lb). CONFIRM with plant.
      hangingLbLow: 180,
      hangingLbHigh: 210,
      takeHomePct: 60,                  // 5S PLACEHOLDER — "roughly 60% of hanging weight"
      freezer: "7 cu ft",               // 5S PLACEHOLDER — 5S quarter freezer size
      image: "assets/img/package-half-front.jpg",
      page: "half-front.html"
    },
    fullFront: {
      name: "Full Front",
      tagline: "Both US Black Angus forequarters, custom cut",
      // 5S PLACEHOLDER — 5S "Half Cow": "$3,000 to $3,600", "$9.50/lb hanging incl. cut & wrap", "$1,500 deposit"
      priceLow: 3000,
      priceHigh: 3600,
      pricePerLbHanging: 9.5,
      deposit: 1500,
      hangingLbLow: 315,
      hangingLbHigh: 380,
      takeHomePct: 60,                  // 5S PLACEHOLDER
      freezer: "10–12 cu ft",           // 5S PLACEHOLDER — 5S half-cow freezer size
      image: "assets/img/package-full-front.jpg",
      page: "full-front.html"
    }
  },

  addOns: {
    // 5S PLACEHOLDER — 5S freezer offer ("brand new freezer for only $275.00 with any bulk meats";
    // product pages say "new freezer and delivery available starting at $450")
    freezerFrom: 275,
    freezerDeliveredFrom: 450
  },

  ordering: {
    leadTime: "2–3 weeks",              // 5S PLACEHOLDER — 5S product pages say 2–3 weeks (landing page says 3–4)
    paymentMethods: "cash, debit, credit or e-Transfer",   // 5S PLACEHOLDER — confirm what Premier accepts
    balanceDue: "on pickup or delivery"
  },

  // Phones/emails/head office from premierkosher.com (footer); meat plant address per Daniel Brody. Cut-sheet "Send" opens an email to orderEmail.
  contact: {
    orderEmail: "salescanada@premierkosher.com",
    salesPhone: "289.241.6869",
    plantPhone: "905.957.5674",          // shown as "Office" (premierkosher.com labels it "Plant Office")
    emailCanada: "salescanada@premierkosher.com",
    emailUSA: "salesusa@premierkosher.com",
    // Beef orders are cut and picked up at the meat plant.
    meatPlant: { label: "Beef / Meat Plant", name: "Premier Kosher Inc.", address: "26 Milford Ave, North York, ON M6M 2V8" },
    headOffice: { label: "Head Office & Chicken Plant", name: "Premier Kosher", address: "1607 Abingdon Road, Caistor Centre, ON L0R 1E0" }
  },

  // Delivery areas named on premierkosher.com ("GTA ... Hamilton, Niagara, Montreal").
  // Which ones this program will actually deliver to is a business decision — edit freely.
  deliveryAreas: ["Greater Toronto Area", "Hamilton", "Niagara", "Montreal", "Pickup — North York meat plant"]
};
