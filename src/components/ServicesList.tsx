"use client";

import { useEffect, useRef } from "react";
import styles from "./ServicesList.module.css";

const services = [
  "RO Installation",
  "RO Repair",
  "Filter Replacement",
  "Membrane Replacement",
  "UV / UF Servicing",
  "Water Leakage Fix",
  "Low Water Flow Issue",
  "Bad Taste / Smell Issue",
  "Annual Maintenance Contract (AMC)",
  "General Servicing",
  "New RO Purchase Consultation",
  "Commercial RO Service",
];

export default function ServicesList() {
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.show);
          }
        });
      },
      { threshold: 0.2 }
    );

    itemsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.container}>
      <h2>Our Services</h2>

      <div className={styles.grid}>
        {services.map((service, index) => (
          <div
            key={service}
            ref={(el) => {
              if (el) itemsRef.current[index] = el;
            }}
            className={styles.card}
          >
            {service}
          </div>
        ))}
      </div>
    </section>
  );
}
