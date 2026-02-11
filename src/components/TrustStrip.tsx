import styles from "./TrustStrip.module.css";

export default function TrustStrip() {
  return (
    <div className={styles.trustStrip}>
      <span className={styles.badge}>Trusted by 1,000+ families</span>
      <span className={styles.badge}>15+ years of RO expertise</span>
      <span className={styles.badge}>Serving Kanpur & nearby areas</span>
    </div>
  );
}
