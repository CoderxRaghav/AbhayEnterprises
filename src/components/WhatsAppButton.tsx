"use client";

import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  const phoneNumber = "919129924980"; // country code + number, no +
  const message =
    "Hello AquaPure, I would like to know more about your RO products and services.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsapp}
    >
      💬
    </a>
  );
}
