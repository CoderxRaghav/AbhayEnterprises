// // import Navbar from "@/components/Navbar";
// // import Hero from "@/components/Hero";
// // import Services from "@/components/Services";
// // import Footer from "@/components/Footer";
// // import Link from "next/link";
// // import styles from "./page.module.css";
// // import ClientLayout from "@/components/ClientLayout";

// // export default function Home() {
// //   return (
// //     <ClientLayout>
// //       <Navbar />

// //       <main>
// //         <Hero />
// //         <Services />

// //         <section className={styles.ctaSection}>
// //           <Link href="/connect">
// //             <button className={styles.ctaButton}>
// //               Contact Us
// //             </button>
// //           </Link>
// //         </section>
// //       </main>

// //       <Footer />
// //     </ClientLayout>
// //   );
// // }

// import Hero from "@/components/Hero";
// import Services from "@/components/Services";
// import Link from "next/link";
// import styles from "./page.module.css";

// export default function Home() {
//   return (
//     <main>
//       <Hero />
//       <Services />

//       <section className={styles.ctaSection}>
//         <Link href="/connect">
//           <button className={styles.ctaButton}>
//             Contact Us
//           </button>
//         </Link>
//       </section>
//     </main>
//   );
// }

// import TrustStrip from "@/components/TrustStrip";

// import Hero from "@/components/Hero";
// import Services from "@/components/Services";
// import Link from "next/link";
// import styles from "./page.module.css";

// export default function Home() {
//   return (
//     <main>
//       <Hero />
      
// <TrustStrip />


//       <Services />

//       <section className={styles.ctaSection}>
//         <Link href="/connect">
//           <button className={styles.ctaButton}>
//             Contact Us
//           </button>
//         </Link>
//       </section>
//     </main>
//   );
// }

//--------------------------------------------------------
// import Hero from "@/components/Hero";
// import TrustStrip from "@/components/TrustStrip";
// import Services from "@/components/Services";
// import Link from "next/link";
// import styles from "./page.module.css";

// export default function Home() {
//   return (
//     <main className={styles.pageWrapper}>
//       <Hero />

//       <div className={styles.afterHero}>
//         <TrustStrip />
//         <Services />

//         <section className={styles.ctaSection}>
//           <Link href="/connect">
//             <button className={styles.ctaButton}>
//               Contact Us
//             </button>
//           </Link>
//         </section>
//       </div>
//     </main>
//   );
// }



import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import ClientLayout from "@/components/ClientLayout";
import Link from "next/link";
import styles from "./page.module.css";

//---------------------------------------------------------
export default function Home() {
  return (
    <ClientLayout>
      <main>
        <Hero />
        <TrustStrip />
        <Services />

        <section className={styles.ctaSection}>
          <Link href="/connect">
            <button className={styles.ctaButton}>
              Contact Us
            </button>
          </Link>
        </section>
      </main>
    </ClientLayout>
  );
}
