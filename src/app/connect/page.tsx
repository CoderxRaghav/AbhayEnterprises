import Navbar from "@/components/Navbar";
import ContactHero from "@/components/ContactHero";
import styles from "./Connect.module.css";

export default function ConnectPage() {
  return (
    <>
      {/* TOP NAVBAR */}
      <Navbar />

      {/* BACKGROUND HERO SECTION */}
      <ContactHero />

      {/* CONTACT DETAILS SECTION */}
      <main className={styles.container}>
        <h1 className={styles.heading}>Contact Us</h1>
         <h3>
        <p className={styles.subtitle}>
          
          We’re here to help you with AquaPure products and services.
          
          
        </p>
        </h3>

        <div className={styles.card}>
          <div className={styles.item}>
            <span className={styles.label}>Phone</span>
            <a href="tel:+919129924980" className={styles.value}>
              +91 91299 24980
            </a>
          </div>

          <div className={styles.item}>
            <span className={styles.label}>Email</span>
            <a
              href="mailto:guptadeelip866@gmail.com"
              className={styles.value}
            >
              guptadeelip866@gmail.com
            </a>
          </div>

          <div className={styles.item}>
            <span className={styles.label}>Calling Hours</span>
            <span className={styles.value}>
              9:00 AM – 9:00 PM (Monday to Sunday)
            </span>
          </div>
        </div>
      </main>
    </>
  );
}
