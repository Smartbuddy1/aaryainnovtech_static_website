import { productPages } from "./productPages.js";

export const siteOrigin = "https://aaryainnovtech.com";

const pages = {
  "/": ["Public Toilet Manufacturer in Nashik, Maharashtra", "Aarya Innovtech manufactures Smart Buddy E2T electronic eco toilets, organic waste composters and self-service kiosks in Nashik, Maharashtra."],
  "/oem-manufacturing": ["OEM Manufacturing in Nashik | Sanitation Equipment & Kiosks", "Explore Aarya Innovtech's Nashik OEM manufacturing capabilities for public toilets, organic waste composters and configurable self-service kiosks."],
  "/about": ["About Aarya Innovtech and Smart Buddy", "Meet the Nashik manufacturer behind Smart Buddy public sanitation and waste management equipment."],
  "/clients": ["Clients and Public-Sector Projects", "Explore organizations and public bodies using Aarya Innovtech equipment."],
  "/gallery": ["Installation Photos and Videos", "See Smart Buddy electronic toilet installations, public utility kiosks and equipment in use."],
  "/achievements": ["Awards and Recognition", "Explore Aarya Innovtech's recognition for manufacturing and public sanitation projects."],
  "/career": ["Careers in Nashik", "Explore career opportunities with Aarya Innovtech in Nashik, Maharashtra."],
  "/contact": ["Contact the Nashik Office and Factory", "Request a quotation for a Smart Buddy electronic toilet, waste composter or kiosk from Aarya Innovtech in Nashik."],
  "/new-arrivals": ["New Product Arrivals", "Discover new Aarya Innovtech public sanitation equipment and available configurations."],
  "/privacy-policy": ["Privacy Policy", "Read how Aarya Innovtech handles website enquiries and personal information."],
};

export const publicPaths = [...Object.keys(pages), ...Object.keys(productPages).map(slug => `/products/${slug}`)];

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
