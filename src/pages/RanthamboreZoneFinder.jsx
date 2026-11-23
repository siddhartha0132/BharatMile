import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Compass, Phone, CheckCircle, ArrowRight } from "lucide-react";
import { trackWhatsAppClick, trackToolUsage } from "../utils/analytics";

const WHATSAPP = "919636974688";

const ZONE_RECS = {
  tiger: {
    zones: "Zone 3 (Padam Talao), Zone 4 (Malik Talao) & Zone 2",
    why: "Highest historical tiger sighting probability around Ranthambore's three iconic lakes and watering holes.",
    tip: "Book 30–60 days ahead in winter; morning shifts offer crisp light and fresh pugmarks.",
  },
  photography: {
    zones: "Zone 3 (Padam Talao & Jogi Mahal) & Zone 5 (Kachida Valley)",
    why: "Dramatic fort-lake reflections, sambar deer in water, crocodiles, and open meadow tiger backdrops.",
    tip: "Choose a private 6-seater Gypsy so you can position freely for 200–600mm wildlife lenses.",
  },
  family: {
    zones: "Zone 2, Zone 3 & Zone 6 (Kundal)",
    why: "Smooth tracks, rich wildlife variety (spotted deer, peacocks, langurs, tigers), and comfortable 3.5-hour rides for kids.",
    tip: "20-seater Canter seats start at ₹1,400/person; private Gypsy gives maximum comfort for families with young children.",
  },
  lastminute: {
    zones: "Zone 6 (Kundal), Zone 7, Zone 8 & Zone 10",
    why: "Buffer & outer zones often have last-minute availability and strong tiger movement from core territories.",
    tip: "Message our Jaipur desk — we check live Rajasthan Forest Department cancellations & Tatkal slots.",
  },
};

