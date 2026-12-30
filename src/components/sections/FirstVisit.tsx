import React from "react";
import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    title: "Tell us what's wrong",
    text: "We start with a conversation about your symptoms, medical history and anything that makes you nervous.",
    src: "/images/chambers/consultation/consultation-room-05.webp",
    alt: "Consultation room at Radix Cosmo Dental",
  },
  {
    title: "Gentle check-up",
    text: "The dentist examines your teeth and gums, takes an X-ray if one is needed, and shows you what they find.",
    src: "/images/doctors/shruti/dr-shruti-malik-06.webp",
    alt: "Dr. Shruti Malik reviewing a dental X-ray",
  },
  {
    title: "Agree a clear plan",
    text: "You hear your options, the number of visits and the cost. Ask anything, then decide how you want to proceed.",
    src: "/images/doctors/shruti/dr-shruti-malik-31.webp",
    alt: "Dr. Shruti Malik with a patient at the clinic",
  },
];

const FirstVisitSection: React.FC = () => (
  <section className="lg-section" id="first-visit">
    <div className="lg-container">
      <div className="lg-section-head">
        <span className="lg-eyebrow-plain">NEW HERE?</span>
        <h2 className="lg-section-title">
          Your <em>First Visit</em>
        </h2>
        <p className="lg-section-sub">
          Feeling anxious is common. Here is what to expect, in three steps.
        </p>
      </div>

      <ol className="lg-visit-grid">
        {steps.map((s, i) => (
          <li className="lg-visit-card" key={s.title}>
            <div className="lg-visit-img">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 900px) 100vw, 33vw"
              />
              <span className="lg-visit-num">{i + 1}</span>
            </div>
            <div className="lg-visit-body">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="lg-section-cta">
        <Link href="/#book-an-appointment" className="lg-btn lg-btn-primary">
          Book Your First Visit
        </Link>
      </div>
    </div>
  </section>
);

export default FirstVisitSection;
