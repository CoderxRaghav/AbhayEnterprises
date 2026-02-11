// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// type CartItem = {
//   name: string;
//   price: number;
//   quantity: number;
// };

// export default function CartPage() {
//   const [cart, setCart] = useState<CartItem[]>([]);

//   // Load cart from localStorage
//   useEffect(() => {
//     const storedCart = localStorage.getItem("cart");
//     if (storedCart) {
//       setCart(JSON.parse(storedCart));
//     }
//   }, []);

//   // Save cart to localStorage whenever it changes
//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//   }, [cart]);

//   const increaseQty = (index: number) => {
//     const updated = [...cart];
//     updated[index].quantity += 1;
//     setCart(updated);
//   };

//   const decreaseQty = (index: number) => {
//     const updated = [...cart];
//     if (updated[index].quantity > 1) {
//       updated[index].quantity -= 1;
//       setCart(updated);
//     }
//   };

//   const removeItem = (index: number) => {
//     const updated = cart.filter((_, i) => i !== index);
//     setCart(updated);
//   };

//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <main style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>
//       <h1>Your Cart</h1>

//       {cart.length === 0 ? (
//         <p>
//           Cart is empty. <Link href="/products">Browse products</Link>
//         </p>
//       ) : (
//         <>
//           {cart.map((item, index) => (
//             <div
//               key={index}
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 padding: "12px 0",
//                 borderBottom: "1px solid #eee",
//               }}
//             >
//               <div>
//                 <strong>{item.name}</strong>

//                 <div style={{ marginTop: "6px", display: "flex", gap: "8px" }}>
//                   <button onClick={() => decreaseQty(index)}>-</button>
//                   <span>{item.quantity}</span>
//                   <button onClick={() => increaseQty(index)}>+</button>

//                   <button
//                     onClick={() => removeItem(index)}
//                     style={{
//                       marginLeft: "12px",
//                       color: "#ef4444",
//                       background: "none",
//                       border: "none",
//                       cursor: "pointer",
//                       fontWeight: 600,
//                     }}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>

//               <div>₹{item.price * item.quantity}</div>
//             </div>
//           ))}

//           <h2 style={{ marginTop: "20px" }}>Total: ₹{total}</h2>

//           <div style={{ marginTop: "24px" }}>
//             <a
//               href="tel:9129924980"
//               style={{
//                 display: "inline-block",
//                 background: "#0ea5e9",
//                 color: "#fff",
//                 padding: "12px 20px",
//                 borderRadius: "8px",
//                 textDecoration: "none",
//                 fontWeight: 600,
//               }}
//             >
//               📞 Call Dealer to Confirm Order
//             </a>
//           </div>
//         </>
//       )}
//     </main>
//   );
// }


//-------------------------------------------------------------------------------------


// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import styles from "./cart.module.css";

// type CartItem = {
//   name: string;
//   price: number;
//   quantity: number;
// };

// export default function CartPage() {
//   const [cart, setCart] = useState<CartItem[]>([]);

//   useEffect(() => {
//     const storedCart = localStorage.getItem("cart");
//     if (storedCart) {
//       setCart(JSON.parse(storedCart));
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart));
//     window.dispatchEvent(new Event("storage"));
//   }, [cart]);

//   const increaseQty = (index: number) => {
//     const updated = [...cart];
//     updated[index].quantity += 1;
//     setCart(updated);
//   };

//   const decreaseQty = (index: number) => {
//     const updated = [...cart];
//     if (updated[index].quantity > 1) {
//       updated[index].quantity -= 1;
//       setCart(updated);
//     }
//   };

//   const removeItem = (index: number) => {
//     setCart(cart.filter((_, i) => i !== index));
//   };

//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <main className={styles.page}>
//       <h1 className={styles.title}>Your Cart</h1>

//       {cart.length === 0 ? (
//         <div className={styles.empty}>
//           <p>Your cart is empty.</p>
//           <Link href="/products">Browse products</Link>
//         </div>
//       ) : (
//         <>
//           <div className={styles.cartList}>
//             {cart.map((item, index) => (
//               <div key={index} className={styles.card}>
//                 <div>
//                   <h3>{item.name}</h3>
//                   <p className={styles.price}>
//                     ₹{item.price} × {item.quantity}
//                   </p>

