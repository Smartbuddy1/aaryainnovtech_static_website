import React from "react";

// Keep the original catalogue URLs for sharing and as the default image source.
const webpVariants = new Set([
  "/images/product-catalog/atta-chakki.png",
  "/images/product-catalog/dough-kneader.png",
  "/images/product-catalog/heavy-duty-storage-racks.png",
  "/images/product-catalog/kitchen-storage-racks.png",
  "/images/product-catalog/platform-trolley.png",
  "/images/product-catalog/pos-kiosk.png",
  "/images/product-catalog/pulverizer.png",
  "/images/product-catalog/traffic-police-booths.png",
  "/images/product-catalog/vegetable-cutter.png",
  "/imagesss/food vending machines.png",
  "/imagesss/Water Atm kiosk.png",
]);

export default function CatalogImage({ src, ...props }) {
  const srcSet = webpVariants.has(src) ? encodeURI(src.replace(/\.png$/, ".webp")) : undefined;
  return <img srcSet={srcSet} src={src} {...props} />;
}