export default function RanthamboreZoneFinder() {
  const [priority, setPriority] = useState("tiger");
  const [vehicle, setVehicle] = useState("canter");
  const [nationality, setNationality] = useState("indian");
  const [guests, setGuests] = useState(4);
  const [month, setMonth] = useState("November–December");

  const rec = ZONE_RECS[priority];
  const canterPerSeat = nationality === "indian" ? 1400 : 2800;
  const gypsyTotal = nationality === "indian" ? 25000 : 32000;
  const estimatedCost = vehicle === "canter" ? canterPerSeat * guests : gypsyTotal;

  const handleCheckAvailability = () => {
    trackWhatsAppClick("ranthambore_zone_finder", `${priority}:${vehicle}:${nationality}`);
    const msg = `Hi BharatMile! 🐯 I used your Ranthambore Zone Finder:\n• *Priority:* ${priority}\n• *Recommended Zones:* ${rec.zones}\n• *Vehicle:* ${vehicle === "canter" ? `Canter (${guests} seats)` : "Private 6-Seater Gypsy"}\n• *Nationality:* ${nationality}\n• *Month:* ${month}\n• *Est. Cost:* ₹${estimatedCost.toLocaleString("en-IN")}\n\nPlease check live permit availability!`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-6 py-10 text-gray-800">
      <Helmet>
        <title>Ranthambore Safari Zone Finder &amp; Permit Price Calculator (Zones 1–10) | BharatMile</title>
        <meta
          name="description"
          content="Find the best Ranthambore safari zone (Zones 1–10) for your month, group & budget. Compare Indian vs Foreigner Gypsy and Canter permit costs instantly."
        />
      </Helmet>

      <nav className="text-sm text-gray-600 mb-5 flex gap-1.5" aria-label="Breadcrumb">
        <Link to="/" className="hover:underline">Home</Link> ›
        <Link to="/ranthambore-safari-tours" className="hover:underline">Ranthambore Safari</Link> ›
        <span className="font-semibold text-gray-900">Zone Finder &amp; Cost Tool</span>
      </nav>

      <header className="mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#a8523b]">
          <Compass size={14} /> Free Ranthambore Safari Planner
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
          Ranthambore Safari Zone Finder &amp; Permit Calculator (Zones 1–10)
        </h1>
        <p className="mt-2 text-gray-600 max-w-2xl">
          Not sure whether to book Zone 3, Zone 4, or Zone 6 — or whether Gypsy or Canter fits your budget? Select your
          preferences below for an instant recommendation.
        </p>
      </header>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 rounded-2xl border border-[#e5d9c8] bg-white p-5 sm:p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
              1. What is your top priority?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "tiger", label: "🐯 Highest Tiger Sightings" },
                { id: "photography", label: "📷 Lake & Fort Photography" },
                { id: "family", label: "👨‍👩‍👧‍👦 Family & Kids Comfort" },
                { id: "lastminute", label: "⚡ Last-Minute Availability" },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPriority(p.id);
                    trackToolUsage("ranthambore_zone_finder", p.id);
                  }}
                  className={`p-3 rounded-xl text-left text-xs sm:text-sm font-bold border cursor-pointer transition ${
                    priority === p.id
                      ? "bg-[#a8523b] text-white border-[#a8523b]"
                      : "bg-[#faf6f0] text-gray-800 border-[#e5d9c8]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rf-vehicle" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                2. Safari Vehicle
              </label>
              <select
                id="rf-vehicle"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-semibold"
              >
                <option value="canter">20-Seater Canter (Per Seat)</option>
                <option value="gypsy">Private 6-Seater Gypsy (Full Jeep)</option>
              </select>
            </div>

            <div>
              <label htmlFor="rf-nat" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                3. Visitor Category
              </label>
              <select
                id="rf-nat"
                value={nationality}
                onChange={(e) => setNationality(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-semibold"
              >
                <option value="indian">Indian National</option>
                <option value="foreigner">Foreign National</option>
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rf-guests" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                4. Guests: <span className="text-[#a8523b]">{guests}</span>
              </label>
              <input
                id="rf-guests"
                type="range"
                min="1"
                max="10"
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full accent-[#a8523b]"
              />
            </div>

            <div>
              <label htmlFor="rf-month" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                5. Safari Month
              </label>
              <select
                id="rf-month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-semibold"
              >
                <option>November–December</option>
                <option>January–February</option>
                <option>March–April</option>
                <option>May–June (Peak Summer)</option>
              </select>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-2 rounded-2xl bg-[#1c1c1e] text-white p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#e8c56b]">
              Best Zone Match For You
            </span>
            <h2 className="text-xl font-bold mt-2 text-white">{rec.zones}</h2>
            <p className="text-sm text-gray-200 mt-2 leading-relaxed">{rec.why}</p>
            <p className="text-xs text-[#e8c56b] mt-3 font-medium">Pro Tip: {rec.tip}</p>

            <div className="mt-5 pt-4 border-t border-white/15">
              <div className="text-xs text-gray-300">Estimated Safari Cost</div>
              <div className="text-3xl font-extrabold mt-0.5">
                ₹{estimatedCost.toLocaleString("en-IN")}
              </div>
              <div className="text-xs text-gray-300 mt-1 flex items-center gap-1.5">
                <CheckCircle size={13} className="text-[#e8c56b]" /> Includes Forest Permit, Vehicle &amp; Naturalist Guide
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCheckAvailability}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-bold py-3.5 px-4 rounded-xl cursor-pointer text-sm"
          >
            <Phone size={15} /> Check Live Zone Permit on WhatsApp
          </button>
        </aside>
      </div>

      <div className="mt-10 grid sm:grid-cols-3 gap-3 text-sm">
        <Link to="/ranthambore-safari-tours" className="rounded-xl border border-gray-200 bg-white p-4 font-bold text-[#a8523b] flex items-center justify-between hover:border-[#a8523b]">
          <span>Ranthambore Safari Packages</span> <ArrowRight size={14} />
        </Link>
        <Link to="/blogs/ranthambore-safari-zones-guide" className="rounded-xl border border-gray-200 bg-white p-4 font-bold text-[#a8523b] flex items-center justify-between hover:border-[#a8523b]">
          <span>Full Zones 1–10 Guide</span> <ArrowRight size={14} />
        </Link>
        <Link to="/tools/rajasthan-trip-cost-calculator" className="rounded-xl border border-gray-200 bg-white p-4 font-bold text-[#a8523b] flex items-center justify-between hover:border-[#a8523b]">
          <span>Rajasthan Budget Calculator</span> <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

