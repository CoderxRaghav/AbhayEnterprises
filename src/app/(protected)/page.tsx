

import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import Link from "next/link";
import styles from "./page.module.css";

//---------------------------------------------------------
export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <Services />

      <section className={styles.ctaSection}>
        <Link href="/connect">
          <button className={styles.ctaButton}>
            Contact Us
          </button>
        </Link>
      </section>
    </main>
  );
}
