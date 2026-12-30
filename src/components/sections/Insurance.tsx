import React from "react";
import Link from "next/link";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import info from "@utils/siteSettings/info.json";
import partners from "@utils/siteSettings/insurance.json";

// Add confirmed names to insurance.json; each list appears once it has entries.
const lists: { title: string; names: string[] }[] = [
  { title: "Insurance partners", names: partners.insurers },
  { title: "Corporate tie-ups", names: partners.corporates },
].filter((l) => l.names.length > 0);

const message = encodeURIComponent(
  "Hello, I'd like to check insurance / corporate coverage for dental treatment.",
);

const InsuranceSection: React.FC = () => (
  <section className="lg-section lg-section-tight" id="insurance">
    <div className="lg-container">
      <div className="lg-section-head">
        <span className="lg-eyebrow-plain">INSURANCE &amp; CORPORATE</span>
        <h2 className="lg-section-title">
          Check Your <em>Coverage</em>
        </h2>
        <p className="lg-section-sub">
          Dental cover varies by policy. Share your insurer or employer&apos;s
          name before your visit and we will tell you what applies.
        </p>
      </div>

      {lists.length > 0 && (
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
      )}

      <div className="lg-section-cta">
        <a
          href={`https://wa.me/${info.contact.whatsappPhn}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="lg-btn lg-btn-primary"
        >
          <FaWhatsapp /> Check on WhatsApp
        </a>
        <a href={`tel:${info.contact.phn}`} className="lg-btn lg-btn-dark">
          <FaPhoneAlt /> {info.contact.phn}
        </a>
      </div>
    </div>
  </section>
);

export default InsuranceSection;