//                   <div className={styles.controls}>
//                     <button onClick={() => decreaseQty(index)}>-</button>
//                     <span>{item.quantity}</span>
//                     <button onClick={() => increaseQty(index)}>+</button>

//                     <button
//                       className={styles.remove}
//                       onClick={() => removeItem(index)}
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </div>

//                 <strong className={styles.subtotal}>
//                   ₹{item.price * item.quantity}
//                 </strong>
//               </div>
//             ))}
//           </div>

//           <div className={styles.summary}>
//             <div className={styles.totalRow}>
//               <span>Total Amount</span>
//               <strong>₹{total}</strong>
//             </div>

//             <a href="tel:9129924980" className={styles.callBtn}>
//               📞 Call Dealer to Confirm Order
//             </a>
//           </div>
//         </>
//       )}
//     </main>
//   );
// }

//-------------------------------------------------------------------------------------

// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";

// type CartItem = {
//   name: string;
//   price: number;
//   quantity: number;
// };

// export default function CartPage() {
//   const [cart, setCart] = useState<CartItem[]>([]);

//   const loadCart = () => {
//     const storedCart = localStorage.getItem("cart");
//     setCart(storedCart ? JSON.parse(storedCart) : []);
//   };

//   useEffect(() => {
//     loadCart();
//   }, []);

//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <main style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>
//       <h1>Your Cart</h1>

//       {cart.length === 0 ? (
//         <p>
//           Cart is empty. <Link href="/products">Browse products</Link>
//         </p>
//       ) : (
//         <>
//           {cart.map((item, index) => (
//             <div
//               key={index}
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 padding: "12px 0",
//                 borderBottom: "1px solid #eee",
//               }}
//             >
//               <div>
//                 <strong>{item.name}</strong>
//                 <div>Qty: {item.quantity}</div>
//               </div>
//               <div>₹{item.price * item.quantity}</div>
//             </div>
//           ))}

//           <h2 style={{ marginTop: "20px" }}>Total: ₹{total}</h2>

//           <a
//             href="tel:9129924980"
//             style={{
//               display: "inline-block",
//               marginTop: "24px",
//               background: "#0ea5e9",
//               color: "#fff",
//               padding: "12px 20px",
//               borderRadius: "8px",
//               textDecoration: "none",
//               fontWeight: 600,
//             }}
//           >
//             📞 Call Dealer to Confirm Order
//           </a>
//         </>
//       )}
//     </main>
//   );
// }

//--------------------------------------------
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./cart.module.css";

type CartItem = {
  name: string;
  price: number;
  quantity: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const loadCart = () => {
    const stored = localStorage.getItem("cart");
    setCart(stored ? JSON.parse(stored) : []);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const updateCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQty = (index: number) => {
    const updated = [...cart];
    updated[index].quantity += 1;
    updateCart(updated);
  };

  const decreaseQty = (index: number) => {
    const updated = [...cart];
    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
    } else {
      updated.splice(index, 1);
    }
    updateCart(updated);
  };

  const removeItem = (index: number) => {
    const updated = cart.filter((_, i) => i !== index);
    updateCart(updated);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className={styles.container}>
    
      <h1 className={styles.heading}>Your Cart</h1>

<div className={styles.trustLine}>
  <span className={styles.trustBadge}>Trusted by 1,000+ families</span>
  <span className={styles.trustBadge}>15+ years of RO expertise</span>
  <span className={styles.trustBadge}>Genuine spare parts</span>
  <span className={styles.trustBadge}>Reliable doorstep service</span>
</div>


      {cart.length === 0 ? (
        <p>
          Cart is empty. <Link href="/products">Browse products</Link>
        </p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className={styles.cartItem}>
              <div className={styles.itemInfo}>
                <div className={styles.itemName}>{item.name}</div>

                <div className={styles.qtyRow}>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => decreaseQty(index)}
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    className={styles.qtyBtn}
                    onClick={() => increaseQty(index)}
                  >
                    +
                  </button>

                  <button
                    className={styles.removeBtn}
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className={styles.price}>
                ₹{item.price * item.quantity}
              </div>
            </div>
          ))}

          <div className={styles.totalBox}>
            <span className={styles.totalText}>Total: ₹{total}</span>

            <a href="tel:9129924980" className={styles.callBtn}>
              📞 Call Dealer to Confirm
            </a>
          </div>
        </>
      )}
    </div>
  );
}
