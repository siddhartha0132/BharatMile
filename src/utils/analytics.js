// Lightweight GA4 helper (safe during SSR/prerender).
// window.gtag is defined inline in index.html so calls queue into dataLayer
// even before gtag.js finishes downloading.

export function trackPageView(pathname, title) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "page_view", {
    page_path: pathname,
    page_title: title || document.title,
    page_location: window.location.href,
  });
}

export function trackWhatsAppClick(source = "unknown", label = "") {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const page = window.location.pathname;
  window.gtag("event", "whatsapp_click", {
    event_category: "conversion",
    source,
    label,
    page_path: page,
  });
  window.gtag("event", "generate_lead", {
    currency: "INR",
    value: 1,
    lead_source: source,
    page_path: page,
  });
}

export function trackToolUsage(toolName, summary = "") {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "tool_interaction", {
    event_category: "engagement",
    tool_name: toolName,
    summary,
    page_path: window.location.pathname,
  });
}

export function installGlobalWhatsAppTracking() {
  if (typeof document === "undefined") return () => {};
  const onClick = (e) => {
    const anchor = e.target?.closest?.('a[href*="wa.me"]');
    if (!anchor) return;
    const label = (anchor.getAttribute("aria-label") || anchor.textContent || "").trim().slice(0, 80);
    trackWhatsAppClick("whatsapp_link", label);
  };
  document.addEventListener("click", onClick, { passive: true });
  return () => document.removeEventListener("click", onClick);
}

