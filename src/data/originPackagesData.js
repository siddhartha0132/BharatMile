// Programmatic origin-city to Rajasthan tour packages dataset.
// Each entry automatically generates a statically prerendered SEO page at /packages/:slug.

const ORIGIN_HUBS = {
  Delhi: {
    connectivity: "Direct 4.5-hr drive via Delhi–Mumbai Expressway (NE4), Vande Bharat / Shatabdi trains to Jaipur & Sawai Madhopur, or 1-hr flights from IGI Airport.",
    pickup: "Doorstep pickup from Delhi, Gurugram, Noida or Jaipur/Sawai Madhopur station",
  },
  Mumbai: {
    connectivity: "Multiple daily direct 1.5–2 hr flights from BOM to Jaipur (JAI), Udaipur (UDR) & Jodhpur (JDH), plus overnight Aravali / Jaipur Superfast trains.",
    pickup: "Airport / Railway Station pickup in Jaipur, Udaipur, or Jodhpur on arrival",
  },
  Bangalore: {
    connectivity: "Daily direct 2.5-hr flights from BLR to Jaipur (JAI) and Udaipur (UDR) with convenient morning arrivals.",
    pickup: "Airport pickup in Jaipur or Udaipur with dedicated AC cab throughout",
  },
  Ahmedabad: {
    connectivity: "Smooth 4.5-hr drive to Udaipur/Mount Abu via NH48, direct flights to Jaipur & Jaisalmer, and daily Vande Bharat / Ashram Express trains.",
    pickup: "Doorstep pickup from Ahmedabad or arrival pickup at Udaipur / Jaipur / Jaisalmer",
  },
  Pune: {
    connectivity: "Direct daily flights from Pune (PNQ) to Jaipur (JAI) and convenient connections to Udaipur & Jodhpur.",
    pickup: "Jaipur / Udaipur Airport pickup with private AC Sedan, Innova or Tempo Traveller",
  },
  Hyderabad: {
    connectivity: "Daily non-stop 2.5-hr flights from HYD to Jaipur (JAI) and Udaipur (UDR).",
    pickup: "Airport pickup at Jaipur or Udaipur with seamless hotel check-in",
  },
  Kolkata: {
    connectivity: "Direct daily flights from CCU to Jaipur (JAI) and direct superfast trains to Jaipur & Jodhpur.",
    pickup: "Jaipur Airport / Junction pickup with verified Rajasthan tour driver",
  },
  Chennai: {
    connectivity: "Direct daily flights from MAA to Jaipur (JAI) and convenient morning connections to Udaipur.",
    pickup: "Jaipur Airport pickup with complete Rajasthan sightseeing cab",
  },
  Surat: {
    connectivity: "Overnight trains and direct NH48 highway access to Udaipur (7 hrs), Mount Abu (6.5 hrs) & Jaipur.",
    pickup: "Udaipur / Abu Road / Jaipur station pickup or doorstep AC cab from Surat",
  },
  Indore: {
    connectivity: "Direct flights from IDR to Jaipur & Udaipur, plus overnight Indore–Jaipur Superfast Express.",
    pickup: "Jaipur / Udaipur Airport or Railway Station pickup",
  },
  Chandigarh: {
    connectivity: "Direct flights to Jaipur (1 hr), overnight trains, or private AC cab via NH152D Trans-Haryana Expressway.",
    pickup: "Jaipur Airport / Station pickup or direct Chandigarh cab",
  },
  Lucknow: {
    connectivity: "Direct 1.5-hr flights from LKO to Jaipur and overnight Marudhar / Jaipur Express trains.",
    pickup: "Jaipur Airport / Railway Station pickup",
  },
};

