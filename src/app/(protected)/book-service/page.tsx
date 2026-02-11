"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function BookServicePage() {
  const [query, setQuery] = useState("");
  const [mobile, setMobile] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit() {
    if (!query || !mobile || !serviceType) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const res = await fetch("/api/book-service", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        mobile,
        serviceType,
      }),
    });

    setLoading(false);

    if (res.ok) {
      setSuccess(true);
    } else {
      alert("Something went wrong. Try again.");
    }
  }

  if (success) {
    return (
      <div className={styles.successStyle}>
        <div className={styles.tickStyle}>✔</div>
        <h2>Service Request Sent</h2>
        <p>Our team will contact you shortly.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1>Book Your Service</h1>

      <textarea
        placeholder="Describe your problem..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={styles.input}
      />

      <input
        type="tel"
        placeholder="Mobile Number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        className={styles.input}
      />

      <select
        value={serviceType}
        onChange={(e) => setServiceType(e.target.value)}
        className={styles.input}
        aria-label="Select Service"
      >
        <option value="">Select Service</option>
        <option value="RO Not Working">RO Not Working</option>
        <option value="Water Leakage">Water Leakage</option>
        <option value="Filter Replacement">Filter Replacement</option>
        <option value="General Servicing">General Servicing</option>
      </select>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className={styles.button}
      >
        {loading ? "Submitting..." : "Book Service"}
      </button>
    </div>
  );
}
