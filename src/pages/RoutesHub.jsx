import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Search, ArrowRight, Car } from "lucide-react";
import { ROUTES_DATA } from "../data/routesData";

export default function RoutesHub() {
  const [query, setQuery] = useState("");
  const [originFilter, setOriginFilter] = useState("All");

  const origins = useMemo(
    () => ["All", ...Array.from(new Set(ROUTES_DATA.map((r) => r.origin)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ROUTES_DATA.filter((r) => {
      if (originFilter !== "All" && r.origin !== originFilter) return false;
      if (!q) return true;
      return (
        r.origin.toLowerCase().includes(q) ||
        r.destination.toLowerCase().includes(q) ||
        r.highway.toLowerCase().includes(q)
      );
    });
  }, [query, originFilter]);

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-10 text-gray-800">
      <Helmet>
        <title>90+ India Outstation Cab Fares — Rajasthan, Shimla/Manali, Uttarakhand &amp; Gujarat | BharatMile</title>
        <meta
          name="description"
          content="Check live AC cab fares, road distances & drive times across 90+ routes in Rajasthan, Himachal (Shimla, Manali), Uttarakhand (Nainital, Mussoorie, Rishikesh, Auli) & Gujarat (Dwarka, Somnath, Rann of Kutch)."
        />
      </Helmet>

      <header className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#a8523b]">
          Rajasthan • Himachal • Uttarakhand • Gujarat Taxi Directory
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
          Outstation Intercity Cab Fares &amp; Distance Guide ({ROUTES_DATA.length} Routes)
        </h1>
        <p className="mt-2 text-gray-600 max-w-2xl">
          Compare transparent one-way &amp; round-trip fares for Dzire Sedan, Ertiga SUV, Innova Crysta &amp; Tempo
          Traveller. Tap any route to calculate your exact fare and book on WhatsApp.
        </p>
      </header>

      {/* Search + Origin Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city (e.g. Ranthambore, Udaipur, Khatu Shyam, Jaisalmer)..."
            aria-label="Search cab routes"
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 bg-white text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-7">
        {origins.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setOriginFilter(o)}
            className={`px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer transition ${
              originFilter === o
                ? "bg-[#a8523b] text-white border-[#a8523b]"
                : "bg-white text-gray-700 border-gray-300 hover:border-[#a8523b]"
            }`}
          >
            {o === "All" ? `All Origins (${ROUTES_DATA.length})` : `From ${o}`}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((r) => (
          <Link
            key={r.slug}
            to={`/routes/${r.slug}`}
            className="block rounded-xl border border-[#e5d9c8] bg-white p-4 hover:border-[#a8523b] hover:shadow-md transition"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[#a8523b] mb-1">
              <span className="inline-flex items-center gap-1"><Car size={13} /> {r.distanceKm} km • {r.durationHrs}</span>
            </div>
            <h2 className="text-base font-bold text-gray-900">
              {r.origin} to {r.destination} Cab
            </h2>
            <p className="text-xs text-gray-600 mt-1 line-clamp-1">Via {r.highway}</p>
            <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-sm">
              <span className="font-extrabold text-gray-900">From ₹{r.fares.sedan.oneWay.toLocaleString("en-IN")}</span>
              <span className="text-[#a8523b] font-semibold inline-flex items-center gap-1 text-xs">
                Fare Details <ArrowRight size={12} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

