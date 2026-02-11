import styles from "./ServicesHero.module.css";

export default function ServicesHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>Our Services</h1>
        <p>
          Our service model is designed around your convenience.
Book a service in minutes, choose a preferred time slot, and let our experts handle the rest — while you focus on what matters most.
        </p>
      </div>
    </section>
  );
}
