// import Navbar from "@/components/Navbar";

// export default function ServicesPage() {
//   return (
//     <>
//       <Navbar />
//       <main style={{ padding: "80px 24px", maxWidth: "1200px", margin: "auto" }}>
//         <h1 style={{ fontSize: "36px", marginBottom: "16px" }}>
//           RO Services
//         </h1>
//         <p style={{ color: "#64748b" }}>
//           Book RO repair, servicing, filter replacement, or AMC plans.
//         </p>
//       </main>
//     </>
//   );
// }
 "use client";

// import { useRouter } from "next/navigation";
// import styles from "./Services.module.css";
// import Navbar from "@/components/Navbar";
// import Services from "@/components/Services";

// export default function ServicesPage() {
//   return (
//     <>
//       <Navbar />
//       <Services />
//     </>
//   );
// }


// export default function Services() {
//   const router = useRouter();

//   return (
//     <section className={styles.section}>
//       <h2 className={styles.heading}>Our Services</h2>

//       <div className={styles.grid}>
//         <div className={styles.card} onClick={() => router.push("/products")}>
//           <h3>Buy RO Purifier</h3>
//           <p>Choose the best RO system for your water type</p>
//         </div>

//         <div className={styles.card} onClick={() => router.push("/booking")}>
//           <h3>RO Service & Repair</h3>
//           <p>Quick repair and servicing by trained technicians</p>
//         </div>

//         <div className={styles.card} onClick={() => router.push("/booking")}>
//           <h3>Filter Replacement</h3>
//           <p>Original filter replacement at the right time</p>
//         </div>

//         <div className={styles.card} onClick={() => router.push("/booking")}>
//           <h3>AMC Plans</h3>
//           <p>Annual maintenance for worry-free clean water</p>
//         </div>
//       </div>
//     </section>
//   );
// }

import Navbar from "@/components/Navbar";
import ServicesHero from "@/components/ServicesHero";
import ServicesList from "@/components/ServicesList";

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <ServicesHero />
      <ServicesList />
    </>
  );
}
