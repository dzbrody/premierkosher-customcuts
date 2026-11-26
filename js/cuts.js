/* Forequarter primals & cuts (no prices here). Used by the cut diagram and the cut sheet.
   Each cut: id, name, note, type ("steak" | "roast" | "braise" | "ground" | "bones" | "offal") */
window.PK_PRIMALS = [
  {
    id: "rib", name: "Rib",
    summary: "Tender, well-marbled cuts suited for roasting, grilling, or pan-searing.",
    cook: "Grill · Roast · Pan-sear",
    cuts: [
      { id: "ribeye-steak", name: "Ribeye steak", type: "steak", note: "Boneless, richly marbled" },
      { id: "bone-in-rib-steak", name: "Bone-in rib steak", type: "steak", note: "Cowboy / tomahawk-style on request" },
      { id: "rib-roast", name: "Bone-in rib roast", type: "roast", note: "Standing rib roast for Yom Tov" },
      { id: "boneless-ribeye-roast", name: "Boneless ribeye roast", type: "roast", note: "Tied & ready to roast" }
    ]
  },
  {
    id: "chuck", name: "Chuck (Shoulder)",
    summary: "Versatile cuts; leaner or heavier muscles do best braised or slow-cooked.",
    cook: "Braise · Slow-cook · Roast",
    cuts: [
      { id: "chuck-eye", name: "Chuck eye roast / steak", type: "roast", note: "The ‘poor man’s ribeye’" },
      { id: "minute-roast", name: "Minute roast", type: "roast", note: "Top of the blade, very tender" },
      { id: "french-roast", name: "French / brick roast", type: "roast", note: "Classic Shabbos roast" },
      { id: "mock-tender", name: "Mock tender / kalochel", type: "roast", note: "Lean; braise low & slow" },
      { id: "london-broil", name: "London broil", type: "steak", note: "Marinate & broil, slice thin" },
      { id: "stew-cholent", name: "Cubed stew / cholent meat", type: "braise", note: "Cut to your cube size" }
    ]
  },
  {
    id: "brisket", name: "Brisket",
    summary: "Best slow-cooked or braised until tender.",
    cook: "Braise · Smoke · Slow-roast",
    cuts: [
      { id: "first-cut", name: "First cut brisket", type: "roast", note: "Leaner, slices beautifully" },
      { id: "second-cut", name: "Second cut / deckel", type: "roast", note: "Fattier, more marbled" },
      { id: "whole-brisket", name: "Whole (packer-style) brisket", type: "roast", note: "For the smoker" }
    ]
  },
  {
    id: "plate", name: "Plate",
    summary: "Rich, fatty cuts great for braising, smoking, or cholent.",
    cook: "Braise · Smoke · Cholent",
    cuts: [
      { id: "short-ribs", name: "Short ribs (English cut)", type: "braise", note: "Thick, bone-in" },
      { id: "flanken", name: "Flanken", type: "braise", note: "Cross-cut short ribs" },
      { id: "spare-ribs", name: "Spare ribs", type: "braise", note: "Great smoked or glazed" }
    ]
  },
  {
    id: "shank", name: "Foreshank",
    summary: "High in collagen; ideal for slow simmering, stocks, and stews.",
    cook: "Simmer · Soup · Osso-buco style",
    cuts: [
      { id: "foreshank", name: "Foreshank (cross-cut)", type: "braise", note: "Osso-buco style" },
      { id: "marrow-bones", name: "Marrow bones", type: "bones", note: "Canoe or cross-cut" },
      { id: "soup-bones", name: "Soup bones", type: "bones", note: "For stock & chicken-soup upgrades" }
    ]
  },
  {
    id: "head", name: "Head & Offal", whenCertified: true,
    summary: "Available when certified. Ask us about availability with your order.",
    cook: "Braise · Pickle · Broil",
    cuts: [
      { id: "cheeks", name: "Beef cheeks", type: "offal", note: "Melt-in-your-mouth braise" },
      { id: "tongue", name: "Tongue", type: "offal", note: "Pickled or braised" },
      { id: "liver", name: "Liver", type: "offal", note: "Kashered by broiling — ask how it’s supplied" }
    ]
  }
];

/* Cut-sheet options (no prices) */
window.PK_OPTIONS = {
  steakThickness: ['3/4"', '1"', '1 1/4"', '1 1/2"', '2"'],
  steaksPerPack: ["1", "2", "4"],
  roastSize: ["2–3 lb", "3–4 lb", "4–5 lb", "5 lb +"],
  stewCube: ['1" cubes', '1 1/2" cubes', '2" chunks (cholent)'],
  groundPack: ["1 lb packs", "2 lb packs", "Patties (4 per pack)"],
  groundLean: ["Regular", "Medium", "Lean"]
};
