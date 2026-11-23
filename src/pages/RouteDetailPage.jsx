import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Car, Clock, MapPin, Phone, ArrowRight, ShieldCheck, CheckCircle } from "lucide-react";
import { ROUTES_DATA, ROUTES_BY_SLUG } from "../data/routesData";
import { trackWhatsAppClick, trackToolUsage } from "../utils/analytics";
import NotFound from "./NotFound";

const WHATSAPP = "919636974688";

export default function RouteDetailPage({ routeSlug }) {
  const params = useParams();
  const slug = routeSlug || params.slug;
  const route = ROUTES_BY_SLUG[slug];

  const [tripType, setTripType] = useState("oneway"); // oneway | roundtrip
  const [vehicleKey, setVehicleKey] = useState("sedan");

  if (!route) return <NotFound />;

  const v = route.fares[vehicleKey];
  const roundTripKm = Math.max(route.distanceKm * 2, 250);
  const estimatedFare =
    tripType === "oneway" ? v.oneWay : Math.round((roundTripKm * v.perKm + 350) / 100) * 100;

  const reverseRoute = ROUTES_BY_SLUG[route.reverseSlug];
  const relatedRoutes = ROUTES_DATA.filter(
    (r) => r.slug !== route.slug && (r.origin === route.origin || r.destination === route.destination)
  ).slice(0, 6);

  const pageTitle = `${route.origin} to ${route.destination} Cab Fare, Distance (${route.distanceKm} km) & Taxi | BharatMile`;
  const pageDesc = `Book ${route.origin} to ${route.destination} AC cab from ₹${route.fares.sedan.oneWay.toLocaleString("en-IN")}. Road distance ${route.distanceKm} km (${route.durationHrs} via ${route.highway}). Dzire, Ertiga, Innova Crysta & Tempo Traveller with instant WhatsApp confirmation.`;

  const faqs = [
    {
      q: `What is the ${route.origin} to ${route.destination} cab fare?`,
      a: `One-way AC cab fare from ${route.origin} to ${route.destination} starts at ₹${route.fares.sedan.oneWay.toLocaleString("en-IN")} for a Sedan (Dzire/Etios), ₹${route.fares.suv.oneWay.toLocaleString("en-IN")} for an Ertiga SUV, ₹${route.fares.innova.oneWay.toLocaleString("en-IN")} for an Innova Crysta, and ₹${route.fares.tempo.oneWay.toLocaleString("en-IN")} for a 12-Seater Tempo Traveller.`,
    },
    {
      q: `What is the road distance and travel time from ${route.origin} to ${route.destination}?`,
      a: `The road distance from ${route.origin} to ${route.destination} is approximately ${route.distanceKm} km and takes ${route.durationHrs} via ${route.highway}.`,
    },
    {
      q: `Can we stop for sightseeing between ${route.origin} and ${route.destination}?`,
      a: `Yes! Our private AC cabs allow flexible pitstops along ${route.highway}, including ${route.pitstops.join(", ")}.`,
    },
    {
      q: `How do I book a ${route.origin} to ${route.destination} taxi with BharatMile?`,
      a: `Click the WhatsApp booking button with your travel date, pickup point, and vehicle choice. Our Jaipur dispatch team confirms driver details and final all-inclusive fare within 5 minutes.`,
    },
  ];

  const handleBookWhatsApp = () => {
    trackWhatsAppClick("route_cab_calculator", `${route.origin}-${route.destination}-${vehicleKey}`);
    const msg = `Hi BharatMile! 🚗 I want to book a cab:\n• *Route:* ${route.origin} → ${route.destination} (${route.distanceKm} km)\n• *Trip Type:* ${tripType === "oneway" ? "One-Way Drop" : "Round Trip"}\n• *Vehicle:* ${v.name}\n• *Estimated Fare:* ₹${estimatedFare.toLocaleString("en-IN")}\n• *Travel Date:* __\n\nPlease share final all-inclusive price & availability!`;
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
            "@type": "Service",
            name: `${route.origin} to ${route.destination} Private AC Cab`,
            provider: {
              "@type": "TravelAgency",
              name: "BharatMile",
              telephone: "+91-9636974688",
              url: "https://bharatmile.com",
            },
            areaServed: [route.origin, route.destination, "Rajasthan"],
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "INR",
              lowPrice: route.fares.sedan.oneWay,
              highPrice: route.fares.tempo.oneWay,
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

      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-5 flex flex-wrap gap-1.5" aria-label="Breadcrumb">
        <Link to="/" className="hover:underline">Home</Link> ›
        <Link to="/routes" className="hover:underline">Cab Routes</Link> ›
        <span className="font-semibold text-gray-900">{route.origin} to {route.destination}</span>
      </nav>

      {/* Hero Header */}
      <header className="rounded-2xl bg-[#1c1c1e] text-white p-6 sm:p-8 mb-8">
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#e8c56b] mb-2">
          Verified Private AC Taxi • Instant Confirmation
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
          {route.origin} to {route.destination} Cab Fare &amp; Distance ({route.distanceKm} km)
        </h1>
        <p className="mt-3 text-gray-200 text-sm sm:text-base max-w-2xl">
          Clean GPS-enabled AC cabs with experienced Rajasthan highway drivers. One-way drops from{" "}
          <strong>₹{route.fares.sedan.oneWay.toLocaleString("en-IN")}</strong> &amp; flexible sightseeing round trips.
        </p>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs sm:text-sm">
          <div className="bg-white/10 rounded-xl p-3">
            <div className="text-[#e8c56b] font-semibold flex items-center gap-1"><MapPin size={14} /> Distance</div>
            <div className="text-base font-bold mt-0.5">{route.distanceKm} km</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <div className="text-[#e8c56b] font-semibold flex items-center gap-1"><Clock size={14} /> Drive Time</div>
            <div className="text-base font-bold mt-0.5">{route.durationHrs}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <div className="text-[#e8c56b] font-semibold flex items-center gap-1"><Car size={14} /> Starting Fare</div>
            <div className="text-base font-bold mt-0.5">₹{route.fares.sedan.oneWay.toLocaleString("en-IN")}</div>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <div className="text-[#e8c56b] font-semibold flex items-center gap-1"><ShieldCheck size={14} /> Support</div>
            <div className="text-base font-bold mt-0.5">24×7 Jaipur Desk</div>
          </div>
        </div>
      </header>

      {/* Interactive Fare Calculator */}
      <section className="rounded-2xl border border-[#e5d9c8] bg-[#faf6f0] p-5 sm:p-7 mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
          Live {route.origin} → {route.destination} Cab Fare Estimator
        </h2>

        <div className="flex gap-2 mb-5">
          {[
            { id: "oneway", label: "One-Way Drop" },
            { id: "roundtrip", label: "Round Trip (Return)" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTripType(t.id);
                trackToolUsage("route_fare_estimator", `${route.slug}:${t.id}`);
              }}
              className={`px-4 py-2.5 rounded-lg text-sm font-bold cursor-pointer border transition ${
                tripType === t.id
                  ? "bg-[#a8523b] text-white border-[#a8523b]"
                  : "bg-white text-gray-800 border-gray-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mb-5">
          {Object.entries(route.fares).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setVehicleKey(key);
                trackToolUsage("route_vehicle_select", `${route.slug}:${key}`);
              }}
              className={`text-left p-4 rounded-xl border transition cursor-pointer ${
                vehicleKey === key
                  ? "bg-white border-[#a8523b] ring-2 ring-[#a8523b]/20"
                  : "bg-white/80 border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex justify-between items-center gap-2">
                <span className="font-bold text-gray-900 text-sm sm:text-base">{item.name}</span>
                <span className="font-extrabold text-[#a8523b] text-base">
                  ₹{(tripType === "oneway" ? item.oneWay : Math.round((roundTripKm * item.perKm + 350) / 100) * 100).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="text-xs text-gray-600 mt-1">
                {item.seats} • ₹{item.perKm}/km (round trip)
              </div>
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-white border border-green-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-gray-600">
              Selected: {v.name} ({tripType === "oneway" ? "One-Way" : "Round Trip"})
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-0.5">
              ₹{estimatedFare.toLocaleString("en-IN")}{" "}
              <span className="text-xs font-normal text-gray-600">+ actual toll/parking</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleBookWhatsApp}
            className="inline-flex items-center justify-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white font-bold px-6 py-3.5 rounded-xl cursor-pointer text-sm sm:text-base shadow"
          >
            <Phone size={16} /> Book This Cab on WhatsApp
          </button>
        </div>
      </section>

      {/* Route Details & Pitstops */}
      <section className="prose max-w-none mb-10">
        <h2>Route Highway, Pitstops &amp; Travel Tips</h2>
        <p>
          The best road route from <strong>{route.origin}</strong> to <strong>{route.destination}</strong> runs via{" "}
          <strong>{route.highway}</strong>, covering <strong>{route.distanceKm} km</strong> in about{" "}
          <strong>{route.durationHrs}</strong>. {route.bestTime}
        </p>
        <h3>Popular Pitstops Along the Way</h3>
        <ul>
          {route.pitstops.map((stop) => (
            <li key={stop}>{stop}</li>
          ))}
        </ul>

        <h3>Why Book Your {route.origin} to {route.destination} Taxi With BharatMile?</h3>
        <ul className="list-none pl-0 space-y-2">
          {[
            "Zero hidden driver charges — transparent fare confirmed on WhatsApp before pickup",
            "Verified, courteous Rajasthan highway drivers fluent in Hindi & English",
            "On-time doorstep pickup from Airport, Railway Station, or Hotel",
            "Easy upgrade to complete hotel + sightseeing + Ranthambore/Desert Camp package",
          ].map((point) => (
            <li key={point} className="flex items-start gap-2">
              <CheckCircle size={16} className="text-green-700 mt-1 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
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

      {/* Reverse & Related Routes Internal Linking */}
      <section className="rounded-2xl bg-gray-50 border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-3">Related Cab Routes &amp; Tools</h2>
        <div className="grid sm:grid-cols-2 gap-2.5 text-sm">
          {reverseRoute && (
            <Link
              to={`/routes/${reverseRoute.slug}`}
              className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 font-semibold text-[#a8523b] hover:border-[#a8523b]"
            >
              <span>Reverse: {reverseRoute.origin} to {reverseRoute.destination} Cab</span>
              <ArrowRight size={14} />
            </Link>
          )}
          {relatedRoutes.map((r) => (
            <Link
              key={r.slug}
              to={`/routes/${r.slug}`}
              className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3 font-medium text-gray-800 hover:border-[#a8523b]"
            >
              <span>{r.origin} to {r.destination} ({r.distanceKm} km)</span>
              <ArrowRight size={14} className="text-[#a8523b]" />
            </Link>
          ))}
          <Link
            to="/tools/rajasthan-trip-cost-calculator"
            className="flex items-center justify-between bg-[#faf6f0] border border-[#e5d9c8] rounded-lg px-4 py-3 font-bold text-[#a8523b]"
          >
            <span>Calculate Full Rajasthan Trip Budget</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}