const CIRCUIT_TEMPLATES = {
  grand7d: {
    suffix: "grand-rajasthan-7-day-tour",
    name: "7-Day Grand Rajasthan Tour (Jaipur, Jodhpur, Jaisalmer & Udaipur)",
    shortName: "Rajasthan 7-Day Grand Tour",
    duration: "7 Days / 6 Nights",
    cities: "Jaipur • Jodhpur • Jaisalmer (Sam Sand Dunes) • Udaipur",
    basePrice: 19999,
    days: [
      "Day 1: Arrival in Jaipur — City Palace, Jantar Mantar, Hawa Mahal & Johari Bazaar.",
      "Day 2: Jaipur Forts — Amber Fort sunrise, Jal Mahal, Jaigarh & Nahargarh Fort sunset.",
      "Day 3: Jaipur to Jodhpur (via Pushkar Brahma Temple) — Clock Tower & Blue City walk.",
      "Day 4: Jodhpur Mehrangarh Fort & Jaswant Thada → Drive to Jaisalmer Golden City.",
      "Day 5: Jaisalmer Fort, Patwon Ki Haveli & Evening Sam Sand Dunes Luxury Desert Camp (Camel + Folk Dance).",
      "Day 6: Drive to Udaipur (via Ranakpur Jain Temple) — Evening Lake Pichola boat ride.",
      "Day 7: Udaipur City Palace, Jagdish Temple & Saheliyon Ki Bari → Airport/Station Drop.",
    ],
  },
  royal5d: {
    suffix: "rajasthan-5-day-tour",
    name: "5-Day Royal Rajasthan Circuit (Jaipur, Jodhpur & Udaipur)",
    shortName: "Rajasthan 5-Day Tour",
    duration: "5 Days / 4 Nights",
    cities: "Jaipur • Jodhpur • Udaipur",
    basePrice: 13999,
    days: [
      "Day 1: Arrival in Jaipur — Hawa Mahal, City Palace, Jantar Mantar & local markets.",
      "Day 2: Amber Fort, Panna Meena Ka Kund, Jal Mahal & Nahargarh Fort sunset.",
      "Day 3: Drive to Jodhpur — Mehrangarh Fort, Jaswant Thada & Blue City heritage walk.",
      "Day 4: Jodhpur to Udaipur via Ranakpur Jain Temple — Evening Lake Pichola sunset boat ride.",
      "Day 5: Udaipur City Palace, Fateh Sagar Lake & Airport/Station drop.",
    ],
  },
  ranthambore3d: {
    suffix: "ranthambore-jaipur-3-day-tour",
    name: "3-Day Jaipur & Ranthambore Tiger Safari Combo",
    shortName: "Ranthambore + Jaipur 3-Day Combo",
    duration: "3 Days / 2 Nights",
    cities: "Jaipur • Ranthambore National Park",
    basePrice: 7499,
    days: [
      "Day 1: Arrival in Jaipur — Amber Fort, Jal Mahal, Hawa Mahal & City Palace.",
      "Day 2: Drive to Ranthambore (3.5 hrs) — Afternoon Tiger Safari (Zones 1–10) & Jungle Resort stay.",
      "Day 3: Morning Ranthambore Safari + Ranthambore Fort visit → Drop back to Jaipur / Sawai Madhopur.",
    ],
  },
  jaisalmer4d: {
    suffix: "jaisalmer-desert-camp-tour",
    name: "4-Day Jaisalmer Desert Safari & Jodhpur Tour",
    shortName: "Jaisalmer Desert Camp & Jodhpur",
    duration: "4 Days / 3 Nights",
    cities: "Jodhpur • Jaisalmer • Sam Sand Dunes",
    basePrice: 9499,
    days: [
      "Day 1: Arrival in Jodhpur — Mehrangarh Fort, Umaid Bhawan & Clock Tower market.",
      "Day 2: Drive to Jaisalmer — Golden Fort (Sonar Quila), Patwon Ki Haveli & Gadisar Lake.",
      "Day 3: Kuldhara Village & Sam Sand Dunes Luxury Swiss Tent — Camel Safari, Jeep Bashing & Cultural Gala.",
      "Day 4: Desert sunrise breakfast → Drop to Jaisalmer / Jodhpur Airport or Station.",
    ],
  },
  udaipur3d: {
    suffix: "udaipur-mount-abu-tour",
    name: "3-Day Udaipur Lakes & Kumbhalgarh / Mount Abu Tour",
    shortName: "Udaipur & Kumbhalgarh 3-Day Tour",
    duration: "3 Days / 2 Nights",
    cities: "Udaipur • Kumbhalgarh / Mount Abu",
    basePrice: 8499,
    days: [
      "Day 1: Arrival in Udaipur — City Palace, Jagdish Temple, Bagore Ki Haveli & Lake Pichola boat ride.",
      "Day 2: Excursion to Kumbhalgarh Fort (Great Wall of India) & Ranakpur / Sajjangarh sunset.",
      "Day 3: Fateh Sagar Lake, Saheliyon Ki Bari & local handicraft shopping → Departure drop.",
    ],
  },
  jaipur2d: {
    suffix: "jaipur-2-day-weekend-package",
    name: "2-Day Jaipur Royal Heritage Weekend Package",
    shortName: "Jaipur 2-Day Package",
    duration: "2 Days / 1 Night",
    cities: "Jaipur (Pink City)",
    basePrice: 4999,
    days: [
      "Day 1: Arrival in Jaipur — Amber Fort, Panna Meena Ka Kund, Jal Mahal & Nahargarh sunset.",
      "Day 2: Hawa Mahal, City Palace, Jantar Mantar, Albert Hall & Bapu Bazaar → Departure drop.",
    ],
  },
};

