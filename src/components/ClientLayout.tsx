// "use client";

// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";

// export default function ClientLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <>
//       <Navbar />
//       {children}
//       <Footer />
//     </>
//   );
// }

"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
      <WhatsAppButton />
      <Footer />
    </>
  );
}
