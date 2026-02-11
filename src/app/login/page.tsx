"use client";

import { signIn } from "next-auth/react";
import styles from "./login.module.css";

export default function LoginPage() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.glassCard}>
        <h1 className={styles.title}>AquaPure</h1>
        <p className={styles.subtitle}>
          Pure Water For a Healthy Life
        </p>

        <button
  className={styles.googleButton}
  onClick={() => signIn("google", { callbackUrl: "/profile" })}
>
run the frontend fol
          <span className={styles.googleIcon}>
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path
                fill="#EA4335"
                d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.6 2.4 30.1 0 24 0 14.6 0 6.4 5.4 2.4 13.3l7.9 6.1C12.2 13.1 17.7 9.5 24 9.5z"
              />
              <path
                fill="#4285F4"
                d="M46.1 24.5c0-1.6-.1-2.8-.4-4H24v7.6h12.7c-.6 3-2.4 5.6-5 7.3l7.7 6c4.5-4.1 7.1-10.2 7.1-16.9z"
              />
              <path
                fill="#FBBC05"
                d="M10.3 28.7c-.5-1.4-.8-2.9-.8-4.7s.3-3.3.8-4.7l-7.9-6.1C.8 16.3 0 20.1 0 24s.8 7.7 2.4 10.8l7.9-6.1z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.5 0 12-2.1 16-5.7l-7.7-6c-2.1 1.4-4.9 2.4-8.3 2.4-6.3 0-11.8-3.6-13.7-8.7l-7.9 6.1C6.4 42.6 14.6 48 24 48z"
              />
            </svg>
          </span>
          <span>Sign in with Google</span>
        </button>

        <p className={styles.footerText}>
          Secure • Fast • Trusted
        </p>
      </div>
    </div>
  );
}
