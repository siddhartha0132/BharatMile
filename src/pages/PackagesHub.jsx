import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ArrowRight, MapPin, Clock, Search } from "lucide-react";
import { ORIGIN_PACKAGES } from "../data/originPackagesData";

const STATE_TABS = [
  { id: "All", label: "All States" },
  { id: "Rajasthan", label: "Rajasthan (Forts & Safari)" },
  { id: "Himachal", label: "Himachal (Shimla & Manali)" },
  { id: "Uttarakhand", label: "Uttarakhand (Auli, Nainital & Corbett)" },
  { id: "Gujarat", label: "Gujarat (Rann Utsav, Gir & Dwarka)" },
];

export default function PackagesHub() {
  const [stateFilter, setStateFilter] = useState("All");
  const [city, setCity] = useState("All");
  const [theme, setTheme] = useState("All");
  const [query, setQuery] = useState("");

  const origins = useMemo(
    () => ["All", ...Array.from(new Set(ORIGIN_PACKAGES.map((p) => p.origin)))],
    []
  );

  const themes = useMemo(
    () => ["All", ...Array.from(new Set(ORIGIN_PACKAGES.map((p) => p.category)))],
    []
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ORIGIN_PACKAGES.filter((p) => {
      if (stateFilter !== "All" && p.state !== stateFilter) return false;
      if (city !== "All" && p.origin !== city) return false;
      if (theme !== "All" && p.category !== theme) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.cities.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [stateFilter, city, theme, query]);

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 py-10 text-gray-800">
      <Helmet>
        <title>175+ India Winter Tour Packages — Rajasthan, Himachal (Shimla/Manali), Uttarakhand &amp; Gujarat | BharatMile</title>
        <meta
          name="description"
          content="Explore 175+ curated winter tour packages across Rajasthan, Himachal (Shimla, Manali, Kasol), Uttarakhand (Auli, Nainital, Mussoorie, Corbett) & Gujarat (Rann Utsav, Gir, Dwarka, Somnath)."
        />
      </Helmet>

      <header className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#a8523b]">
          Rajasthan • Himachal • Uttarakhand • Gujarat
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">
          India Winter Tour Packages From Your City ({ORIGIN_PACKAGES.length} Plans)
        </h1>
        <p className="mt-2 text-gray-600 max-w-2xl">
          Filter by destination state, trip theme (Snowfall, Honeymoon, Wildlife Safari, Rann Utsav, Spiritual), or
          departure city to compare prices and get an instant WhatsApp quote.
        </p>
      </header>

      {/* State Tabs */}
      <div className="flex flex-wrap gap-2 mb-5">
        {STATE_TABS.map((st) => {
          const count =
            st.id === "All"
              ? ORIGIN_PACKAGES.length
              : ORIGIN_PACKAGES.filter((p) => p.state === st.id).length;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => setStateFilter(st.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border cursor-pointer transition ${
                stateFilter === st.id
                  ? "bg-[#a8523b] text-white border-[#a8523b] shadow-sm"
                  : "bg-white text-gray-800 border-[#e5d9c8] hover:border-[#a8523b]"
              }`}
            >
              {st.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Shimla, Manali, Auli, Nainital, Rann Utsav, Gir, Dwarka, Honeymoon, Delhi, Mumbai..."
          aria-label="Search tour packages"
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 bg-white text-sm"
        />
      </div>

      {/* Theme Filter */}
      <div className="flex flex-wrap gap-2 mb-3">
        {themes.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTheme(t)}
            className={`px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer transition ${
              theme === t
                ? "bg-[#1c1c1e] text-[#e8c56b] border-[#1c1c1e]"
                : "bg-[#faf6f0] text-gray-800 border-[#e5d9c8] hover:border-[#a8523b]"
            }`}
          >
            {t === "All" ? "All Themes" : t}
          </button>
        ))}
      </div>

      {/* Departure City Filter */}
      <div className="flex flex-wrap gap-2 mb-7">
        {origins.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setCity(o)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition ${
              city === o
                ? "bg-[#a8523b] text-white border-[#a8523b]"
                : "bg-white text-gray-700 border-gray-300 hover:border-[#a8523b]"
            }`}
          >
            {o === "All" ? `All Cities (${ORIGIN_PACKAGES.length})` : `From ${o}`}
          </button>
        ))}
      </div>

      <p className="text-xs font-semibold text-gray-600 mb-4">
        Showing {visible.length} of {ORIGIN_PACKAGES.length} packages
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((p) => (
          <Link
            key={p.slug}
            to={`/packages/${p.slug}`}
            className="block rounded-xl border border-[#e5d9c8] bg-white p-5 hover:border-[#a8523b] hover:shadow-md transition"
          >
            <div className="flex items-center justify-between text-xs font-bold text-[#a8523b] mb-1.5">
              <span>{p.state} • From {p.origin}</span>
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
