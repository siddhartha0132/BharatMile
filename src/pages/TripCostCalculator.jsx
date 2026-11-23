import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Calculator, Phone, Share2, CheckCircle, ArrowRight } from "lucide-react";
import { trackWhatsAppClick, trackToolUsage } from "../utils/analytics";

const WHATSAPP = "919636974688";

const CITIES = [
  { id: "Jaipur", extraKm: 120, addOn: 0, label: "Jaipur (Pink City)" },
  { id: "Ranthambore", extraKm: 190, addOn: 1400, label: "Ranthambore Tiger Safari" },
  { id: "Udaipur", extraKm: 390, addOn: 600, label: "Udaipur (Lakes)" },
  { id: "Jodhpur", extraKm: 335, addOn: 500, label: "Jodhpur (Blue City)" },
  { id: "Jaisalmer", extraKm: 550, addOn: 2200, label: "Jaisalmer + Desert Camp" },
  { id: "Pushkar", extraKm: 145, addOn: 0, label: "Pushkar & Ajmer" },
  { id: "Mount Abu", extraKm: 300, addOn: 500, label: "Mount Abu" },
  { id: "Jawai", extraKm: 280, addOn: 2800, label: "Jawai Leopard Safari" },
];

const HOTEL_TIERS = {
  budget: { label: "3★ Verified Family Hotels", perRoomNight: 2600 },
  heritage: { label: "4★ Heritage Haveli & Camp", perRoomNight: 5200 },
  luxury: { label: "5★ Royal Palace & Luxury Resorts", perRoomNight: 11500 },
};

const CAB_TYPES = {
  sedan: { label: "AC Sedan (Dzire / Etios)", maxPax: 4, perDay: 3000 },
  suv: { label: "AC SUV (Ertiga / Carens)", maxPax: 6, perDay: 4200 },
  innova: { label: "Innova Crysta (Premium)", maxPax: 7, perDay: 5200 },
  tempo: { label: "12-Seater Tempo Traveller", maxPax: 12, perDay: 7200 },
};

