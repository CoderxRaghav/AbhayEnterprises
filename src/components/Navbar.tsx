

// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import styles from "./Navbar.module.css";

// export default function Navbar() {
//   const [cartCount, setCartCount] = useState(0);

//   useEffect(() => {
//     const updateCartCount = () => {
//       const storedCart = localStorage.getItem("cart");

//       if (!storedCart) {
//         setCartCount(0);
//         return;
//       }

//       try {
//         const cart = JSON.parse(storedCart);
//         const count = cart.reduce(
//           (sum: number, item: any) => sum + item.quantity,
//           0
//         );
//         setCartCount(count);
//       } catch {
//         setCartCount(0);
//       }
//     };

//     // Initial load
//     updateCartCount();

//     // Listen for cart updates
//     window.addEventListener("storage", updateCartCount);

//     return () => {
//       window.removeEventListener("storage", updateCartCount);
//     };
//   }, []);

//   return (
//     <header className={styles.navbar}>
//       <div className={styles.container}>
//         {/* Logo */}
//         <Link href="/" className={styles.logoWrapper}>
//           <Image
//             src="/logo/aquapurelogo.png"
//             alt="AquaPure Logo"
//             width={120}
//             height={90}
//             priority
//           />
//           <span className={styles.logoText}>AquaPure</span>
//         </Link>

//         {/* Navigation */}
//         <nav className={styles.nav}>
//           <Link href="/">Home</Link>
//           <Link href="/services">Services</Link>
//           <Link href="/products">Products</Link>
//           <Link href="/booking">Book Service</Link>
//           <Link href="/connect">Contact Us</Link>

//           {/* Cart */}
//           <Link href="/cart" style={{ position: "relative" }}>
//             🛒
//             {cartCount > 0 && (
//               <span
//                 style={{
//                   position: "absolute",
//                   top: "-6px",
//                   right: "-10px",
//                   background: "#ef4444",
//                   color: "#fff",
//                   borderRadius: "50%",
//                   padding: "2px 6px",
//                   fontSize: "12px",
//                   fontWeight: 600,
//                 }}
//               >
//                 {cartCount}
//               </span>
//             )}
//           </Link>
//         </nav>
//       </div>
//     </header>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  const updateCartCount = () => {
    const stored = localStorage.getItem("cart");
    const cart = stored ? JSON.parse(stored) : [];
    const count = cart.reduce(
      (sum: number, item: any) => sum + item.quantity,
      0
    );
    setCartCount(count);
  };

  useEffect(() => {
    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    return () => window.removeEventListener("storage", updateCartCount);
  }, []);

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logoWrapper}>
          <Image
            src="/logo/aquapurelogo.png"
            alt="AquaPure Logo"
            width={120}
            height={90}
            priority
          />
          <span className={styles.logoText}>AquaPure</span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/products">Products</Link>
          <Link href="/booking">Book Service</Link>
          <Link href="/connect">Contact Us</Link>

          <Link href="/cart" style={{ position: "relative" }}>
            🛒
            {cartCount > 0 && (
              <span className={styles.cartBadge}>{cartCount}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
