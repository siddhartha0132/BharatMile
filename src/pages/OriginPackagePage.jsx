import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { MapPin, Clock, Phone, CheckCircle, ArrowRight, Train, ShieldCheck, Users } from "lucide-react";
import { ORIGIN_PACKAGES, ORIGIN_PACKAGES_BY_SLUG } from "../data/originPackagesData";
import { trackWhatsAppClick, trackToolUsage } from "../utils/analytics";
import NotFound from "./NotFound";

const WHATSAPP = "919636974688";

export default function OriginPackagePage({ packageSlug }) {
  const params = useParams();
  const slug = packageSlug || params.slug;
  const pkg = ORIGIN_PACKAGES_BY_SLUG[slug];

  const [tier, setTier] = useState("standard");
  const [guests, setGuests] = useState(4);

  if (!pkg) return <NotFound />;

  const tiers = {
    standard: { label: "3★ Verified Family Hotels", price: pkg.basePrice },
    heritage: { label: "4★ Heritage Haveli / Luxury Camp", price: pkg.heritagePrice },
    luxury: { label: "5★ Royal Palace & Premium Resorts", price: pkg.luxuryPrice },
  };
  const activeTier = tiers[tier];
  // Small group discount for 6+ guests
  const effectivePerPerson = guests >= 6 ? Math.round((activeTier.price * 0.92) / 50) * 50 : activeTier.price;
  const totalGroupPrice = effectivePerPerson * guests;

  const sameOrigin = ORIGIN_PACKAGES.filter((p) => p.origin === pkg.origin && p.slug !== pkg.slug).slice(0, 6);
  const otherOrigins = ORIGIN_PACKAGES.filter(
    (p) => p.templateKey === pkg.templateKey && p.origin !== pkg.origin
  ).slice(0, 6);
  const stateName = pkg.state || "Rajasthan";

  const pageTitle = `${pkg.title} (2026–27) — Price ₹${pkg.basePrice.toLocaleString("en-IN")}, Itinerary & Cab | BharatMile`;
  const pageDesc = `Book ${pkg.fullName} starting at ₹${pkg.basePrice.toLocaleString("en-IN")}/person (${pkg.duration}). Includes verified hotels, private AC cab, sightseeing & instant WhatsApp support.`;

  const faqs = [
    {
      q: `How much does a ${pkg.title} cost?`,
      a: `Our ${pkg.title} starts at ₹${pkg.basePrice.toLocaleString("en-IN")} per person for verified 3★ stays, ₹${pkg.heritagePrice.toLocaleString("en-IN")} for 4★ heritage/boutique stays, and ₹${pkg.luxuryPrice.toLocaleString("en-IN")} for 5★ luxury resorts (includes private cab, hotel with breakfast & sightseeing). Groups of 6+ get extra group savings.`,
    },
    {
      q: `How do travellers reach ${stateName} from ${pkg.origin}?`,
      a: pkg.connectivity,
    },
    {
      q: `Can we customize the ${pkg.duration} itinerary from ${pkg.origin}?`,
      a: `Yes — every BharatMile ${stateName} package is 100% customizable. You can add safaris, snow activities, extra nights, or upgrade hotel categories directly on WhatsApp.`,
    },
  ];

  const handleBook = () => {
    trackWhatsAppClick("origin_package_cta", `${pkg.slug}:${tier}:${guests}pax`);
    const msg = `Hi BharatMile! 👑 I want to book *${pkg.title}*:\n• *Duration:* ${pkg.duration}\n• *Stay Category:* ${activeTier.label}\n• *Travellers:* ${guests} Guests\n• *Estimated Price:* ₹${effectivePerPerson.toLocaleString("en-IN")}/person (Total ~₹${totalGroupPrice.toLocaleString("en-IN")})\n• *Travel Month / Dates:* __\n\nPlease share detailed itinerary & best price!`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-6 py-10 text-gray-800">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name: pkg.fullName,
            description: pageDesc,
            provider: { "@type": "TravelAgency", name: "BharatMile", url: "https://bharatmile.com" },
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: pkg.basePrice,
              availability: "https://schema.org/InStock",
            },
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          })}
        </script>
      </Helmet>

      <nav className="text-sm text-gray-600 mb-5 flex flex-wrap gap-1.5" aria-label="Breadcrumb">
        <Link to="/" className="hover:underline">Home</Link> ›
        <Link to="/packages" className="hover:underline">Tours by City</Link> ›
        <span className="font-semibold text-gray-900">{pkg.title}</span>
      </nav>

      <header className="rounded-2xl bg-[#1c1c1e] text-white p-6 sm:p-8 mb-8">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#e8c56b] mb-2">
          {stateName} • {pkg.badge || "Peak Winter 2026–27"}
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold leading-tight">{pkg.fullName}</h1>
        <p className="mt-3 text-gray-200 text-sm sm:text-base max-w-2xl">
          Seamless end-to-end {stateName} holiday planned for travellers from <strong>{pkg.origin}</strong> — verified
          hotels, private AC/hill cab, daily breakfast, and 24×7 WhatsApp support.
        </p>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="bg-white/10 rounded-xl p-3">
            <div className="text-[#e8c56b] font-semibold flex items-center gap-1"><Clock size={14} /> Duration</div>
            <div className="text-base font-bold mt-0.5">{pkg.duration}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <div className="text-[#e8c56b] font-semibold flex items-center gap-1"><MapPin size={14} /> Cities Covered</div>
            <div className="text-sm font-bold mt-0.5">{pkg.cities}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3 col-span-2 sm:col-span-1">
            <div className="text-[#e8c56b] font-semibold flex items-center gap-1"><ShieldCheck size={14} /> Starting Price</div>
            <div className="text-base font-bold mt-0.5">₹{pkg.basePrice.toLocaleString("en-IN")} / person</div>
          </div>
        </div>
      </header>

      {/* Tier + Group Size Selector & Instant WhatsApp Booking */}
      <section className="rounded-2xl border border-[#e5d9c8] bg-[#faf6f0] p-5 sm:p-7 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Customize Stay &amp; Group Size for Instant Quote</h2>

        <div className="grid sm:grid-cols-3 gap-3 mb-4">
          {Object.entries(tiers).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setTier(key);
                trackToolUsage("package_tier_select", `${pkg.slug}:${key}`);
              }}
              className={`text-left p-4 rounded-xl border cursor-pointer transition ${
                tier === key
                  ? "bg-white border-[#a8523b] ring-2 ring-[#a8523b]/20"
                  : "bg-white/80 border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wide text-gray-600">{item.label}</div>
              <div className="text-xl font-extrabold text-[#a8523b] mt-1">
                ₹{item.price.toLocaleString("en-IN")}
                <span className="text-xs font-normal text-gray-600"> /person</span>
              </div>
            </button>
          ))}
        </div>

        <div className="mb-5">
          <div className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2 flex items-center gap-1.5">
            <Users size={14} className="text-[#a8523b]" /> Select Travellers (6+ Guests Save 8%)
          </div>
          <div className="flex flex-wrap gap-2">
            {[2, 4, 6, 8, 12].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setGuests(n);
                  trackToolUsage("package_guests_select", `${pkg.slug}:${n}`);
                }}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold border cursor-pointer transition ${
                  guests === n
                    ? "bg-[#a8523b] text-white border-[#a8523b]"
                    : "bg-white text-gray-800 border-gray-300 hover:border-[#a8523b]"
                }`}
              >
                {n === 2 ? "2 (Couple)" : n === 12 ? "12+ (Group)" : `${n} Guests`}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white border border-green-200 rounded-xl p-4 sm:p-5">
          <div>
            <div className="text-xs font-semibold text-gray-600">
              {activeTier.label} • {guests} Guests (Private AC Cab + Hotels + Breakfast)
            </div>
            <div className="text-2xl font-extrabold text-gray-900 mt-0.5">
              ₹{effectivePerPerson.toLocaleString("en-IN")}
              <span className="text-xs font-normal text-gray-600"> /person</span>{" "}
              <span className="text-sm font-semibold text-[#15803d]">
                (Total ~₹{totalGroupPrice.toLocaleString("en-IN")})
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleBook}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-bold px-6 py-3.5 rounded-xl cursor-pointer text-sm sm:text-base shadow"
          >
            <Phone size={16} /> Get Custom WhatsApp Quote
          </button>
        </div>
      </section>

      {/* Connectivity from Origin */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-2">
          <Train size={18} className="text-[#a8523b]" /> How to Reach From {pkg.origin}
        </h2>
        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{pkg.connectivity}</p>
        <p className="mt-2 text-sm text-gray-600">
          <strong>Pickup Included:</strong> {pkg.pickup}.
        </p>
      </section>

      {/* Day-by-Day Itinerary */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Day-by-Day Itinerary ({pkg.duration})</h2>
        <div className="space-y-3">
          {pkg.days.map((d) => (
            <div key={d} className="rounded-xl border border-gray-200 bg-white p-4 flex items-start gap-3">
              <CheckCircle size={18} className="text-green-700 mt-0.5 shrink-0" />
              <p className="text-sm sm:text-base text-gray-800">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {faqs.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none font-semibold text-gray-900 flex justify-between gap-4">
                {f.q}
                <span className="text-[#a8523b] group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-2 text-gray-700 text-sm leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Cross-links */}
      <section className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">More {stateName} &amp; India Tours from {pkg.origin}</h2>
        <div className="grid sm:grid-cols-2 gap-2.5 text-sm">
          {sameOrigin.map((p) => (
            <Link
              key={p.slug}
              to={`/packages/${p.slug}`}
              className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 font-semibold text-[#a8523b] hover:border-[#a8523b]"
            >
              <span>{p.title} (₹{p.basePrice.toLocaleString("en-IN")})</span>
              <ArrowRight size={14} />
            </Link>
          ))}
          {otherOrigins.map((p) => (
            <Link
              key={p.slug}
              to={`/packages/${p.slug}`}
              className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 font-medium text-gray-800 hover:border-[#a8523b]"
            >
              <span>{p.title}</span>
              <ArrowRight size={14} className="text-[#a8523b]" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
