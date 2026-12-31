import React from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import info from "@utils/siteSettings/info.json";
import data from "@utils/siteSettings/panels.json";

// Add confirmed panels and dental services to panels.json; each list appears once it has entries.
const lists: { title: string; names: string[] }[] = [
  { title: "Our panels", names: data.panels },
  { title: "Eligible dental services", names: data.services },
].filter((l) => l.names.length > 0);

const message = encodeURIComponent(
  "Hello, I'd like to check CGHS / government panel coverage for dental treatment.",
);

const PanelsSection: React.FC = () => (
  <section className="lg-section lg-section-tight" id="panels">
    <div className="lg-container">
      <div className="lg-section-head">
        <span className="lg-eyebrow-plain">CGHS &amp; GOVERNMENT PANELS</span>
        <h2 className="lg-section-title">
          Government <em>Panels</em>
        </h2>
        <p className="lg-section-sub">
          Malik Radix Healthcare is empanelled with CGHS. Covered dental
          treatments and paperwork depend on your panel, so please check with us
          before your visit.
        </p>
      </div>

      <div className="lg-partner-lists">
        {lists.map((l) => (
          <div key={l.title}>
            <h3>{l.title}</h3>
            <ul>
              {l.names.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="lg-section-cta">
        <a
          href={`https://wa.me/${info.contact.whatsappPhn}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="lg-btn lg-btn-primary"
        >
          <FaWhatsapp /> Check Panel Coverage
        </a>
        <a href={`tel:${info.contact.phn}`} className="lg-btn lg-btn-dark">
          <FaPhoneAlt /> {info.contact.phn}
        </a>
      </div>
    </div>
  </section>
);

export default PanelsSection;
