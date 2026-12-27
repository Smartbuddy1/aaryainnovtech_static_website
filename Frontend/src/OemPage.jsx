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
          <p>Aarya Innovtech manufactures Smart Buddy equipment at its Ambad MIDC factory in Nashik. For an OEM enquiry, tell us where the equipment will be installed, the number of units and the configuration your project requires.</p>
          <ul>
            <li><a href="/products/electronic-eco-toilet">Smart Buddy E2T electronic eco toilets</a> offer push-button, coin/token and smart-card entry for public sites.</li>
            <li><a href="/products/organic-waste-composter">Organic waste composters</a> are available in capacities from 25 to 2000 kg/day.</li>
            <li><a href="/products/computer-kiosk">Self-service kiosks</a> can be configured with touchscreens, card readers and printers. Share the enclosure and peripheral requirements for your application.</li>
          </ul>
          <a className="button primary" href="/contact" data-quote>{quoteButtonLabel}</a>
        </div>
      </section>
    </div>
  );
}
