import styles from "./BookingHero.module.css";

export default function BookingHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>Book Your Service</h1>
        <p>
          Choose your service, select a time slot, and let our experts handle
          the rest.
        </p>
      </div>
    </section>
  );
}
