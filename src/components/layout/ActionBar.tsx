import React from "react";
import Link from "next/link";
import { FaCalendarAlt, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import info from "@utils/siteSettings/info.json";

const message = encodeURIComponent("Hello Dr. Shruti, I'd like to book an appointment.");

// Shown on every page: a bottom bar on phones, a floating stack on larger screens.
const ActionBar: React.FC = () => (
  <nav className="lg-action-bar" aria-label="Quick contact">
    <Link href="/#book-an-appointment" className="is-book">
      <FaCalendarAlt />
      <span>Book</span>
    </Link>
    <a href={`tel:${info.contact.phn}`}>
      <FaPhoneAlt />
      <span>Call</span>
    </a>
    <a
      href={`https://wa.me/${info.contact.whatsappPhn}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="is-whatsapp"
    >
      <FaWhatsapp />
      <span>WhatsApp</span>
    </a>
    <a href={info.contact.directionsLink} target="_blank" rel="noopener noreferrer">
      <FaMapMarkerAlt />
      <span>Directions</span>
    </a>
  </nav>
);

export default ActionBar;
