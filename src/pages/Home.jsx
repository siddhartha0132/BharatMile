import { useEffect, useState, useRef } from "react";
import {
  Award,
  Briefcase,
  ShieldCheck,
  Star,
  ArrowRight,
  Phone,
  MapPin,
  ChevronDown,
  Users,
  Globe,
  Compass,
  Search,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { trackWhatsAppClick } from "../utils/analytics";

// ✅ IMAGES — Using smallest available format for each slot
import jaipurWebp from "../assets/jaipur.webp";
import jaipur480 from "../assets/jaipur-480.webp";
import udaipurWebp from "../assets/udaipur.webp";
import udaipur480 from "../assets/udaipur-480.webp";
import ranthamboreWebp from "../assets/Ranthambore.webp";
import ranthambore480 from "../assets/Ranthambore-480.webp";
import jaisalmerWebp from "../assets/Jaislamer.webp";
import jaisalmer480 from "../assets/jaisalmer-480.webp";
import jodhpurWebp from "../assets/Jodhpur.webp";
import jodhpur480 from "../assets/jodhpur-480.webp";
import jaipurJpg from "../assets/jaipur.jpg"; // fallback
import udaipurJpg from "../assets/udaipur.jpg"; // fallback
import ranthamboreJpg from "../assets/Ranthambore.jpg"; // fallback
import amberFortWebp from "../assets/amber-fort.webp";
import amberFort480 from "../assets/amber-fort-480.webp";
import cityPalaceWebp from "../assets/city-palace.webp";
import cityPalace480 from "../assets/city-palace-480.webp";
import cloudResortVideo from "../assets/CloudResort2.mp4";
import cloudResortPdf from "../assets/cloudResort.pdf";
import cloudResortPoster from "../assets/CloudResortPoster.webp";

const CITIES_PAGE_LINK = "/city";
const WHATSAPP_NUMBER = "919636974688";

const HERO_SEARCH_OPTIONS = [
  {
    value: "All Rajasthan Tour Package (Jaipur–Jodhpur–Jaisalmer–Udaipur)",
    label: "All Rajasthan Tour Package (Jaipur • Jodhpur • Jaisalmer • Udaipur)",
    route: "/rajasthan-tour-packages",
  },
  {
    value: "Ranthambore Tiger Safari (Zones 1–10)",
    label: "Ranthambore Tiger Safari (Seat ₹1,400 / Private Gypsy)",
    route: "/ranthambore-safari-tours",
  },
  {
    value: "Jaipur 2-Day Heritage Package (₹4,999)",
    label: "Jaipur 2-Day Sightseeing + Stay + Cab (₹4,999)",
    route: "/jaipur-sightseeing-packages",
  },
  {
    value: "Jaisalmer Desert Safari & Sam Sand Dunes Luxury Camp",
    label: "Jaisalmer Desert Safari & Sam Sand Dunes Camp (₹6,999)",
    route: "/rajasthan-tour-packages#jaisalmer-desert-3d",
  },
  {
    value: "Jaipur + Ranthambore 3-Day Combo",
    label: "Jaipur + Ranthambore 3-Day Combo (₹7,499)",
    route: "/rajasthan-tour-packages#jaipur-ranthambore-3d",
  },
  {
    value: "Udaipur City of Lakes & Kumbhalgarh Tour",
    label: "Udaipur City of Lakes & Kumbhalgarh Tour (₹9,999)",
    route: "/city/udaipur",
  },
  {
    value: "Jodhpur Blue City & Jawai Leopard Safari",
    label: "Jodhpur Blue City & Jawai Leopard Safari",
    route: "/city/jodhpur",
  },
  {
    value: "Shimla, Kufri & Manali Snowfall 6-Day Package (₹12,999)",
    label: "Shimla, Kufri & Manali Snowfall 6D Package (₹12,999)",
    route: "/packages/shimla-manali-snowfall-6-day-tour-from-delhi",
  },
  {
    value: "Uttarakhand Nainital, Mussoorie, Corbett & Auli Winter Tour",
    label: "Uttarakhand (Nainital • Corbett • Mussoorie • Auli) Tour",
    route: "/packages/nainital-kainchi-dham-jim-corbett-4-day-tour-from-delhi",
  },
  {
    value: "Gujarat Rann Utsav, Gir Lion Safari & Dwarka–Somnath Tour",
    label: "Gujarat Rann Utsav, Gir Safari & Dwarka–Somnath (₹11,999)",
    route: "/packages/rann-of-kutch-rann-utsav-3-day-tour-from-ahmedabad",
  },
  {
    value: "Rajasthan / Himachal / Uttarakhand / Gujarat Private AC Cab",
    label: "Private AC Cab / Tempo Traveller (90+ Intercity Routes)",
    route: "/routes",
  },
];

// ── Animated counter hook ──────────────────────────────────────────────────
function useCounter(target, duration = 2000, startOnMount = false) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(startOnMount);
  useEffect(() => {
    if (!started) return;
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);
  return { count, trigger: () => setStarted(true) };
}

// ── Stat Item ─────────────────────────────────────────────────────────────
function StatItem({ target, suffix, label }) {
  const { count, trigger } = useCounter(target);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { trigger(); obs.disconnect(); } },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="stat-item">
      <span className="stat-number">{count}{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedTour, setSelectedTour] = useState(HERO_SEARCH_OPTIONS[0].value);
  const [travelMonth, setTravelMonth] = useState("November 2026 (Peak Winter)");
  const [tripGuests, setTripGuests] = useState("Family (3–5 Guests)");

  const handleHeroWhatsAppQuote = () => {
    trackWhatsAppClick("home_hero_finder", selectedTour);
    const msg = `Hi BharatMile! 👋 I want to book a Rajasthan trip:\n• *Tour:* ${selectedTour}\n• *Month:* ${travelMonth}\n• *Travellers:* ${tripGuests}\n\nPlease share the itinerary, live availability & best price!`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleHeroExplore = () => {
    const found =
      HERO_SEARCH_OPTIONS.find((o) => o.value === selectedTour) ||
      HERO_SEARCH_OPTIONS[0];
    navigate(found.route.split("#")[0]);
  };

  useEffect(() => {
    // ✅ Keep homepage title aligned with index.html primary keyword title
    document.title = "Book Ranthambore Safari Tours & Jaipur Sightseeing Packages | BharatMile";
    const metaDesc = document.querySelector("meta[name='description']");
    if (metaDesc)
      metaDesc.setAttribute("content", "Book Ranthambore tiger safaris with BharatMile — seats from ₹1,400 per person, private Gypsy ₹25,000 — and 2-day Jaipur packages at ₹4,999 with stay & cab. WhatsApp us today!");

  }, []);

  // 3D tilt for [data-tilt] cards — mouse/trackpad only, skipped for reduced motion.
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let card = null, last = null, frame = 0;
    const reset = (el) => ["--rx", "--ry", "--mx", "--my"].forEach((v) => el.style.removeProperty(v));
    const apply = () => {
      frame = 0;
      if (!card || !last) return;
      const r = card.getBoundingClientRect();
      const x = (last.clientX - r.left) / r.width;
      const y = (last.clientY - r.top) / r.height;
      card.style.setProperty("--rx", `${((0.5 - y) * 10).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((x - 0.5) * 12).toFixed(2)}deg`);
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    };
    const onMove = (e) => {
      const next = e.target.closest?.("[data-tilt]") ?? null;
      if (card && next !== card) reset(card);
      card = next;
      last = e;
      if (card && !frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => { if (card) reset(card); card = null; };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  // ✅ Why BharatMile — Ranthambore & Jaipur specific expertise
  const features = [
    { icon: Award, title: "Ranthambore Safari Specialists", description: "10+ years booking tiger safaris in Zones 1–10. We handle permits, Gypsy/Canter selection, naturalist guides & resort stays in one call." },
    { icon: Briefcase, title: "Jaipur Heritage Experts", description: "From Amber Fort sunrise tours to City Palace guided walks — our Jaipur-based experts reveal the royal stories no guidebook tells." },
    { icon: ShieldCheck, title: "Safe, Transparent & Family-Friendly", description: "Verified forest permits, GST-compliant invoices, 24/7 WhatsApp support. Hundreds of families & couples trust us every season." },
    { icon: Users, title: "Custom Itineraries, Starting ₹4,999", description: "No cookie-cutter packages. We build Ranthambore + Jaipur combos, weekend escapes, and 5-day luxury circuits — all personalised." },
  ];

  const popularCities = [
    { name: "Ranthambore", tag: "Tiger Reserve", image: ranthamboreWebp, srcSet: `${ranthambore480} 480w, ${ranthamboreWebp} 800w`, imageFallback: ranthamboreJpg, description: "Tigers, lakes and a thousand-year-old fort.", link: "/city/ranthambore", w: 1023, h: 682 },
    { name: "Jaipur", tag: "Rajasthan", image: jaipurWebp, srcSet: `${jaipur480} 480w, ${jaipurWebp} 894w`, imageFallback: jaipurJpg, description: "The vibrant Pink City of palaces and bazaars.", link: "/city/jaipur", w: 894, h: 720 },
    { name: "Udaipur", tag: "Rajasthan", image: udaipurWebp, srcSet: `${udaipur480} 480w, ${udaipurWebp} 1136w`, imageFallback: udaipurJpg, description: "Romance above shimmering lakes.", link: "/city/udaipur", w: 1136, h: 720 },
  ];

  const experiences = [
    { name: "Ranthambore Tiger Safari", location: "Sawai Madhopur, Rajasthan", image: ranthambore480, srcSet: `${ranthambore480} 480w, ${ranthamboreWebp} 800w`, tag: "Wildlife", price: "From ₹1,400", link: "/ranthambore-safari-tours" },
    { name: "Jaipur 2-Day Heritage Tour", location: "Jaipur, Rajasthan", image: amberFort480, srcSet: `${amberFort480} 480w, ${amberFortWebp} 800w`, tag: "Heritage", price: "₹4,999 package", link: "/jaipur-sightseeing-packages" },
    { name: "Jaisalmer Desert Safari & Camp", location: "Sam Sand Dunes, Jaisalmer", image: jaisalmer480, srcSet: `${jaisalmer480} 480w, ${jaisalmerWebp} 1080w`, tag: "Nov–Feb Special", price: "From ₹6,999", link: "/rajasthan-tour-packages" },
    { name: "Jaipur + Ranthambore Combo", location: "Jaipur → Ranthambore (3D/2N)", image: cityPalace480, srcSet: `${cityPalace480} 480w, ${cityPalaceWebp} 800w`, tag: "Best Seller", price: "From ₹7,499", link: "/rajasthan-tour-packages" },
    { name: "Jaipur – Jodhpur – Udaipur", location: "5-Day Royal Circuit", image: jodhpur480, srcSet: `${jodhpur480} 480w, ${jodhpurWebp} 1080w`, tag: "Family & Couple", price: "From ₹13,999", link: "/rajasthan-tour-packages" },
    { name: "Grand Rajasthan 7-Day Tour", location: "Jaipur • Jodhpur • Jaisalmer • Udaipur", image: udaipur480, srcSet: `${udaipur480} 480w, ${udaipurWebp} 1136w`, tag: "Complete Tour", price: "From ₹19,999", link: "/rajasthan-tour-packages" },
  ];

  // ✅ Location-specific testimonials mentioning Ranthambore & Jaipur
  const testimonials = [
    { quote: "We spotted three tigers in Zone 4 during our Ranthambore safari — BharatMile arranged everything perfectly, from the Gypsy booking to our resort stay. Unforgettable!", name: "Priya & Rohan Mehta", location: "Mumbai — Ranthambore Safari, Oct 2025", rating: 5 },
    { quote: "The Amber Fort sunrise tour BharatMile organised was the highlight of our Jaipur trip. Our guide knew every story behind every stone. Worth every rupee!", name: "Anil & Sunita Kumar", location: "Bengaluru — Jaipur Heritage Tour, Jan 2026", rating: 5 },
    { quote: "Took our kids (7 and 9) on the Ranthambore Canter safari — the naturalist guide kept them engaged the entire time. Safe, educational, and thrilling. 10/10!", name: "The Sharma Family", location: "Delhi — Ranthambore Family Safari, Dec 2025", rating: 5 },
    { quote: "BharatMile planned our Jaipur-Ranthambore combo perfectly. Forts in the morning, tigers at dawn — it was a dream Rajasthan itinerary!", name: "Sarah & James H.", location: "London — Rajasthan Combo Tour, Feb 2026", rating: 5 },
    { quote: "The Jaipur City Palace evening walk arranged by BharatMile was magical. Our guide's knowledge of Maharaja history was extraordinary. Highly recommend!", name: "Deepa Nair", location: "Kochi — Jaipur Sightseeing Package, Mar 2026", rating: 5 },
  ];

  const stats = [
    { target: 12, suffix: "K+", label: "Happy Travellers" },
    { target: 80, suffix: "+", label: "Destinations" },
    { target: 15, suffix: "+", label: "Years of Experience" },
    { target: 98, suffix: "%", label: "Satisfaction Rate" },
  ];

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "BharatMile",
            "alternateName": ["Bharat Mile", "Bharatmile"],
            "image": "https://bharatmile.com/favicon-512.png",
            "@id": "https://bharatmile.com",
            "url": "https://bharatmile.com",
            "telephone": "+91-9636974688",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "C-Scheme",
              "addressLocality": "Jaipur",
              "addressRegion": "Rajasthan",
              "postalCode": "302001",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 26.9124,
              "longitude": 75.7873
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              "opens": "09:00",
              "closes": "20:00"
            },
            "areaServed": ["Jaipur", "Ranthambore", "Rajasthan"]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Review",
            "itemReviewed": {
              "@type": "LocalBusiness",
              "name": "BharatMile Tours"
            },
            "reviewRating": {
              "@type": "Rating",
              "ratingValue": "5",
              "bestRating": "5"
            },
            "name": "Excellent Jaipur & Ranthambore Experience",
            "author": {
              "@type": "Person",
              "name": "Priya & Rohan Mehta"
            },
            "reviewBody": "We spotted three tigers in Zone 4 during our Ranthambore safari — BharatMile arranged everything perfectly, from the Gypsy booking to our resort stay. Unforgettable!"
          })}
        </script>
      </Helmet>
      <style>{`

        :root {
          --sand: #f5efe6;
          --sand-dark: #e8ddd0;
          --terracotta: #a8523b;
          --terracotta-dark: #a14e38;
          --charcoal: #1c1c1e;
          --charcoal-soft: #2d2d2f;
          --muted: #6b6b6b;
          --gold: #c9972a;
          --white: #fefefe;
          --radius: 4px;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .bm-root {
          font-family: 'DM Sans', 'DMS Fallback', 'DMS Fallback Android', sans-serif;
          background: var(--white);
          color: var(--charcoal);
          overflow-x: hidden;
        }

        /* ── HERO ── */
        .hero {
          position: relative;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-top: 96px;
          padding-bottom: 56px;
          overflow: hidden;
        }
        .hero-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        @media (min-width: 901px) and (prefers-reduced-motion: no-preference) {
          .hero-img {
            transform: scale(1.04);
            animation: heroZoom 12s ease-out forwards;
          }
        }
        @keyframes heroZoom { to { transform: scale(1); } }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(18,14,10,0.9) 0%,
            rgba(18,14,10,0.45) 55%,
            rgba(18,14,10,0.22) 100%
          );
        }

        .hero-badge {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(201,151,42,0.22);
          border: 1px solid rgba(232,197,107,0.55);
          color: #f3d47c;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 100px;
          margin-bottom: 16px;
          backdrop-filter: blur(6px);
        }

        .hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 920px;
          padding: 0 32px;
          margin: 0 auto;
          color: #fff;
        }

        .hero-title {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: clamp(2.5rem, 6.5vw, 5.2rem);
          font-weight: 600;
          line-height: 1.06;
          margin-bottom: 14px;
          letter-spacing: -0.01em;
        }
        .hero-title em {
          font-style: italic;
          color: #e8c56b;
        }
        .hero-sub {
          font-size: 1rem;
          color: rgba(255,255,255,0.88);
          max-width: 580px;
          line-height: 1.6;
          margin-bottom: 20px;
          font-weight: 400;
        }
        .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 16px; }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--terracotta);
          color: #fff;
          padding: 14px 28px;
          border-radius: var(--radius);
          font-weight: 600;
          font-size: 0.92rem;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: background 0.22s, transform 0.18s;
        }
        .btn-primary:hover { background: var(--terracotta-dark); transform: translateY(-2px); }

        .btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          border: 1.5px solid rgba(255,255,255,0.5);
          color: #fff;
          padding: 14px 28px;
          border-radius: var(--radius);
          font-weight: 500;
          font-size: 0.92rem;
          cursor: pointer;
          backdrop-filter: blur(8px);
          transition: border-color 0.2s, background 0.2s, transform 0.18s;
        }
        .btn-ghost:hover { border-color: #fff; background: rgba(255,255,255,0.1); transform: translateY(-2px); }

        .hero-scroll {
          position: absolute;
          bottom: 18px;
          left: 50%;
          transform: translateX(-50%);
          color: rgba(255,255,255,0.78);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          animation: bounce 2s infinite;
        }
        @keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(6px)} }

        /* ── STATS STRIP ── */
        .stats-strip {
          background: var(--charcoal);
          padding: 36px 0;
        }
        .stats-inner {
          max-width: 900px;
          margin: 0 auto;
          padding: 0 32px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
        }
        .stat-item {
          text-align: center;
          padding: 12px 0;
          border-right: 1px solid rgba(255,255,255,0.08);
        }
        .stat-item:last-child { border-right: none; }
        .stat-number {
          display: block;
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: 2.8rem;
          font-weight: 600;
          color: #e8c56b;
          line-height: 1;
          margin-bottom: 6px;
        }
        .stat-label {
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.78);
        }

        /* ── SECTION COMMONS ── */
        .section-eyebrow {
          display: inline-block;
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          font-weight: 700;
          color: var(--terracotta);
          margin-bottom: 14px;
        }
        .section-title {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 600;
          line-height: 1.15;
          color: var(--charcoal);
          margin-bottom: 16px;
        }
        .section-body {
          color: var(--muted);
          line-height: 1.75;
          font-size: 0.95rem;
          max-width: 520px;
        }

        /* ── WHY US ── */
        .why-section {
          background: var(--sand);
          padding: 100px 32px;
        }
        .why-inner { max-width: 1100px; margin: 0 auto; }
        .why-header {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: end;
          margin-bottom: 70px;
        }
        .why-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
        }
        .why-card {
          background: var(--white);
          padding: 40px 32px;
          transition: transform 0.25s;
        }
        .why-card:hover { transform: translateY(-6px); }
        .why-icon {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: #f5ebe0;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          color: var(--terracotta);
        }
        .why-card h3 {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: 1.35rem;
          font-weight: 600;
          margin-bottom: 12px;
        }
        .why-card p { font-size: 0.88rem; color: var(--muted); line-height: 1.7; }

        /* ── CITIES ── */
        .cities-section {
          background: var(--white);
          padding: 100px 32px;
        }
        .cities-inner { max-width: 1100px; margin: 0 auto; }
        .cities-header { margin-bottom: 56px; }
        .cities-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr;
          grid-template-rows: 500px;
          gap: 3px;
        }
        .city-card {
          position: relative;
          overflow: hidden;
          text-decoration: none;
          display: block;
        }
        .city-card:first-child { grid-row: span 1; }
        .city-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94);
        }
        .city-card:hover .city-img { transform: scale(1.07); }
        .city-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%);
        }
        .city-info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 28px 24px;
          color: #fff;
          transform: translateY(8px);
          transition: transform 0.3s;
        }
        .city-card:hover .city-info { transform: none; }
        .city-tag {
          font-size: 9px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.65);
          margin-bottom: 6px;
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .city-name {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: 1.9rem;
          font-weight: 600;
          line-height: 1.1;
          margin-bottom: 6px;
        }
        .city-card:first-child .city-name { font-size: 2.8rem; }
        .city-desc { font-size: 0.8rem; color: rgba(255,255,255,0.75); }

        /* ── EXPERIENCES ── */
        .exp-section {
          background: var(--charcoal);
          padding: 100px 32px;
        }
        .exp-inner { max-width: 1100px; margin: 0 auto; }
        .exp-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 56px;
        }
        .exp-header .section-title { color: #fff; margin-bottom: 0; }
        .exp-header .section-eyebrow { color: #e8c56b; }
        .link-all {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.82);
          text-decoration: none;
          transition: color 0.2s;
        }
        .link-all:hover { color: #e8c56b; }
        .exp-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .exp-card {
          background: var(--charcoal-soft);
          border-radius: 2px;
          overflow: hidden;
          display: block;
          text-decoration: none;
          transition: transform 0.25s;
        }
        .exp-card:hover { transform: translateY(-6px); }
        .exp-img-wrap { position: relative; height: 220px; overflow: hidden; }
        .exp-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }
        .exp-card:hover .exp-img { transform: scale(1.08); }
        .exp-tag-pill {
          position: absolute;
          top: 14px;
          left: 14px;
          background: #e8c56b;
          color: #1c1c1e;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          padding: 5px 10px;
          border-radius: 100px;
        }
        .exp-body { padding: 24px; }
        .exp-loc {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.65);
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 8px;
          letter-spacing: 0.04em;
        }
        .exp-name {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: 1.3rem;
          font-weight: 600;
          color: #fff;
          margin-bottom: 16px;
        }
        .exp-link {
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #e8c56b;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-weight: 600;
        }

        /* ── TESTIMONIALS ── */
        .testi-section {
          background: var(--sand);
          padding: 100px 32px;
        }
        .testi-inner { max-width: 900px; margin: 0 auto; text-align: center; }
        .testi-slider { position: relative; min-height: 200px; margin-bottom: 48px; }
        .testi-slide {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.6s, transform 0.6s;
          pointer-events: none;
        }
        .testi-slide.active { opacity: 1; transform: none; pointer-events: auto; }
        .testi-quote {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: clamp(1.3rem, 3vw, 1.85rem);
          font-style: italic;
          color: var(--charcoal);
          line-height: 1.5;
          margin-bottom: 24px;
          max-width: 680px;
        }
        .testi-stars { display: flex; gap: 4px; justify-content: center; color: #c9972a; margin-bottom: 16px; }
        .testi-author { font-weight: 600; font-size: 0.9rem; color: var(--charcoal); }
        .testi-location { font-size: 0.78rem; color: var(--muted); letter-spacing: 0.06em; }
        .testi-dots { display: flex; gap: 10px; justify-content: center; }
        .testi-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--sand-dark);
          border: none; cursor: pointer; padding: 0;
          transition: background 0.3s, transform 0.3s;
        }
        .testi-dot.active { background: var(--terracotta); transform: scale(1.4); }

        /* ── FEATURED STAY: THE CLOUDS RESORT ── */
        .resort-section {
          background: linear-gradient(135deg, #0f1c2e 0%, #1a2d47 50%, #0f1c2e 100%);
          padding: 100px 32px;
          position: relative;
          overflow: hidden;
        }
        .resort-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 10% 20%, rgba(201,151,42,0.08) 0%, transparent 45%),
            radial-gradient(circle at 90% 80%, rgba(193,100,74,0.06) 0%, transparent 45%);
          pointer-events: none;
        }
        .resort-inner {
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }
        .resort-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          font-weight: 700;
          color: #e8c56b;
          margin-bottom: 12px;
        }
        .resort-eyebrow::before {
          content: '';
          width: 28px;
          height: 1.5px;
          background: #e8c56b;
          display: inline-block;
        }
        .resort-heading {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 600;
          color: #fff;
          line-height: 1.15;
          margin-bottom: 48px;
        }
        .resort-heading span { color: #e8c56b; }
        .resort-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 52px;
          align-items: start;
        }
        /* Video container */
        .resort-video-wrap {
          position: relative;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 24px 80px rgba(0,0,0,0.55);
          background: #000;
        }
        .resort-video-wrap::after {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: 11px;
          border: 1px solid rgba(201,151,42,0.25);
          pointer-events: none;
        }
        .resort-video {
          width: 100%;
          display: block;
          aspect-ratio: 16/9;
          object-fit: cover;
          border-radius: 10px;
        }
        /* Right content */
        .resort-content {}
        .resort-stars {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 18px;
        }
        .resort-stars-row {
          display: flex;
          gap: 3px;
          color: #e8c56b;
        }
        .resort-star-label {
          font-size: 0.78rem;
          font-weight: 600;
          color: rgba(255,255,255,0.78);
          letter-spacing: 0.06em;
        }
        .resort-title {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: clamp(1.6rem, 3vw, 2.4rem);
          font-weight: 700;
          color: #fff;
          line-height: 1.15;
          margin-bottom: 6px;
        }
        .resort-location {
          font-size: 0.82rem;
          color: rgba(255,255,255,0.78);
          display: flex;
          align-items: center;
          gap: 5px;
          margin-bottom: 22px;
          letter-spacing: 0.04em;
        }
        .resort-tagline {
          font-style: italic;
          color: #e8c56b;
          font-size: 0.92rem;
          margin-bottom: 20px;
        }
        .resort-desc {
          color: rgba(255,255,255,0.82);
          font-size: 0.9rem;
          line-height: 1.78;
          margin-bottom: 28px;
        }
        .resort-amenities {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px 20px;
          margin-bottom: 30px;
        }
        .resort-amenity {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.82);
        }
        .resort-amenity::before {
          content: '✦';
          color: #e8c56b;
          font-size: 0.65rem;
          flex-shrink: 0;
        }
        .resort-divider {
          height: 1px;
          background: rgba(255,255,255,0.08);
          margin: 28px 0;
        }
        .resort-testimonials {
          margin-bottom: 30px;
        }
        .resort-testi {
          font-style: italic;
          color: rgba(255,255,255,0.78);
          font-size: 0.85rem;
          line-height: 1.6;
          margin-bottom: 10px;
          padding-left: 14px;
          border-left: 2px solid rgba(201,151,42,0.4);
        }
        .resort-actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }
        .resort-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: linear-gradient(135deg, #c9972a, #e8c56b);
          color: #0f1c2e;
          padding: 13px 26px;
          border-radius: 6px;
          font-weight: 700;
          font-size: 0.85rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 20px rgba(201,151,42,0.3);
        }
        .resort-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(201,151,42,0.45);
        }
        .resort-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: transparent;
          border: 1.5px solid rgba(201,151,42,0.45);
          color: #e8c56b;
          padding: 13px 26px;
          border-radius: 6px;
          font-weight: 600;
          font-size: 0.85rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
        }
        .resort-btn-ghost:hover {
          background: rgba(201,151,42,0.1);
          border-color: #e8c56b;
          transform: translateY(-2px);
        }
        @media (max-width: 860px) {
          .resort-layout {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .resort-amenities { grid-template-columns: 1fr; }
        }

        /* ── CTA ── */
        .cta-section {
          position: relative;
          padding: 120px 32px;
          overflow: hidden;
          background: var(--charcoal);
        }
        .cta-pattern {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle at 20% 50%, rgba(193,100,74,0.15) 0%, transparent 50%),
                            radial-gradient(circle at 80% 30%, rgba(201,151,42,0.1) 0%, transparent 45%);
        }
        .cta-inner { position: relative; max-width: 700px; margin: 0 auto; text-align: center; }
        .cta-title {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: clamp(2.4rem, 5vw, 4rem);
          font-weight: 600;
          color: #fff;
          line-height: 1.12;
          margin-bottom: 20px;
        }
        .cta-title span { color: #e8c56b; }
        .cta-sub { color: rgba(255,255,255,0.8); font-size: 0.97rem; line-height: 1.7; margin-bottom: 40px; }
        .cta-actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .stats-inner { grid-template-columns: repeat(2,1fr); }
          .stat-item:nth-child(2) { border-right: none; }
          .why-header { grid-template-columns: 1fr; gap: 24px; }
          .why-cards { grid-template-columns: 1fr; }
          .cities-grid { grid-template-columns: 1fr; grid-template-rows: 280px 220px 220px; }
          .exp-grid { grid-template-columns: 1fr; }
          .exp-header { flex-direction: column; align-items: flex-start; gap: 12px; }
        }
        @media (max-width: 600px) {
          .stats-inner { grid-template-columns: 1fr 1fr; }
          .hero-title { font-size: 2.25rem; margin-bottom: 10px; }
          .hero-sub { font-size: 0.9rem; line-height: 1.5; margin-bottom: 14px; }
          .hero-badge { font-size: 9.5px; letter-spacing: 0.1em; padding: 5px 11px; margin-bottom: 10px; }
          .hero-scroll { display: none; }
        }
      
        /* ✅ CORE WEB VITALS ADDITIONS */

        /* ── MOBILE TOUCH TARGETS (min 44x44px) ── */
        .btn-primary, .btn-ghost {
          min-height: 48px;
          min-width: 48px;
          touch-action: manipulation;
        }
        .testi-dot {
          min-width: 44px;
          min-height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }
        /* ✅ will-change for GPU-composited animations only */
        .city-img { will-change: transform; }
        .testi-slide { will-change: opacity, transform; }
        /* ✅ content-visibility for below-fold sections — improves LCP */
        .why-section, .cities-section, .exp-section, .resort-section, .testi-section, .cta-section {
          content-visibility: auto;
          contain-intrinsic-size: auto 600px;
        }
        /* ✅ Prevent horizontal scroll on all screens */
        .bm-root { max-width: 100vw; overflow-x: hidden; }
        /* ✅ Better mobile tap highlight */
        a, button { -webkit-tap-highlight-color: transparent; }
        /* ✅ Smooth text rendering on mobile */
        .bm-root { -webkit-font-smoothing: antialiased; text-rendering: optimizeSpeed; }
        /* ✅ Prevent font flash */
        body { font-display: optional; }
        /* ══ 3D DEPTH & MOBILE LAYOUT ══════════════════════════════════
           CSS-only (scroll-driven animations) so it costs no JS on phones.
           Every effect is off for prefers-reduced-motion. */
        .exp-price {
          display: inline-block;
          margin: 2px 0 14px;
          font-size: 0.8rem;
          font-weight: 600;
          color: #fff;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.18);
          padding: 4px 10px;
          border-radius: 100px;
        }
        .why-card, .exp-card { position: relative; }
        /* 4 feature cards: one row on wide screens, 2×2 on mid-size (no orphan card) */
        @media (min-width: 1024px) { .why-cards { grid-template-columns: repeat(4, 1fr); } }
        @media (min-width: 901px) and (max-width: 1023px) { .why-cards { grid-template-columns: repeat(2, 1fr); } }

        /* Laptop/desktop: cards tilt toward the pointer with a soft glare */
        @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
          .why-card[data-tilt], .exp-card[data-tilt], .city-card[data-tilt] {
            transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
            transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s;
            will-change: transform;
          }
          .why-card[data-tilt]:hover, .exp-card[data-tilt]:hover, .city-card[data-tilt]:hover {
            transform: perspective(900px) translateY(-8px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
            transition-duration: 0.15s, 0.4s;
            box-shadow: 0 30px 60px -24px rgba(20, 14, 10, 0.45);
            z-index: 2;
          }
          [data-tilt]::after {
            content: "";
            position: absolute;
            inset: 0;
            pointer-events: none;
            background: radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.22), transparent 55%);
            opacity: 0;
            transition: opacity 0.3s;
            z-index: 3;
          }
          [data-tilt]:hover::after { opacity: 1; }
        }

        .hero picture {
          position: absolute;
          inset: 0;
          display: block;
        }
        @supports (animation-timeline: scroll()) {
          @media (min-width: 901px) and (prefers-reduced-motion: no-preference) {
            /* Hero background photo gentle parallax on desktop only — never fade hero-content on scroll */
            .hero picture {
              animation: bmHeroDepth linear both;
              animation-timeline: scroll(root);
              animation-range: 0 100vh;
            }
            @keyframes bmHeroDepth { to { transform: translateY(18%) scale(1.06); } }
          }
        }

        /* Desktop: cards rise into place with a 3D flip as they scroll into view */
        @supports (animation-timeline: view()) {
          @media (min-width: 901px) and (prefers-reduced-motion: no-preference) {
            .why-cards, .cities-grid, .exp-grid { perspective: 1400px; }
            .why-card, .city-card, .exp-card {
              animation: bmRise3d linear both;
              animation-timeline: view();
              animation-range: entry 0% cover 28%;
            }
            .why-card:nth-child(2), .city-card:nth-child(2), .exp-card:nth-child(2) { animation-range: entry 8% cover 32%; }
            .why-card:nth-child(3), .city-card:nth-child(3), .exp-card:nth-child(3) { animation-range: entry 16% cover 36%; }
            @keyframes bmRise3d {
              from { opacity: 0; translate: 0 70px; rotate: x 24deg; }
              to { opacity: 1; translate: 0 0; rotate: x 0deg; }
            }
          }
        }

        /* Phones & tablets: swipeable carousels instead of tall stacks */
        @media (max-width: 900px) {
          .why-cards, .exp-grid {
            display: grid;
            grid-template-columns: none;
            grid-auto-flow: column;
            grid-auto-columns: 80%;
            gap: 14px;
            overflow-x: auto;
            overscroll-behavior-x: contain;
            scroll-snap-type: x mandatory;
            margin-inline: -32px;
            padding: 12px 10% 28px;
            scroll-padding-inline: 10%;
            scrollbar-width: none;
            perspective: 900px;
          }
          .why-cards::-webkit-scrollbar, .exp-grid::-webkit-scrollbar { display: none; }
          .why-card, .exp-card { scroll-snap-align: center; border-radius: 14px; overflow: hidden; }
          .why-card { box-shadow: 0 16px 40px -22px rgba(20, 14, 10, 0.35); }
          .why-card:hover, .exp-card:hover { transform: none; }
          .cities-grid { gap: 12px; }
          .city-card { border-radius: 14px; }
          .why-section, .exp-section, .cities-section { padding-top: 72px; padding-bottom: 64px; }
          .why-header, .cities-header { margin-bottom: 28px; }
          .exp-header { margin-bottom: 20px; }
        }
        @media (max-width: 900px) and (prefers-reduced-motion: no-preference) {
          /* Cover-flow: cards turn in 3D as they slide past the centre */
          @supports (animation-timeline: view()) {
            .why-card, .exp-card {
              animation: bmCoverflow linear both;
              animation-timeline: view(inline);
            }
            @keyframes bmCoverflow {
              0% { rotate: y -34deg; scale: 0.84; opacity: 0.55; }
              50% { rotate: y 0deg; scale: 1; opacity: 1; }
              100% { rotate: y 34deg; scale: 0.84; opacity: 0.55; }
            }
          }
          /* Tactile press feedback on touch */
          .why-card:active, .exp-card:active, .city-card:active { scale: 0.98; transition: scale 0.1s; }
        }
        @media (max-width: 600px) {
          .hero {
            min-height: auto;
            padding-top: 82px;
            padding-bottom: 36px;
          }
          .hero-content { padding: 0 16px; }
          .hero-actions { display: none; }
          .why-cards, .exp-grid { margin-inline: -32px; }
        }
        /* ── HERO TRIP FINDER / WHATSAPP QUOTE BAR ── */
        .hero-finder {
          margin-top: 4px;
          background: rgba(18, 14, 10, 0.88);
          border: 1.5px solid rgba(232, 197, 107, 0.55);
          border-radius: 12px;
          padding: 16px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }
        .hero-finder-grid {
          display: grid;
          grid-template-columns: 1.7fr 1.1fr 1fr auto;
          gap: 10px;
          align-items: end;
        }
        .hero-field label {
          display: block;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #f3d47c;
          margin-bottom: 5px;
        }
        .hero-field select {
          width: 100%;
          min-height: 44px;
          padding: 9px 11px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          background: #ffffff;
          color: #1c1c1e;
          font-size: 0.85rem;
          font-weight: 600;
          font-family: inherit;
        }
        .hero-finder-btns {
          display: flex;
          gap: 8px;
        }
        .btn-wa-instant {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 46px;
          padding: 10px 18px;
          border-radius: 6px;
          background: #15803d;
          color: #fff;
          font-size: 0.84rem;
          font-weight: 700;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.2s, transform 0.18s;
        }
        .btn-wa-instant:hover {
          background: #166534;
          transform: translateY(-1px);
        }
        .btn-search-go {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          min-height: 46px;
          padding: 10px 15px;
          border-radius: 6px;
          background: var(--terracotta);
          color: #fff;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .hero-quick-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 12px;
          padding-top: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          align-items: center;
        }
        .hero-quick-label {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.88);
          font-weight: 600;
        }
        .hero-pill-link {
          display: inline-flex;
          align-items: center;
          min-height: 36px;
          font-size: 11px;
          font-weight: 600;
          color: #fff;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.28);
          padding: 6px 12px;
          border-radius: 100px;
          text-decoration: none;
          transition: background 0.2s, border-color 0.2s;
        }
        .hero-pill-link:hover {
          background: rgba(232, 197, 107, 0.25);
          border-color: #e8c56b;
        }
        @media (max-width: 900px) {
          .hero-finder {
            padding: 13px;
          }
          .hero-finder-grid {
            grid-template-columns: 1fr 1fr;
            gap: 8px;
          }
          .hero-field-tour {
            grid-column: 1 / -1;
          }
          .hero-finder-btns {
            grid-column: 1 / -1;
            display: grid;
            grid-template-columns: 1.55fr 1fr;
            gap: 8px;
            margin-top: 2px;
          }
          .btn-wa-instant, .btn-search-go {
            width: 100%;
            padding: 10px 10px;
            font-size: 0.78rem;
          }
        }
      `}</style>

      <div className="bm-root">

        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="hero">
          {/* ✅ Hero LCP image: WebP (90KB vs 184KB), eager, sync decode */}
          <picture>
            <img
              src="/HeroBannerImagel.webp"
              srcSet="/HeroBannerImagel-720.webp 720w, /HeroBannerImagel-900.webp 900w, /HeroBannerImagel.webp 1170w"
              sizes="100vw"
              alt="Explore Incredible India — Ranthambore Tiger Safari and Jaipur family tours by BharatMile"
              className="hero-img"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              width="1280"
              height="720"
            />
          </picture>
          <div className="hero-overlay" />
          <div className="hero-content">
            <div className="hero-badge">
              <Compass size={12} aria-hidden="true" />
              Nov – Feb Peak Rajasthan Season • Safaris, Forts &amp; Desert Camps
            </div>
            <h1 className="hero-title">
              Book Your<br /><em>Rajasthan</em> Adventure
            </h1>
            <p className="hero-sub">
              Ranthambore tiger safaris from ₹1,400, 2-day Jaipur packages at ₹4,999, Jaisalmer luxury desert camps &amp; custom 5–7 day Rajasthan circuits.
            </p>

            {/* ── INTERACTIVE HERO TRIP SEARCH & WHATSAPP QUOTE BAR (FIRST ON MOBILE & DESKTOP) ── */}
            <div className="hero-finder" role="search" aria-label="Search Rajasthan tours and get an instant WhatsApp quote">
              <div className="hero-finder-grid">
                <div className="hero-field hero-field-tour">
                  <label htmlFor="hero-tour-select">Select Destination / Package</label>
                  <select
                    id="hero-tour-select"
                    value={selectedTour}
                    onChange={(e) => setSelectedTour(e.target.value)}
                  >
                    {HERO_SEARCH_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="hero-field">
                  <label htmlFor="hero-month-select">Travel Month</label>
                  <select
                    id="hero-month-select"
                    value={travelMonth}
                    onChange={(e) => setTravelMonth(e.target.value)}
                  >
                    <option>November 2026 (Peak Winter)</option>
                    <option>December 2026 (Xmas / New Year)</option>
                    <option>January 2027 (Winter Peak)</option>
                    <option>February – March 2027</option>
                  </select>
                </div>
                <div className="hero-field">
                  <label htmlFor="hero-guests-select">Travellers</label>
                  <select
                    id="hero-guests-select"
                    value={tripGuests}
                    onChange={(e) => setTripGuests(e.target.value)}
                  >
                    <option>Couple (2 Guests)</option>
                    <option>Family (3–5 Guests)</option>
                    <option>Group (6+ Guests)</option>
                    <option>Solo Traveller</option>
                  </select>
                </div>
                <div className="hero-finder-btns">
                  <button
                    type="button"
                    className="btn-wa-instant"
                    onClick={handleHeroWhatsAppQuote}
                    aria-label="Send trip enquiry on WhatsApp for instant quote"
                  >
                    <Phone size={15} aria-hidden="true" /> Send on WhatsApp
                  </button>
                  <button
                    type="button"
                    className="btn-search-go"
                    onClick={handleHeroExplore}
                    aria-label="View selected tour package details"
                  >
                    <Search size={15} aria-hidden="true" /> View Package
                  </button>
                </div>
              </div>
              <div className="hero-quick-pills">
                <span className="hero-quick-label">Trending Now:</span>
                <Link to="/ranthambore-safari-tours" className="hero-pill-link">
                  🐯 Ranthambore Safari ₹1,400
                </Link>
                <Link to="/jaipur-sightseeing-packages" className="hero-pill-link">
                  🏯 Jaipur 2-Day ₹4,999
                </Link>
                <Link to="/rajasthan-tour-packages" className="hero-pill-link">
                  🐪 Jaisalmer Camp ₹6,999
                </Link>
                <Link to="/rajasthan-tour-packages" className="hero-pill-link">
                  👑 5D Rajasthan ₹13,999
                </Link>
              </div>
            </div>

            <div className="hero-actions">
              <Link to="/rajasthan-tour-packages" className="btn-primary">
                Explore Rajasthan Packages <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/ranthambore-safari-tours" className="btn-ghost" style={{ textDecoration: "none" }}>
                🐯 Book Ranthambore Safari
              </Link>
              <button
                className="btn-ghost"
                aria-label="Talk to a BharatMile travel expert on WhatsApp"
                onClick={() =>
                  window.open(
                    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      "Hi BharatMile! I am visiting your website and want to plan a Rajasthan trip. Please share your best winter packages!"
                    )}`,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                <Phone size={16} aria-hidden="true" /> WhatsApp Expert
              </button>
            </div>
          </div>
          <div className="hero-scroll" aria-hidden="true">
            <ChevronDown size={18} />
            Scroll
          </div>
        </section>

        {/* ── STATS STRIP ──────────────────────────────────── */}
        <div className="stats-strip">
          <div className="stats-inner">
            {stats.map((s) => (
              <StatItem key={s.label} target={s.target} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>

        {/* ── WHY CHOOSE US — Ranthambore & Jaipur Experts ──── */}
        <section className="why-section" id="why-bharatmile">
          <div className="why-inner">
            <div className="why-header">
              <div>
                <span className="section-eyebrow">Why BharatMile</span>
                <h2 className="section-title">Ranthambore &amp; Jaipur's<br />Most Trusted Travel Experts</h2>
              </div>
              <p className="section-body">
                From your first Ranthambore safari booking to your last heritage walk in Jaipur — every detail is planned by specialists who live and breathe Rajasthan travel.
              </p>
            </div>
            <div className="why-cards">
              {features.map((f) => (
                <div key={f.title} className="why-card" data-tilt>
                  <div className="why-icon"><f.icon size={22} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── POPULAR CITIES ───────────────────────────────── */}
        <section className="cities-section">
          <div className="cities-inner">
            <div className="cities-header">
              <span className="section-eyebrow">Top Destinations</span>
              <h2 className="section-title">Cities that stay<br />with you forever</h2>
            </div>
            <div className="cities-grid">
              {popularCities.map((city) => (
                <Link key={city.name} to={city.link} className="city-card" data-tilt>
                  {/* ✅ Responsive images: serve correct size per viewport, use WebP */}
                  <picture>
                    <source srcSet={city.srcSet ?? city.image} sizes="(max-width: 900px) 100vw, 33vw" type="image/webp" />
                    <img
                      src={city.imageFallback}
                      alt={`${city.name} — ${city.tag} tour destination by BharatMile`}
                      loading="lazy"
                      decoding="async"
                      className="city-img"
                      width={city.w}
                      height={city.h}
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  </picture>
                  <div className="city-overlay" />
                  <div className="city-info">
                    <div className="city-tag"><MapPin size={9} />{city.tag}</div>
                    <div className="city-name">{city.name}</div>
                    <div className="city-desc">{city.description}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCES ──────────────────────────────────── */}
        <section className="exp-section">
          <div className="exp-inner">
            <div className="exp-header">
              <div>
                <span className="section-eyebrow">Signature Journeys</span>
                <h2 className="section-title">Unforgettable<br />Rajasthan Packages</h2>
              </div>
              <Link to="/rajasthan-tour-packages" className="link-all">
                View all packages <ArrowRight size={14} />
              </Link>
            </div>
            <div className="exp-grid">
              {experiences.map((exp) => (
                <Link key={exp.name} to={exp.link} className="exp-card" data-tilt>
                  <div className="exp-img-wrap">
                    <img
                      src={exp.image}
                      srcSet={exp.srcSet}
                      sizes="(max-width: 900px) 80vw, 360px"
                      alt={exp.name}
                      width="480"
                      height="320"
                      loading="lazy"
                      decoding="async"
                      className="exp-img"
                    />
                    <span className="exp-tag-pill">{exp.tag}</span>
                  </div>
                  <div className="exp-body">
                    <div className="exp-loc"><MapPin size={10} aria-hidden="true" />{exp.location}</div>
                    <div className="exp-name">{exp.name}</div>
                    <div className="exp-price">{exp.price}</div>
                    <span className="exp-link">Explore &amp; Book <ArrowRight size={12} aria-hidden="true" /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURED STAY: THE CLOUDS RESORT ─────────────── */}
        <section className="resort-section" aria-label="Featured Partner Stay — The Clouds Resort, Arambol Goa">
          <div className="resort-inner">
            <div className="resort-eyebrow">Featured Stay</div>
            <h2 className="resort-heading">
              Discover <span>The Clouds Resort</span><br />
              <em style={{ fontStyle: 'italic', fontSize: '70%', color: 'rgba(255,255,255,0.82)' }}>Where Understated Luxury Meets the Serenity of Nature</em>
            </h2>
            <div className="resort-layout">

              {/* Left — Video */}
              <div className="resort-video-wrap">
                <video
                  className="resort-video"
                  src={cloudResortVideo}
                  controls
                  preload="none"
                  poster={cloudResortPoster}
                  width="1280"
                  height="720"
                  aria-label="The Clouds Resort — property tour video"
                >
                  <track
                    kind="captions"
                    srcLang="en"
                    label="English"
                    default
                    src="data:text/vtt;charset=utf-8,WEBVTT%0A%0A00:00:00.000%20--%3E%2000:01:00.000%0AThe%20Clouds%20Resort%20Arambol%20North%20Goa%20property%20tour."
                  />
                </video>
              </div>

              {/* Right — Content */}
              <div className="resort-content">
                <div className="resort-stars">
                  <div className="resort-stars-row">
                    {[1,2,3,4].map(i => <Star key={i} size={15} fill="currentColor" />)}
                  </div>
                  <span className="resort-star-label">4-Star Luxury Resort</span>
                </div>

                <div className="resort-title">The Clouds Resort</div>
                <div className="resort-location">
                  <MapPin size={12} />
                  Arambol, North Goa
                </div>
                <div className="resort-tagline">"An oasis of calm with impeccable hospitality and beautifully designed spaces."</div>

                <p className="resort-desc">
                  An elegant 4-star retreat nestled in the tranquil landscape of Arambol, North Goa — crafted for discerning travellers who value privacy, comfort, and curated experiences. Every detail is thoughtfully designed to deliver a refined stay.
                </p>

                <div className="resort-amenities">
                  {[
                    "Spacious rooms with private balconies",
                    "Scenic swimming pool",
                    "Multi-cuisine curated dining",
                    "Well-equipped fitness centre",
                    "Elegant indoor event venues",
                    "Expansive landscaped lawns",
                    "Dedicated concierge service",
                    "High-speed Wi-Fi & 24/7 support",
                  ].map(a => (
                    <div key={a} className="resort-amenity">{a}</div>
                  ))}
                </div>

                <div className="resort-divider" />

                <div className="resort-testimonials">
                  <div className="resort-testi">"A refined stay experience — thoughtful service, elegant rooms, and excellent cuisine."</div>
                  <div className="resort-testi">"Perfect blend of luxury and tranquility, ideal for both relaxation and celebrations."</div>
                </div>

                <div className="resort-actions">
                  <a
                    href={cloudResortPdf}
                    download="TheCloudsResort_Brochure.pdf"
                    className="resort-btn-primary"
                    aria-label="Download The Clouds Resort brochure PDF"
                  >
                    ⬇ Download Brochure
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi BharatMile! I want to enquire about The Clouds Resort, Arambol Goa.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resort-btn-ghost"
                    aria-label="Enquire about The Clouds Resort on WhatsApp"
                  >
                    <Phone size={14} /> Enquire Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ─────────────────────────────────── */}
        <section className="testi-section">
          <div className="testi-inner">
            <span className="section-eyebrow">Traveller Stories</span>
            <h2 className="section-title">What our guests say</h2>
            <div className="testi-slider" style={{ minHeight: 220 }}>
              {testimonials.map((t, i) => (
                <div key={i} className={`testi-slide ${i === activeTestimonial ? "active" : ""}`}>
                  <div className="testi-stars">
                    {Array.from({ length: t.rating }).map((_, s) => <Star key={s} size={16} fill="currentColor" />)}
                  </div>
                  <p className="testi-quote">"{t.quote}"</p>
                  <p className="testi-author">{t.name}</p>
                  <p className="testi-location">{t.location}</p>
                </div>
              ))}
            </div>
            <div className="testi-dots">
              {testimonials.map((_, i) => (
                <button key={i} type="button" aria-label={`Show testimonial ${i + 1}`} aria-current={i === activeTestimonial} className={`testi-dot ${i === activeTestimonial ? "active" : ""}`} onClick={() => setActiveTestimonial(i)} />
              ))}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ────────────────────────────────────── */}
        <section className="cta-section">
          <div className="cta-pattern" />
          <div className="cta-inner">
            <span className="section-eyebrow" style={{ color: "#e8c56b" }}>Start Your Journey</span>
            <h2 className="cta-title">
              Your next adventure<br />
              begins <span>right here</span>
            </h2>
            <p className="cta-sub">
              From a weekend escape to a three-week expedition — we handle every detail so you can focus on the wonder.
            </p>
            <div className="cta-actions">
              <Link to="/rajasthan-tour-packages" className="btn-primary">
                View All Rajasthan Packages <ArrowRight size={16} />
              </Link>
              <button
                className="btn-ghost"
                onClick={() =>
                  window.open(
                    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      "Hi BharatMile! I want to plan my Rajasthan trip and get a custom itinerary quote."
                    )}`,
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                <Phone size={16} /> Chat on WhatsApp
              </button>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}