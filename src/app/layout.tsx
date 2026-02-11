"use client";

import "@/app/globals.css";
import { useEffect, useState } from "react";
import Preloader from "@/components/Preloader";
import Providers from "./providers";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 3300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="en">
      <body>
        <Providers>
          {showLoader && <Preloader />}
          {!showLoader && children}
        </Providers>
      </body>
    </html>
  );
}
