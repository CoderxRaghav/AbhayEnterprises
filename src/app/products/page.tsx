// import Navbar from "@/components/Navbar";

// export default function ProductsPage() {
//   return (
//     <>
//       <Navbar />
//       <main style={{ padding: "80px 24px", maxWidth: "1200px", margin: "auto" }}>
//         <h1 style={{ fontSize: "36px", marginBottom: "16px" }}>
//           RO Purifiers & Filters
//         </h1>
//         <p style={{ color: "#64748b" }}>
//           Explore RO purifiers, replacement filters, and accessories.
//         </p>
//       </main>
//     </>
//   );
// }
// export default function ProductsPage() {
//   return (
//     <main style={{ padding: "80px" }}>
//       <h1>Products Page</h1>
//     </main>
//   );
// }
// export default function ProductsPage() {
//   return <h1>Products Works</h1>;
// }
import Navbar from "@/components/Navbar";
import ProductsGrid from "@/components/ProductsGrid";

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main
        style={{
          padding: "120px 24px",
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        <h1 style={{ fontSize: "36px", marginBottom: "12px" }}>
          AquaPure Products
        </h1>
        <p style={{ color: "#64748b" }}>
          Premium RO purifiers and genuine accessories
        </p>

        <ProductsGrid />
      </main>
    </>
  );
}

