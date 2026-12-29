import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Download,
  FileText,
  Home,
  Images,
  Landmark,
  PackageCheck,
  Printer,
  Settings,
  SlidersHorizontal,
  Ticket,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { productPages, productPageList, quoteButtonLabel } from "./productPages.js";
import { productPath } from "./searchPages.js";
import { deduplicateImages } from "./utils/galleryUtils.js";
import SiteLink from "./components/SiteLink.jsx";
import CatalogImage from "./components/CatalogImage.jsx";

const infoIcons = {
  features: Settings,
  applications: Users,
  benefits: PackageCheck,
  customization: SlidersHorizontal,
};

const concreteKiosks = [
  "ticket-kiosk",
  "health-kiosk",
  "water-atm-kiosk",
  "printing-kiosk",
  "food-kiosk",
];

const concreteVending = [
  "sanitary-vending-machine",
  "food-vending-machine",
];

const concreteSanitation = [
  "electronic-eco-toilet",
  "bio-digester",
  "organic-waste-composter",
  "pet-bottle-shredder",
];

const concreteKitchen = [
  "kitchen-storage-racks",
  "dough-kneader",
  "atta-chakki",
  "vegetable-cutter",
  "pulverizer",
];

const kioskSlugs = [...concreteKiosks, "computer-kiosk"];
const vendingSlugs = [...concreteVending, "vending-machines"];
const sanitationSlugs = concreteSanitation;
const kitchenSlugs = concreteKitchen;

const getDownloadItem = (item) => {
  if (typeof item === "string") {
    return { label: item };
  }

  return item;
};

