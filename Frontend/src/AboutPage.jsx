import React from "react";
import { ArrowRight, Building2, MapPin, Eye, Target, Tag } from "lucide-react";

const companyFacts = [
  { label: "Company", value: "Aarya Innovtech Pvt. Ltd.", icon: Building2 },
  { label: "Brands", value: "Smart Buddy and Smart Womaniya", icon: Tag },
  { label: "Head Office", value: "Nashik, Maharashtra", icon: MapPin },
];

const companyStats = [
  { label: "Awards", value: "30+" },
  { label: "Units Completed", value: "40,000+" },
  { label: "States Present", value: "20+" },
  { label: "Happy Clients", value: "10,000+" },
];

function AboutPage({ onNavigateHome }) {
  return (
    <main className="about-modern">
      <section className="about-modern-hero">
        <div className="container">
          <div className="product-breadcrumb about-modern-breadcrumb" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigateHome("home")}>
              Home
            </button>
            <ArrowRight size={14} />
            <strong>About Us</strong>
          </div>
          <span className="eyebrow light">
            <Building2 size={15} /> Aarya Innovtech Pvt. Ltd.
          </span>
          <h1>About Aarya Innovtech</h1>
        </div>
      </section>

      <section className="about-modern-content">
        <div className="container about-modern-grid">
          <article className="about-modern-story" data-reveal>
            <h2>What we manufacture</h2>
            <p>
              <strong>Aarya Innovtech Pvt. Ltd.</strong> manufactures public sanitation equipment and self-service kiosks in Nashik, Maharashtra. Our director brings more than 16 years of experience in industrial automation and hygiene products. We also manufacture bio-digesters, green waste reprocessors, vending machines and reverse vending machines.
            </p>
            <h2>Our brands</h2>
            <p>
              <strong>Smart Buddy</strong> is our flagship brand. Smart Buddy electronic public toilets automate flushing and floor cleaning. Our self-service kiosks let visitors register at reception, buy tickets or look up information on a touchscreen.
            </p>
            <p>
              <strong>Smart Womaniya</strong> brings public toilets for women to Nashik parks and public grounds. The initiative pairs a toilet and a powder room with a small retail stall, giving women a place to run a business.
            </p>
            <h2>Quality and certification</h2>
            <p>
              Aarya Innovtech Pvt. Ltd. specializes in research and development, focusing primarily on manufacturing a wide range of eco-friendly, hygienic products of international quality. We are strong believers in Total Quality Management, Customer Focus, and Team Work, which has led to our products winning several prestigious awards. We are proudly certified with <strong>ISO 9001:2015</strong>, <strong>CE</strong>, and <strong>MPCB</strong>.
            </p>
            <p>
              Furthermore, Aarya Innovtech Pvt. Ltd. is an authorized OEM approved by the Quality Council of India (QCI) on the Government e-Marketplace (GeM) portal, consistently maintaining high ratings of 4.5+.
            </p>
          </article>

          <aside className="about-modern-facts" aria-label="Company facts" data-reveal>
            <dl className="about-modern-profile">
              {companyFacts.map(({ label, value, icon: Icon }) => (
                <div key={label}>
                  <dt><Icon size={19} aria-hidden="true" />{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <dl className="about-modern-stats">
              {companyStats.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="about-modern-vmo">
        <div className="container">
          <div className="vmo-grid" data-reveal>
            <article className="vmo-card">
              <div className="vmo-icon">
                <Eye size={24} />
              </div>
              <h2>Our Vision</h2>
              <p>
                To redefine the future of sustainable infrastructure through world-class engineering, intelligent manufacturing, and breakthrough innovations that enrich lives, protect the environment, and inspire a smarter, cleaner world.
              </p>
            </article>
            <article className="vmo-card">
              <div className="vmo-icon">
                <Target size={24} />
              </div>
              <h2>Our Mission</h2>
              <p>
                At Aarya Innovtech Pvt. Ltd., our mission is to engineer excellence by designing and manufacturing innovative, sustainable, and technology-driven solutions that create lasting value for society. We are committed to delivering uncompromising quality, fostering continuous innovation, exceeding customer expectations, empowering our people, and conducting business with integrity while contributing to a cleaner, healthier, and more sustainable world.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
