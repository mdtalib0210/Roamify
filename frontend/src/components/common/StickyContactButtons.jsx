import React from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";

function StickyContactButtons() {
  return (
    <div className="sticky-contact-container">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918890438718"
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-btn whatsapp"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>

      {/* Call Button */}
      <a
        href="tel:+918890438718"
        className="sticky-btn call"
        title="Call Us"
      >
        <FaPhoneAlt />
      </a>
    </div>
  );
}

export default StickyContactButtons;
