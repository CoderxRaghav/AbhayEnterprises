import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import TrustStrip from "@/components/TrustStrip";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
      <Hero />

      {/* Everything below hero gets blue → white gradient */}
      <div className={styles.afterHero}>
        <TrustStrip />

        <Services />

        <section className={styles.ctaSection}>
          <Link href="/connect">
            <button className={styles.ctaButton}>
              Contact Us
            </button>
          </Link>
        </section>
      </div>
    </main>
    <WhatsAppButton />
    <Footer />
    </>
  );
} 