export default function TripCostCalculator() {
  const [selectedCities, setSelectedCities] = useState(["Jaipur", "Ranthambore", "Udaipur"]);
  const [days, setDays] = useState(5);
  const [travellers, setTravellers] = useState(4);
  const [hotelTier, setHotelTier] = useState("budget");
  const [cabType, setCabType] = useState("suv");
  const [month, setMonth] = useState("November–December (Peak Winter)");

  const toggleCity = (id) => {
    setSelectedCities((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((c) => c !== id) : prev) : [...prev, id]
    );
    trackToolUsage("rajasthan_budget_calculator", `toggle_city:${id}`);
  };

  const nights = Math.max(1, days - 1);
  const rooms = Math.max(1, Math.ceil(travellers / 2));
  const hotelCost = rooms * nights * HOTEL_TIERS[hotelTier].perRoomNight;
  const cabCount = Math.max(1, Math.ceil(travellers / CAB_TYPES[cabType].maxPax));
  const cabCost = cabCount * days * CAB_TYPES[cabType].perDay;
  const activitiesCost = selectedCities.reduce((sum, id) => {
    const c = CITIES.find((x) => x.id === id);
    return sum + (c ? c.addOn * travellers : 0);
  }, 0);

  const totalCost = Math.round((hotelCost + cabCost + activitiesCost) / 100) * 100;
  const perPerson = Math.round(totalCost / travellers / 50) * 50;

  const summaryText = `Hi BharatMile! 🧮 I used your Rajasthan Trip Cost Calculator:\n• *Cities:* ${selectedCities.join(", ")}\n• *Duration:* ${days} Days / ${nights} Nights (${month})\n• *Travellers:* ${travellers} Guests (${rooms} Rooms)\n• *Stay:* ${HOTEL_TIERS[hotelTier].label}\n• *Vehicle:* ${cabCount}× ${CAB_TYPES[cabType].label}\n• *Estimated Budget:* ₹${perPerson.toLocaleString("en-IN")}/person (Total ~₹${totalCost.toLocaleString("en-IN")})\n\nPlease share the exact itinerary & best locked-in quote!`;

  const handleLockQuote = () => {
    trackWhatsAppClick("trip_cost_calculator", `${days}D-${selectedCities.length}cities-${travellers}pax`);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(summaryText)}`, "_blank", "noopener,noreferrer");
  };

  const handleShare = () => {
    trackToolUsage("trip_cost_calculator_share", `${days}D-${perPerson}`);
    const shareMsg = `Check out our ${days}-day Rajasthan trip plan (${selectedCities.join(" → ")}) — estimated ₹${perPerson.toLocaleString("en-IN")}/person! Calculate yours: https://bharatmile.com/tools/rajasthan-trip-cost-calculator`;
    window.open(`https://wa.me/?text=${encodeURIComponent(shareMsg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-6 py-10 text-gray-800">
      <Helmet>
        <title>Rajasthan Trip Cost Calculator 2026–27 — Free Budget &amp; Itinerary Estimator | BharatMile</title>
        <meta
          name="description"
          content="Calculate your exact Rajasthan trip budget in 30 seconds. Select Jaipur, Udaipur, Jaisalmer, Ranthambore & Jodhpur, days, hotels & AC cab to get instant per-person cost."
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Rajasthan Trip Cost & Budget Calculator",
            url: "https://bharatmile.com/tools/rajasthan-trip-cost-calculator",
            applicationCategory: "TravelApplication",
            operatingSystem: "All",
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          })}
        </script>
      </Helmet>

      <nav className="text-sm text-gray-600 mb-5 flex gap-1.5" aria-label="Breadcrumb">
        <Link to="/" className="hover:underline">Home</Link> ›
        <span className="font-semibold text-gray-900">Rajasthan Trip Cost Calculator</span>
      </nav>

      <header className="mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#a8523b]">
          <Calculator size={14} /> Free Interactive Travel Tool
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
          Rajasthan Trip Cost &amp; Budget Calculator (2026–27)
        </h1>
        <p className="mt-2 text-gray-600 max-w-2xl">
          Plan your Rajasthan winter holiday budget in seconds. Pick your cities, days, hotel category &amp; AC cab to
          see an instant per-person and total cost breakdown.
        </p>
      </header>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Controls */}
        <div className="lg:col-span-3 rounded-2xl border border-[#e5d9c8] bg-white p-5 sm:p-6 space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2.5">
              1. Select Rajasthan Cities ({selectedCities.length} selected)
            </label>
            <div className="flex flex-wrap gap-2">
              {CITIES.map((c) => {
                const active = selectedCities.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleCity(c.id)}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer transition ${
                      active
                        ? "bg-[#a8523b] text-white border-[#a8523b]"
                        : "bg-[#faf6f0] text-gray-800 border-[#e5d9c8] hover:border-[#a8523b]"
                    }`}
                  >
                    {active ? "✓ " : "+ "}
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="calc-days" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                2. Trip Duration: <span className="text-[#a8523b]">{days} Days / {nights} Nights</span>
              </label>
              <input
                id="calc-days"
                type="range"
                min="2"
                max="12"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-[#a8523b]"
              />
            </div>

            <div>
              <label htmlFor="calc-pax" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                3. Travellers: <span className="text-[#a8523b]">{travellers} Guests ({rooms} Rooms)</span>
              </label>
              <input
                id="calc-pax"
                type="range"
                min="1"
                max="15"
                value={travellers}
                onChange={(e) => setTravellers(Number(e.target.value))}
                className="w-full accent-[#a8523b]"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="calc-hotel" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                4. Hotel Category
              </label>
              <select
                id="calc-hotel"
                value={hotelTier}
                onChange={(e) => setHotelTier(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-semibold"
              >
                {Object.entries(HOTEL_TIERS).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="calc-cab" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                5. Private AC Vehicle
              </label>
              <select
                id="calc-cab"
                value={cabType}
                onChange={(e) => setCabType(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-semibold"
              >
                {Object.entries(CAB_TYPES).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="calc-month" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
              6. Travel Season
            </label>
            <select
              id="calc-month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-semibold"
            >
              <option>November–December (Peak Winter)</option>
              <option>January–February (Winter)</option>
              <option>March–April (Spring)</option>
              <option>July–October (Monsoon / Festive)</option>
            </select>
          </div>
        </div>

        {/* Live Estimate Card */}
        <aside className="lg:col-span-2 rounded-2xl bg-[#1c1c1e] text-white p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#e8c56b]">
              Live Estimated Budget
            </span>
            <div className="mt-2 text-3xl sm:text-4xl font-extrabold">
              ₹{perPerson.toLocaleString("en-IN")}
              <span className="text-sm font-normal text-gray-300"> / person</span>
            </div>
            <div className="text-sm text-gray-300 mt-1">
              Total Group Estimate: <strong className="text-white">₹{totalCost.toLocaleString("en-IN")}</strong>
            </div>

            <div className="mt-5 pt-4 border-t border-white/15 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-300">Hotels ({rooms} rooms × {nights}N)</span>
                <span className="font-bold">₹{hotelCost.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Private AC Cab ({cabCount}× × {days}D)</span>
                <span className="font-bold">₹{cabCost.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Safaris / Desert Camp Add-ons</span>
                <span className="font-bold">₹{activitiesCost.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <ul className="mt-5 space-y-1.5 text-xs text-gray-200">
              <li className="flex items-center gap-1.5"><CheckCircle size={13} className="text-[#e8c56b]" /> Daily breakfast &amp; sightseeing driver included</li>
              <li className="flex items-center gap-1.5"><CheckCircle size={13} className="text-[#e8c56b]" /> Direct Jaipur operator pricing (no OTA commission)</li>
            </ul>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={handleLockQuote}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-bold py-3.5 px-4 rounded-xl cursor-pointer text-sm"
            >
              <Phone size={15} /> Get Exact Quote on WhatsApp
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold py-2.5 px-4 rounded-xl cursor-pointer text-xs border border-white/20"
            >
              <Share2 size={14} /> Share Budget With Friends / Family
            </button>
          </div>
        </aside>
      </div>

      {/* Related Links */}
      <div className="mt-10 grid sm:grid-cols-3 gap-3 text-sm">
        <Link to="/tools/ranthambore-zone-finder" className="rounded-xl border border-gray-200 bg-white p-4 font-bold text-[#a8523b] flex items-center justify-between hover:border-[#a8523b]">
          <span>Ranthambore Zone Finder</span> <ArrowRight size={14} />
        </Link>
        <Link to="/routes" className="rounded-xl border border-gray-200 bg-white p-4 font-bold text-[#a8523b] flex items-center justify-between hover:border-[#a8523b]">
          <span>Check 60+ Intercity Cab Fares</span> <ArrowRight size={14} />
        </Link>
        <Link to="/packages" className="rounded-xl border border-gray-200 bg-white p-4 font-bold text-[#a8523b] flex items-center justify-between hover:border-[#a8523b]">
          <span>Tours by Departure City</span> <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