const PAIRS = [
  ["Delhi", "ranthambore3d"],
  ["Delhi", "jaipur2d"],
  ["Delhi", "royal5d"],
  ["Delhi", "jaisalmer4d"],
  ["Delhi", "udaipur3d"],
  ["Delhi", "grand7d"],
  ["Mumbai", "grand7d"],
  ["Mumbai", "royal5d"],
  ["Mumbai", "ranthambore3d"],
  ["Mumbai", "jaisalmer4d"],
  ["Mumbai", "udaipur3d"],
  ["Bangalore", "grand7d"],
  ["Bangalore", "royal5d"],
  ["Bangalore", "ranthambore3d"],
  ["Bangalore", "jaisalmer4d"],
  ["Ahmedabad", "udaipur3d"],
  ["Ahmedabad", "royal5d"],
  ["Ahmedabad", "jaisalmer4d"],
  ["Ahmedabad", "grand7d"],
  ["Pune", "grand7d"],
  ["Pune", "royal5d"],
  ["Pune", "jaisalmer4d"],
  ["Hyderabad", "grand7d"],
  ["Hyderabad", "royal5d"],
  ["Hyderabad", "ranthambore3d"],
  ["Kolkata", "grand7d"],
  ["Kolkata", "royal5d"],
  ["Chennai", "grand7d"],
  ["Chennai", "royal5d"],
  ["Surat", "udaipur3d"],
  ["Indore", "ranthambore3d"],
  ["Chandigarh", "ranthambore3d"],
  ["Lucknow", "royal5d"],
];

export const ORIGIN_PACKAGES = PAIRS.map(([origin, templateKey]) => {
  const hub = ORIGIN_HUBS[origin];
  const tpl = CIRCUIT_TEMPLATES[templateKey];
  const slug = `${tpl.suffix}-from-${origin.toLowerCase()}`;
  return {
    slug,
    origin,
    templateKey,
    title: `${tpl.shortName} from ${origin}`,
    fullName: `${tpl.name} from ${origin}`,
    duration: tpl.duration,
    cities: tpl.cities,
    basePrice: tpl.basePrice,
    heritagePrice: tpl.basePrice + 4500,
    luxuryPrice: tpl.basePrice + 11000,
    connectivity: hub.connectivity,
    pickup: hub.pickup,
    days: tpl.days,
  };
});

export const ORIGIN_PACKAGES_BY_SLUG = Object.fromEntries(
  ORIGIN_PACKAGES.map((p) => [p.slug, p])
);

