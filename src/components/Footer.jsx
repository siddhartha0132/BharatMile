import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowRight, Instagram, Facebook, Youtube, Twitter } from "lucide-react";

const WHATSAPP_NUMBER = "919636974688";

export default function Footer() {
  const quickLinks = [
    { to: "/", label: "Home" },
    { to: "/packages", label: "All 175+ India Packages" },
    { to: "/routes", label: "Intercity Cab Fares (90+)" },
    { to: "/tools/rajasthan-trip-cost-calculator", label: "Trip Budget Calculator" },
    { to: "/tools/ranthambore-zone-finder", label: "Ranthambore Zone Finder" },
    { to: "/blogs", label: "Travel Blogs" },
    { to: "/contact", label: "Contact" },
  ];

  const destinations = [
    { to: "/rajasthan-tour-packages", label: "Rajasthan Winter Packages" },
    { to: "/packages/shimla-manali-snowfall-6-day-tour-from-delhi", label: "Shimla & Manali Snowfall" },
    { to: "/packages/nainital-kainchi-dham-jim-corbett-4-day-tour-from-delhi", label: "Nainital, Corbett & Auli" },
    { to: "/packages/rann-of-kutch-rann-utsav-3-day-tour-from-ahmedabad", label: "Gujarat Rann Utsav & Gir" },
    { to: "/ranthambore-safari-tours", label: "Ranthambore Safari Tours" },
    { to: "/jaipur-sightseeing-packages", label: "Jaipur Sightseeing Packages" },
  ];

  const socials = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <>
      <style>{`

        :root {
          --sand: #f5efe6;
          --terracotta: #a8523b;
          --terracotta-dark: #a14e38;
          --charcoal: #1c1c1e;
          --charcoal-soft: #2a2a2c;
          --gold: #c9972a;
          --gold-light: #e8c56b;
        }

        .footer {
          font-family: 'DM Sans', 'DMS Fallback', 'DMS Fallback Android', sans-serif;
          background: var(--charcoal);
          color: rgba(255,255,255,0.6);
        }

        /* ── TOP CTA BAND ── */
        .footer-cta-band {
          background: var(--terracotta);
          padding: 36px 32px;
        }
        .footer-cta-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }
        .footer-cta-text {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: clamp(1.25rem, 3vw, 1.75rem);
          font-weight: 500;
          color: #fff;
          line-height: 1.3;
        }
        .footer-cta-text em { font-style: italic; }
        .footer-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fff;
          color: var(--terracotta);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 12px 24px;
          border-radius: 3px;
          border: none;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background 0.2s, transform 0.18s;
        }
        .footer-cta-btn:hover { background: var(--sand); transform: translateY(-2px); }

        /* ── MAIN GRID ── */
        .footer-main {
          max-width: 1100px;
          margin: 0 auto;
          padding: 72px 32px 56px;
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1.5fr;
          gap: 48px;
        }

        /* ── BRAND COL ── */
        .footer-brand-name {
          font-family: 'Cormorant Garamond', 'CG Fallback', 'CG Fallback Android', serif;
          font-size: 2rem;
          font-weight: 600;
          color: #fff;
          line-height: 1;
          margin-bottom: 14px;
        }
        .footer-brand-name span { color: var(--gold-light); }
        .footer-tagline {
          font-size: 0.87rem;
          line-height: 1.75;
          color: rgba(255,255,255,0.65);
          margin-bottom: 28px;
          font-weight: 300;
          max-width: 240px;
        }
        .footer-contact-list { list-style: none; display: flex; flex-direction: column; gap: 12px; }
        .footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.65);
          line-height: 1.5;
        }
        .footer-contact-icon { color: var(--gold); flex-shrink: 0; margin-top: 2px; }

        .footer-socials { display: flex; gap: 10px; margin-top: 28px; }
        .footer-social-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1.5px solid rgba(255,255,255,0.12);
          background: transparent;
          color: rgba(255,255,255,0.65);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .footer-social-btn:hover {
          border-color: var(--gold);
          color: var(--gold-light);
          background: rgba(201,151,42,0.08);
        }

        /* ── LINK COLS ── */
        .footer-col-title {
          font-size: 9px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          font-weight: 700;
          color: rgba(255,255,255,0.78);
          margin-bottom: 22px;
        }
        .footer-link-list { list-style: none; display: flex; flex-direction: column; gap: 2px; }
        .footer-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          font-size: 0.85rem;
          color: rgba(255,255,255,0.75);
          padding: 6px 0;
          transition: color 0.2s;
        }
        .footer-link svg { opacity: 0; transform: translateX(-4px); transition: opacity 0.2s, transform 0.2s; flex-shrink: 0; }
        .footer-link:hover { color: #fff; }
        .footer-link:hover svg { opacity: 1; transform: none; }

        /* ── NEWSLETTER ── */
        .footer-newsletter-text {
          font-size: 0.83rem;
          line-height: 1.75;
          color: rgba(255,255,255,0.75);
          margin-bottom: 20px;
          font-weight: 300;
        }
        .newsletter-form { display: flex; flex-direction: column; gap: 10px; }
        .newsletter-input {
          width: 100%;
          background: rgba(255,255,255,0.06);
          border: 1.5px solid rgba(255,255,255,0.1);
          border-radius: 3px;
          padding: 11px 14px;
          font-family: 'DM Sans', 'DMS Fallback', 'DMS Fallback Android', sans-serif;
          font-size: 0.83rem;
          color: #fff;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .newsletter-input::placeholder { color: rgba(255,255,255,0.28); }
        .newsletter-input:focus { border-color: var(--gold); background: rgba(255,255,255,0.09); }
        .newsletter-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          width: 100%;
          background: var(--terracotta);
          color: #fff;
          border: none;
          border-radius: 3px;
          padding: 11px;
          font-family: 'DM Sans', 'DMS Fallback', 'DMS Fallback Android', sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s;
        }
        .newsletter-btn:hover { background: var(--terracotta-dark); }
        .newsletter-note {
          font-size: 0.71rem;
          color: rgba(255,255,255,0.22);
          margin-top: 4px;
          line-height: 1.5;
        }

        /* ── DIVIDER & BOTTOM ── */
        .footer-divider {
          max-width: 1100px;
          margin: 0 auto;
          border: none;
          border-top: 1px solid rgba(255,255,255,0.07);
        }
        .footer-bottom {
          max-width: 1100px;
          margin: 0 auto;
          padding: 22px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        .footer-copy { font-size: 0.75rem; color: rgba(255,255,255,0.72); letter-spacing: 0.04em; }
        .footer-legal { display: flex; gap: 20px; }
        .footer-legal a {
          font-size: 0.73rem;
          color: rgba(255,255,255,0.65);
          text-decoration: none;
          letter-spacing: 0.04em;
          transition: color 0.2s;
        }
        .footer-legal a:hover { color: #fff; }

        /* ── RESPONSIVE ── */
        @media (max-width: 980px) {
          .footer-main { grid-template-columns: 1fr 1fr; gap: 40px; }
        }
        @media (max-width: 580px) {
          .footer-main { grid-template-columns: 1fr; padding: 48px 20px 40px; }
          .footer-cta-band { padding: 28px 20px; }
          .footer-cta-inner { flex-direction: column; align-items: flex-start; }
          .footer-bottom { padding: 20px; flex-direction: column; align-items: flex-start; gap: 10px; }
        }
      `}</style>

      <footer className="footer">

        {/* ── TOP CTA BAND ── */}
        <div className="footer-cta-band">
          <div className="footer-cta-inner">
            <p className="footer-cta-text">
              Planning a Rajasthan trip this winter? <em>Get a custom plan &amp; price on WhatsApp in 2 minutes.</em>
            </p>
            <button
              className="footer-cta-btn"
              onClick={() =>
                window.open(
                  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    "Hi BharatMile! I'm planning a Rajasthan trip and want a custom itinerary & quote."
                  )}`,
                  "_blank",
                  "noopener,noreferrer"
                )
              }
            >
              <Phone size={13} /> Chat on WhatsApp
            </button>
          </div>
        </div>

        {/* ── MAIN GRID ── */}
        <div className="footer-main">

          {/* Brand */}
          <div>
            <div className="footer-brand-name">Bharat<span>Mile</span></div>
            <p className="footer-tagline">
              BharatMile (Bharat Mile) is a Jaipur-based travel company for Ranthambore tiger safaris, Jaipur sightseeing and Rajasthan tours.
            </p>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <MapPin size={13} className="footer-contact-icon" />
                Jaipur, Rajasthan, India
              </li>
              <li className="footer-contact-item">
                <Phone size={13} className="footer-contact-icon" />
                +91 96369 74688
              </li>
              <li className="footer-contact-item">
                <Mail size={13} className="footer-contact-icon" />
                hello@bharatmile.com
              </li>
            </ul>
            <div className="footer-socials">
              {socials.filter((s) => s.href !== "#").map((s) => (
                <a key={s.label} href={s.href} className="footer-social-btn" aria-label={s.label} target="_blank" rel="noopener noreferrer">
                  <s.icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="footer-col-title">Navigate</p>
            <ul className="footer-link-list">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="footer-link">
                    <ArrowRight size={11} />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <p className="footer-col-title">Tours &amp; Guides</p>
            <ul className="footer-link-list">
              {destinations.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="footer-link">
                    <ArrowRight size={11} />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quote */}
          <div>
            <p className="footer-col-title">Get a Free Quote</p>
            <p className="footer-newsletter-text">
              Send your dates and group size on WhatsApp — we reply with a full plan and price, usually within minutes.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi BharatMile, I'd like a quote. Dates: __, People: __")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="newsletter-btn"
              style={{ textDecoration: "none", display: "inline-flex", justifyContent: "center" }}
            >
              WhatsApp +91-9636974688 <ArrowRight size={13} />
            </a>
          </div>

        </div>

        <hr className="footer-divider" />

        {/* ── BOTTOM BAR ── */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} BharatMile. All rights reserved.
          </p>
          <nav className="footer-legal" aria-label="Legal links">
            <Link to="/privacy-policy">Privacy Policy</Link>
          </nav>
        </div>

      </footer>
    </>
  );
}
