// "use client";

// import styles from "./ProductCard.module.css";

// type Product = {
//   name: string;
//   price: string;
//   description: string;
// };

// export default function ProductCard({ name, price, description }: Product) {
//   return (
//     <div className={styles.card}>
//       <div className={styles.glow}></div>

//       <h3>{name}</h3>
//       <p className={styles.desc}>{description}</p>
//       <span className={styles.price}>{price}</span>

//       <button>Add to Cart</button>
//     </div>
//   );
// }
// "use client";

// import Image from "next/image";
// import styles from "./ProductCard.module.css";

// type Product = {
//   name: string;
//   price: number; // ✅ number, not string
//   description: string;
//   image: string;
// };

// export default function ProductCard({
//   name,
//   price,
//   description,
//   image,
// }: Product) {

//   const handleAddToCart = () => {
//     try {
//       const storedCart = localStorage.getItem("cart");
//       let cart = storedCart ? JSON.parse(storedCart) : [];

//       const existingIndex = cart.findIndex(
//         (item: any) => item.name === name
//       );

//       if (existingIndex !== -1) {
//         cart[existingIndex].quantity += 1;
//       } else {
//         cart.push({
//           name,
//           price,
//           image,
//           quantity: 1,
//         });
//       }

//       localStorage.setItem("cart", JSON.stringify(cart));

//       // 🔥 Instantly update navbar cart count
//       window.dispatchEvent(new Event("storage"));
//     } catch (error) {
//       alert("Something went wrong. Please try again.");
//     }
//   };

//   return (
//     <div className={styles.card}>
//       {/* Glow background */}
//       <div className={styles.glow}></div>

//       {/* Product Image */}
//       <div className={styles.imageWrapper}>
//         <Image
//           src={image}
//           alt={name}
//           width={180}
//           height={180}
//           priority
//           className={styles.image}
//         />
//       </div>

//       {/* Product Info */}
//       <h3>{name}</h3>
//       <p className={styles.desc}>{description}</p>
//       <span className={styles.price}>₹{price}</span>

//       <button onClick={handleAddToCart}>
//         Add to Cart
//       </button>
//     </div>
//   );
// }

// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import styles from "./ProductCard.module.css";

// type Product = {
//   name: string;
//   price: string;
//   description: string;
//   image: string;
// };

// export default function ProductCard({
//   name,
//   price,
//   description,
//   image,
// }: Product) {
//   const [loading, setLoading] = useState(false);
//   const [added, setAdded] = useState(false);

//   const handleAddToCart = async () => {
//     if (loading) return;

//     setLoading(true);

//     try {
//       const res = await fetch("/api/cart/add", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ name, price, image }),
//       });

//       if (!res.ok) throw new Error();

//       setAdded(true);

//       // Reset button after 1 second
//       setTimeout(() => {
//         setAdded(false);
//       }, 1000);
//     } catch {
//       alert("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className={styles.card}>
//       <div className={styles.imageWrapper}>
//         <Image src={image} alt={name} width={180} height={180} />
//       </div>

//       <h3>{name}</h3>
//       <p className={styles.desc}>{description}</p>
//       <span className={styles.price}>{price}</span>

//       <button
//         onClick={handleAddToCart}
//         disabled={loading}
//         className={added ? styles.added : ""}
//       >
//         {added ? "✓ Added" : loading ? "Adding..." : "Add to Cart"}
//       </button>
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./ProductCard.module.css";

type Product = {
  name: string;
  price: number;
  description: string;
  image: string;
};

export default function ProductCard({
  name,
  price,
  description,
  image,
}: Product) {
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    try {
      setAdding(true);

      const stored = localStorage.getItem("cart");
      const cart = stored ? JSON.parse(stored) : [];

      const index = cart.findIndex((item: any) => item.name === name);

      if (index !== -1) {
        cart[index].quantity += 1;
      } else {
        cart.push({
          name,
          price: Number(price),
          quantity: 1,
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      // visual feedback
      setAdded(true);

      // update navbar count
      window.dispatchEvent(new Event("storage"));

      // reset button
      setTimeout(() => {
        setAdded(false);
        setAdding(false);
      }, 800);
    } catch (err) {
      setAdding(false);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={name}
          width={180}
          height={180}
          className={styles.image}
        />
      </div>

      <h3>{name}</h3>
      <p className={styles.desc}>{description}</p>
      <span className={styles.price}>₹{price}</span>

      <button
        onClick={handleAddToCart}
        disabled={adding}
        className={added ? styles.added : ""}
      >
        {adding ? "Adding..." : added ? "Added ✓" : "Add to Cart"}
      </button>
    </div>
  );
}
