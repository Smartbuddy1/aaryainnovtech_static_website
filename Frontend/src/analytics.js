const MEASUREMENT_ID = "G-B6ZBH9G8QG";
const DISABLE_KEY = `ga-disable-${MEASUREMENT_ID}`;
const COOKIE_PREFIX = "aarya_site";

let started = false;
let enabled = false;
let currentProduct = null;

function tagCommand(...args) {
  try {
    window.gtag(...args);
  } catch {
    // A blocked tag must not interrupt navigation or turn a successful enquiry into an error.
  }
}

function send(name, params = {}) {
  if (!enabled) return;
  tagCommand("event", name, { send_to: MEASUREMENT_ID, ...params });
}

// Only use catalogue data. Never forward a phone number, link, message or form value.
function trackClick(event) {
  const action = event.target.closest?.('a[href^="tel:"], a[href^="https://wa.me/"], [data-quote]');
  if (!action) return;
  const name = action.hasAttribute("data-quote") ? "get_quote_click"
    : action.protocol === "tel:" ? "call_click" : "whatsapp_click";
  send(name, currentProduct ? { product_slug: currentProduct.slug } : {});
}

export function setAnalyticsEnabled(allowed) {
  if (!import.meta.env.PROD || window.location.protocol !== "https:" ||
      !["aaryainnovtech.com", "www.aaryainnovtech.com"].includes(window.location.hostname)) return;
  if (allowed === enabled) return;
  enabled = allowed;
  window[DISABLE_KEY] = !allowed;

  if (!allowed) {
    document.removeEventListener("click", trackClick, true);
    currentProduct = null;
    tagCommand("consent", "update", { analytics_storage: "denied" });
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.trim().split("=")[0];
      if (name.startsWith(COOKIE_PREFIX + "_")) {
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=aaryainnovtech.com; Secure`;
      }
    }
    return;
  }

  document.addEventListener("click", trackClick, true);
  if (started) {
    tagCommand("consent", "update", { analytics_storage: "granted" });
    return;
  }

  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  tagCommand("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  tagCommand("js", new Date());
  // Enhanced Measurement handles the initial page_view and History API transitions.
  tagCommand("config", MEASUREMENT_ID, {
    cookie_prefix: COOKIE_PREFIX,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(tag);
}

export function trackProduct(product) {
  if (!enabled || currentProduct === product) return;
  currentProduct = product;
  if (product) {
    send("view_item", { items: [{ item_id: product.slug, item_name: product.title }] });
  }
}

export function trackEnquiry() {
  send("generate_lead", { lead_source: "contact_form" });
}
