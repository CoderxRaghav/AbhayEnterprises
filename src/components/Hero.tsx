import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.kicker}>
          PURE • SAFE • HEALTHY WATER
        </div>

        <h1 className={styles.title}>
          Premium RO Solutions for Every Home
        </h1>

        <p className={styles.subtitle}>
          Clean, safe drinking water with trusted RO products,
          expert servicing, and reliable local support.
        </p>

        <div className={styles.ctaRow}>
          <Link href="/booking" className={styles.primaryBtn}>
            Book Service
          </Link>

          <Link href="/products" className={styles.secondaryBtn}>
            View Products
          </Link>
        </div>
      </div>
    </section>
  );
}
