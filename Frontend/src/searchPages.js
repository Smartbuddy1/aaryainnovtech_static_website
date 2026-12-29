import { productPages } from "./productPages.js";

export const siteOrigin = "https://aaryainnovtech.com";

const pages = {
  "/": ["Public Toilet Manufacturer in Nashik, Maharashtra", "Compare Smart Buddy electronic, modular and portable public toilets from Aarya Innovtech in Nashik. Choose a layout and request a quote for your site."],
  "/oem-manufacturing": ["OEM Manufacturing in Nashik | Sanitation Equipment & Kiosks", "Explore Aarya Innovtech's Nashik OEM manufacturing capabilities for public toilets, organic waste composters and configurable self-service kiosks."],
  "/about": ["Smart Buddy Public Toilets and Kiosks", "Meet Aarya Innovtech, the Nashik manufacturer behind Smart Buddy public toilets and self-service kiosks. Learn about Smart Womaniya for women in Nashik."],
  "/clients": ["Clients and Public-Sector Projects", "Explore organizations and public bodies using Aarya Innovtech equipment."],
  "/gallery": ["Installation Photos and Videos", "See Smart Buddy electronic toilet installations, public utility kiosks and equipment in use."],
  "/achievements": ["Smart Womaniya in Nashik | Awards and Projects", "Read about Smart Womaniya public toilets for women in Nashik, the stalls that provide work alongside them, and Aarya Innovtech's awards and certifications."],
  "/career": ["Careers in Nashik", "Explore career opportunities with Aarya Innovtech in Nashik, Maharashtra."],
  "/contact": ["Contact the Nashik Office and Factory", "Request a quotation for a Smart Buddy electronic toilet, waste composter or kiosk from Aarya Innovtech in Nashik."],
  "/new-arrivals": ["New Product Arrivals", "Discover new Aarya Innovtech public sanitation equipment and available configurations."],
  "/privacy-policy": ["Privacy Policy", "Read how Aarya Innovtech handles website enquiries and personal information."],
};

// A public URL can change without changing the catalogue or analytics ID.
export function productPath(slug) {
  return productPages[slug]?.path ?? `/products/${slug}`;
}

export const productsByPath = new Map();
export const previousProductPaths = new Map();
for (const product of Object.values(productPages)) {
  const path = productPath(product.slug);
  productsByPath.set(path, product);
  if (product.path) previousProductPaths.set(`/products/${product.slug}`, path);
}

export const publicPaths = [...Object.keys(pages), ...productsByPath.keys()];

export function getPageDetails(path, product) {
  const [title, description] = product
    ? [product.searchTitle || product.title, product.searchDescription || product.summary]
    : pages[path] || ["Page not found", "Visit the Aarya Innovtech product catalogue."];
  return {
    title,
    description,
    canonical: new URL(path, siteOrigin).href,
    image: new URL(product?.image || "/images/aarya-innovtech-logo-640.png", siteOrigin).href,
    product,
    noindex: !product && !Object.hasOwn(pages, path),
  };
}
