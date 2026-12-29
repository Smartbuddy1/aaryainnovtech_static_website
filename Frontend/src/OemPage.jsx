import React from "react";
import { quoteButtonLabel } from "./productPages.js";

export default function OemPage() {
  return (
    <div className="about-modern">
      <section className="about-modern-hero">
        <div className="container">
          <span className="eyebrow light">Aarya Innovtech · Nashik, Maharashtra</span>
          <h1>OEM Manufacturing in Nashik</h1>
        </div>
      </section>
      <section className="about-modern-content">
        <div className="container about-modern-story">
          <h2>Public sanitation equipment and self-service kiosks</h2>
          <p>Aarya Innovtech manufactures Smart Buddy public toilets and self-service kiosks at its Ambad MIDC factory in Nashik. For a public sanitation project, tell us how many people will use the toilets at peak times and whether the site has water, power and a sewer connection.</p>
          <ul>
            <li><a href="/products/electronic-eco-toilet">Smart Buddy E2T electronic eco toilets</a> offer push-button, coin/token and smart-card entry for public sites.</li>
            <li><a href="/products/organic-waste-composter">Organic waste composters</a> are available in capacities from 25 to 2000 kg/day.</li>
            <li>For a <a href="/products/computer-kiosk">Smart Buddy kiosk</a>, specify the number of units, enclosure and touchscreen size. Tell us if users need a card reader or a printer.</li>
          </ul>
          <a className="button primary" href="/contact" data-quote>{quoteButtonLabel}</a>
        </div>
      </section>
    </div>
  );
}
