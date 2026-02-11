"use client";

import Navbar from "@/components/Navbar";
import BookingHero from "@/components/BookingHero";
import styles from "./page.module.css";
import { useState } from "react";

const reasons = [
  "RO Not Working",
  "Water Leakage",
  "Filter Replacement",
  "Bad Taste / Smell",
  "Low Water Flow",
  "General Servicing",
];

const timeSlots = [
  "10:00 AM","11:00 AM","12:00 PM","01:00 PM","02:00 PM",
  "03:00 PM","04:00 PM","05:00 PM","06:00 PM","07:00 PM","08:00 PM",
];

export default function BookingPage() {
  const [selectedReason, setSelectedReason] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [query, setQuery] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!query || !mobile || !selectedReason || !selectedSlot) {
      alert("Please fill all details");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/book-service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "guest@aquapure.com", // or collect from user
          mobile,
          query,
          serviceType: selectedReason,
          timeSlot: selectedSlot,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Booking failed");

      setSuccess(true);

setTimeout(() => {
  setSuccess(false);
}, 1000);

setQuery("");
setMobile("");
setSelectedReason("");
setSelectedSlot("");

    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <BookingHero />

      <main className={styles.main}>
        <form onSubmit={handleSubmit}>
          <div className={styles.grid}>
            
            {/* LEFT COLUMN */}
            <div className={styles.card}>
              <h3>Service Request</h3>

              <input
                type="tel"
                placeholder="Mobile Number"
                className={styles.input}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />

              <textarea
                className={styles.textarea}
                placeholder="Describe your problem..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              <div className={styles.options}>
                {reasons.map((reason) => (
                  <button
                    key={reason}
                    type="button"
                    className={`${styles.option} ${
                      selectedReason === reason ? styles.active : ""
                    }`}
                    onClick={() => setSelectedReason(reason)}
                  >
                    {reason}
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className={styles.card}>
              <h3>Select Time Slot</h3>

              <div className={styles.slots}>
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`${styles.slot} ${
                      selectedSlot === slot ? styles.active : ""
                    }`}
                    onClick={() => setSelectedSlot(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className={`${styles.bookButton} ${success ? styles.success : ""}`}
            disabled={loading || success}
          >
            {loading ? "Booking..." : success ? "Booked ✓" : "Book Service"}
          </button>
        </form>
      </main>
    </>
  );
}
