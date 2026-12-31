import React from "react";
import Image from "next/image";
import data from "@utils/siteSettings/equipment.json";

// Add { "name", "benefit", "image" } entries to equipment.json, with photos in
// public/images/equipment. The section stays hidden until there is at least one.
const items = data as { name: string; benefit: string; image: string }[];

const EquipmentSection: React.FC = () => {
  if (items.length === 0) return null;
  return (
    <section className="lg-section" id="technology">
      <div className="lg-container">
        <div className="lg-section-head">
          <span className="lg-eyebrow-plain">TECHNOLOGY &amp; EQUIPMENT</span>
          <h2 className="lg-section-title">
            Advanced <em>Technology</em>
          </h2>
          <p className="lg-section-sub">
            The equipment we use, and what it means for your treatment.
          </p>
        </div>
        <div className="lg-visit-grid">
          {items.map((item) => (
            <article className="lg-visit-card" key={item.name}>
              <div className="lg-visit-img">
                <Image
                  src={item.image}
                  alt={`${item.name} at Radix Cosmo Dental`}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 900px) 100vw, 33vw"
                />
              </div>
              <div className="lg-visit-body">
                <h3>{item.name}</h3>
                <p>{item.benefit}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EquipmentSection;
