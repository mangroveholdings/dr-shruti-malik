import React from "react";
import { FaHandsWash, FaPumpMedical, FaBoxOpen, FaThermometerHalf } from "react-icons/fa";

const steps = [
  {
    icon: <FaHandsWash />,
    title: "Clean",
    text: "Used instruments are cleaned to remove debris before sterilization.",
  },
  {
    icon: <FaThermometerHalf />,
    title: "Sterilize",
    text: "Heat-safe instruments are sterilized in an autoclave using pressurised steam.",
  },
  {
    icon: <FaBoxOpen />,
    title: "Store",
    text: "Sterilized instruments are kept protected until they are needed for a patient.",
  },
  {
    icon: <FaPumpMedical />,
    title: "Reset the room",
    text: "Chair surfaces are disinfected and gloves are changed between patients.",
  },
];

const HygieneSection: React.FC = () => (
  <section className="lg-section lg-section-tight" id="hygiene">
    <div className="lg-container">
      <div className="lg-section-head">
        <span className="lg-eyebrow-plain">STERILIZATION &amp; HYGIENE</span>
        <h2 className="lg-section-title">
          How We Keep You <em>Safe</em>
        </h2>
        <p className="lg-section-sub">
          What happens to our instruments and chambers between patients. You are
          welcome to ask our team about any step.
        </p>
      </div>

      <ol className="lg-hygiene-grid">
        {steps.map((s, i) => (
          <li className="lg-why-card" key={s.title}>
            <div className="lg-why-icon">{s.icon}</div>
            <h3>{i + 1}. {s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HygieneSection;
