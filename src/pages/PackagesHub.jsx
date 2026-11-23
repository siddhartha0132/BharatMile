import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { ORIGIN_PACKAGES } from "../data/originPackagesData";

export default function PackagesHub() {
  const [city, setCity] = useState("All");
  const origins = useMemo(
    () => ["All", ...Array.from(new Set(ORIGIN_PACKAGES.map((p) => p.origin)))],
    []
  );

  const visible = useMemo(
    () => (city === "All" ? ORIGIN_PACKAGES : ORIGIN_PACKAGES.filter((p) => p.origin === city)),
    [city]
  );

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-10 text-gray-800">
      <Helmet>
        <title>Rajasthan Tour Packages by Departure City — Delhi, Mumbai, Bangalore &amp; More | BharatMile</title>
        <meta
          name="description"
          content="Explore 30+ Rajasthan winter tour packages tailored by departure city: Delhi, Mumbai, Bangalore, Ahmedabad, Pune, Hyderabad, Kolkata & Chennai. Private AC cabs & verified hotels."
        />
      </Helmet>

      <header className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#a8523b]">
          Rajasthan Holidays by Departure City
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
          Rajasthan Tour Packages From Your City ({ORIGIN_PACKAGES.length} Plans)
        </h1>
        <p className="mt-2 text-gray-600 max-w-2xl">
          Pick your departure city to see train/flight connectivity, arrival pickup details, transparent hotel tiers,
          and day-by-day Rajasthan itineraries.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-7">
        {origins.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setCity(o)}
            className={`px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer transition ${
              city === o
                ? "bg-[#a8523b] text-white border-[#a8523b]"
                : "bg-white text-gray-700 border-gray-300 hover:border-[#a8523b]"
            }`}
          >
            {o === "All" ? `All Cities (${ORIGIN_PACKAGES.length})` : `From ${o}`}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((p) => (
          <Link
            key={p.slug}
            to={`/packages/${p.slug}`}
            className="block rounded-xl border border-[#e5d9c8] bg-white p-5 hover:border-[#a8523b] hover:shadow-md transition"
          >
            <div className="flex items-center justify-between text-xs font-bold text-[#a8523b] mb-1.5">
              <span>From {p.origin}</span>
              <span className="inline-flex items-center gap-1"><Clock size={12} /> {p.duration}</span>
            </div>
            <h2 className="text-base font-bold text-gray-900 leading-snug">{p.title}</h2>
            <p className="text-xs text-gray-600 mt-1.5 flex items-center gap-1">
              <MapPin size={12} className="shrink-0" /> {p.cities}
            </p>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-base font-extrabold text-gray-900">
                ₹{p.basePrice.toLocaleString("en-IN")}
                <span className="text-xs font-normal text-gray-600"> /person</span>
              </span>
              <span className="text-[#a8523b] font-semibold inline-flex items-center gap-1 text-xs">
                View Plan <ArrowRight size={12} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