function ProductPage({ product, onNavigateHome, onNavigateProduct }) {
  const galleryImages = useMemo(
    () => deduplicateImages(product.galleryImages?.length ? product.galleryImages : [{ src: product.image, alt: product.imageAlt }]),
    [product]
  );
  const [activeImage, setActiveImage] = useState(galleryImages[0]);
  const modelsDialogRef = useRef(null);
  const modelsTitleId = useId();
  const hasModels = product.modelCapacities?.length > 0;

  const isKiosk = kioskSlugs.includes(product.slug);
  const isVending = vendingSlugs.includes(product.slug);
  const isSanitation = sanitationSlugs.includes(product.slug);
  const isKitchen = kitchenSlugs.includes(product.slug);

  const otherProducts = useMemo(() => {
    let relatedSlugs = [];
    if (isVending) {
      // Show other vending machine + complementary food kiosk, water ATM (total 3 items)
      relatedSlugs = [
        ...concreteVending.filter((slug) => slug !== product.slug),
        "food-kiosk",
        "water-atm-kiosk",
        "ticket-kiosk",
      ];
    } else if (isKiosk) {
      // Show top 3 other relevant kiosks/vending solutions
      relatedSlugs = [
        ...concreteKiosks.filter((slug) => slug !== product.slug),
        "food-vending-machine",
      ];
    } else if (isSanitation) {
      relatedSlugs = concreteSanitation.filter((slug) => slug !== product.slug);
    } else if (isKitchen) {
      relatedSlugs = concreteKitchen.filter((slug) => slug !== product.slug);
    } else {
      relatedSlugs = productPageList.map((item) => item.slug).filter((slug) => slug !== product.slug);
    }

    // Deduplicate and limit strictly to 3 products
    const uniqueSlugs = Array.from(new Set(relatedSlugs))
      .filter((slug) => slug !== product.slug)
      .slice(0, 3);
    return uniqueSlugs.map((slug) => productPages[slug]).filter(Boolean);
  }, [product.slug, isKiosk, isVending, isSanitation, isKitchen]);

  const relatedHeading = useMemo(() => {
    if (isVending) return "Other Vending & Kiosk Solutions";
    if (isKiosk) return "Other Kiosk Solutions";
    if (isSanitation) return "Other Sanitation & Waste Solutions";
    if (isKitchen) return "Other Kitchen & Food Processing Equipment";
    return "Other Product Categories";
  }, [isKiosk, isVending, isSanitation, isKitchen]);

  useEffect(() => {
    setActiveImage(galleryImages[0]);
  }, [galleryImages, product.slug]);

  function renderText(text) {
    if (!Array.isArray(text)) return text;
    return text.map((part) => {
      if (typeof part === "string") return part;
      const href = part.slug ? productPath(part.slug) : part.href;
      return (
        <SiteLink key={href} href={href} onNavigate={part.slug ? () => onNavigateProduct(part.slug) : undefined}>
          {part.label}
        </SiteLink>
      );
    });
  }

  return (
    <div className="product-category-page">
      <section className="product-category-breadcrumb">
        <div className="container">
          <SiteLink href="/" onNavigate={() => onNavigateHome("home")}>
            <Home size={14} /> Home
          </SiteLink>
          <ChevronRight size={14} />
          <SiteLink href="/#products" onNavigate={() => onNavigateHome("products")}>Products</SiteLink>
          <ChevronRight size={14} />
          <span>{product.title}</span>
        </div>
      </section>

      <section className="product-category-hero" data-product={product.slug}>
        <div className="container product-category-hero-grid">
          <div className="product-category-media" data-reveal>
            <figure className="product-category-main-image">
              <CatalogImage src={activeImage.src} alt={activeImage.alt} loading="eager" decoding="async" fetchpriority="high" />
            </figure>
            {galleryImages.length > 1 && (
              <div className="product-category-thumbs" aria-label={`${product.title} images`}>
                {galleryImages.map((image) => (
                  <button
                    className={activeImage.src === image.src ? "is-active" : ""}
                    type="button"
                    onClick={() => setActiveImage(image)}
                    key={image.id || image.src}
                  >
                    <CatalogImage src={image.src} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-category-copy" data-reveal>
            <h1>{product.title}</h1>
            <strong>{product.subtitle}</strong>
            <p>{product.summary}</p>
            <ul className="product-category-checks">
              {(product.heroPoints ?? []).map((point) => (
                <li key={point}><CheckCircle2 size={17} /> <span>{point}</span></li>
              ))}
            </ul>
            <div className={`product-category-actions${hasModels ? " product-category-actions--with-models" : ""}`}>
              {product.slug === "electronic-eco-toilet" && (
                <a
                  className="button primary"
                  href={product.brochureUrl || "/brochures/Smart_Buddy_Electronic_ECO_Toilet.pdf"}
                  download={product.brochureFilename || "Smart_Buddy_Electronic_ECO_Toilet.pdf"}
                >
                  <Download size={17} /> Download Brochure
                </a>
              )}
              <SiteLink
                className={`button ${product.slug === "electronic-eco-toilet" ? "outline-dark" : "primary"}`}
                href="/contact"
                data-quote
                onNavigate={() => onNavigateHome("contact")}
              >
                {quoteButtonLabel}
              </SiteLink>
              {hasModels && (
                <button
                  className="button outline-dark"
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => modelsDialogRef.current?.showModal()}
                >
                  Models
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="product-category-info">
        <div className="container product-category-info-grid">
          {(product.infoCards ?? []).map((card) => {
            const Icon = infoIcons[card.type] ?? Wrench;

            return (
              <article className="product-category-info-card" data-reveal="card" key={card.title}>
                <Icon size={28} />
                <div>
                  <h2>{card.title}</h2>
                  {card.items ? (
                    <ul>{card.items.map(item => <li key={item}><p>{item}</p></li>)}</ul>
                  ) : (
                    <p>{renderText(card.text)}</p>
                  )}
                  {card.detail && (
                    <>
                      <h2>{card.detail.title}</h2>
                      <p>{card.detail.text}</p>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {product.slug === "electronic-eco-toilet" && (
        <section className="product-category-info">
          <div className="container product-entry-options">
            <article>
              <h2>Which E2T entry option should we choose?</h2>
              <ul>
                {product.specifications.filter(spec => spec.label === "Toilet Model").map(spec => (
                  <li key={spec.value}>{spec.value}</li>
                ))}
              </ul>
              <p>Choose SB-E2T-MDL1 for push-button entry. The MDL2 and MDL3 models support token or coin access. For sites that need smart cards as well as coins, compare MDL4 and MDL5.</p>
              <SiteLink href="/contact" data-quote>{quoteButtonLabel}</SiteLink>
            </article>
            <figure className="installation-example">
              <img src="/new%20images/11-eco-toilet-ranchi-twin-1200x800.jpg" alt="Twin electronic eco toilet installation in Ranchi" width="1200" height="800" loading="lazy" />
              <figcaption>Smart Buddy electronic eco toilet installation in Ranchi, Jharkhand.</figcaption>
            </figure>
          </div>
        </section>
      )}

      {product.slug === "computer-kiosk" && (
        <section className="kiosk-guide" aria-labelledby="kiosk-guide-title">
          <div className="container">
            <h2 id="kiosk-guide-title">Which kiosk should I choose?</h2>
            <ul className="kiosk-guide-options">
              <li>
                <Users size={22} aria-hidden="true" />
                <p>For <strong>visitor registration</strong>, consider a touchscreen and a webcam if the application needs a photograph.</p>
              </li>
              <li>
                <Landmark size={22} aria-hidden="true" />
                <p>For a <strong>government service centre</strong>, match the card reader, scanner or printer to the documents people use.</p>
              </li>
              <li>
                <Ticket size={22} aria-hidden="true" />
                <p>For <strong>tickets and passes</strong>, compare the <SiteLink href={productPath("ticket-kiosk")} onNavigate={() => onNavigateProduct("ticket-kiosk")}>ticket kiosk</SiteLink> and its payment options.</p>
              </li>
              <li>
                <Printer size={22} aria-hidden="true" />
                <p>For a <strong>canteen</strong>, use a <SiteLink href={productPath("food-kiosk")} onNavigate={() => onNavigateProduct("food-kiosk")}>food ordering POS kiosk</SiteLink>. For <strong>documents</strong>, choose a <SiteLink href={productPath("printing-kiosk")} onNavigate={() => onNavigateProduct("printing-kiosk")}>self-service printing kiosk</SiteLink>.</p>
              </li>
            </ul>
            <nav className="kiosk-guide-links" aria-label="Additional kiosk types">
              <span>Also explore</span>
              {product.subItems.filter(item => item.slug === "health-kiosk" || item.slug === "water-atm-kiosk").map(item => (
                <SiteLink key={item.slug} href={productPath(item.slug)} onNavigate={() => onNavigateProduct(item.slug)}>
                  {item.title} <ArrowRight size={16} aria-hidden="true" />
                </SiteLink>
              ))}
            </nav>
          </div>
        </section>
      )}

      {hasModels && (
        <dialog ref={modelsDialogRef} className="product-models-dialog" aria-labelledby={modelsTitleId}>
          <div className="product-models-dialog-header">
            <h2 id={modelsTitleId}>{product.title} Models</h2>
            <form method="dialog">
              <button type="submit" aria-label="Close models">
                <X size={20} aria-hidden="true" />
              </button>
            </form>
          </div>
          <div className="product-category-tab-content">
            <table className="product-model-capacities" aria-label={`${product.title} model capacities`}>
              <thead>
                <tr>
                  <th scope="col">Model No.</th>
                  <th scope="col">Capacity (kg/day)</th>
                </tr>
              </thead>
              <tbody>
                {product.modelCapacities.map(({ model, capacity }) => (
                  <tr key={model}>
                    <th scope="row">{model}</th>
                    <td>{capacity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </dialog>
      )}

      <section className="product-category-more">
        <div className="container">
          <div className="product-category-more-heading">
            <h2>{relatedHeading}</h2>
            <button type="button" onClick={() => onNavigateHome("products")}>
              View all products <ArrowRight size={16} />
            </button>
          </div>
          <div className="product-category-more-grid">
            {otherProducts.map((item) => (
              <SiteLink href={productPath(item.slug)} onNavigate={() => onNavigateProduct(item.slug)} key={item.slug}>
                <CatalogImage src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
                <span>{item.subtitle}</span>
                <strong>{item.title}</strong>
              </SiteLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductPage;
