"use client";

import { motion } from "framer-motion";
import styles from "./Preloader.module.css";

export default function Preloader() {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 3, duration: 0.5 }}
    >
      {/* Rotating Aqua Ring */}
      <motion.div
        className={styles.ring}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
      />

      {/* Zoom In / Out Core */}
      <motion.div
        className={styles.core}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
      />

      {/* 💧 Water Drop (STATIC / SUBTLE PULSE) */}
      <motion.svg
        className={styles.drop}
        viewBox="0 0 64 64"
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.05, 1] }} // optional subtle life
        transition={{ repeat: Infinity, duration: 2.2 }}
      >
        <path
          d="M32 2 C32 2 10 28 10 42 C10 54 20 62 32 62 C44 62 54 54 54 42 C54 28 32 2 32 2 Z"
          fill="#00b4d8"
        />
      </motion.svg>

      {/* Final Zoom Out */}
      <motion.div
        className={styles.expand}
        initial={{ scale: 0 }}
        animate={{ scale: 18 }}
        transition={{ delay: 2.7, duration: 0.9, ease: "easeInOut" }}
      />

      {/* Brand Text */}
      <motion.h1
        className={styles.title}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.0, duration: 0.3 }}
      >
        AquaPure
      </motion.h1>

      <motion.p
        className={styles.tagline}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.3 }}
      >
        Pure Water For a Healthy Life
      </motion.p>
    </motion.div>
  );
}
