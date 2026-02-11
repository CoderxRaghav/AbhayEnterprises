import ProductCard from "@/components/ProductCard";
import styles from "./ProductsGrid.module.css";

const products = [
  {
    id: "aqua-blue-rain-ro",
    name: "Aqua Blue Rain RO",
    description: "Advanced RO + UV purifier for hard water",
    price: 10999,
    image: "/products/aqua-blue-rain.jpeg",
  },
  {
    id: "aqua-omega-ro",
    name: "Aqua Omega RO",
    description: "Compact RO purifier for small families",
    price: 9499,
    image: "/products/aqua-omega-ro.jpg",
  },
  {
    id: "lexpure-filter",
    name: "Lexpure Filter Cartridge",
    description: "High-quality RO filter cartridge",
    price: 499,
    image: "/products/lexpure-filter.jpeg",
  },
  {
    id: "ppre-filter",
    name: "Pre Filter",
    description: "A small digital pen tool used to check water quality. It measures the Total Dissolved Solids and tells if your water is pure or hard.",
    price: 199,
    image: "/products/prefilter.jpg",
  },
  {
    id: "amc-1-year",
    name: "AMC – 1 Year",
    description: "Annual maintenance with free services",
    price: 2499,
    image: "/products/amc.jpeg",
  },
   {
    id: "nexus-aquafresh",
    name: "NEXUS Aquafresh",
    description: "A popular, transparent wall-mounted purifier that uses multi-stage filtration to remove impurities and ensure your water is safe and sweet to drink.",
    price: 7499,
    image: "/products/nexusaquafresh.webp",
  },
   {
    id: "aquaguard-ritz",
    name: "AQUAGUARD Ritz",
    description: "A premium purifier featuring a stainless steel storage tank. It offers advanced protection (like UV and RO) and is known for its modern design.",
    price: 17999,
    image: "/products/aquaguard-ritz.jpg",
  },
  {
    id: "lexpure-motor-pump",
    name: "Lexpure Pump",
    description: "The engine inside the RO machine that creates water pressure. It pushes water through the fine membrane filters to ensure thorough cleaning.",
    price: 2099,
    image: "/products/lexpure motor pump.jpeg",
  },
  // add more products here if needed
   {
    id: "aquagrand-ro",
    name: "AQUAGRAND R.O",
    description: "A popular, wide-body water purifier with a large storage tank. It usually features a transparent water level indicator and multi-stage filtration.",
    price: 9999,
    image: "/products/aquagrandro.jpeg",
  },
    {
    id: "KENT Grand Plus",
    name: "KENT Grand Plus R.O",
    description: "A top-rated brand purifier known for its Mineral RO technology. It keeps essential natural minerals in the water while removing bacteria and viruses.",
    price: 18499,
    image: "/products/kentgrandplus.jpg",
  },
   {
    id: "nexus-ro",
    name: "NEXUS R.O.",
    description: "A reliable series of water purifiers known for effective cleaning. They typically combine RO, UV, and UF technologies",
    price: 10499,
    image: "/products/nexus-ro.jpg",
  },
  {
    id: "nexus-undersink",
    name: "NEXUS Undersink",
    description: "A purifier designed to fit hidden inside the cabinet under your kitchen sink. It saves counter space while providing the same high-quality filtered water",
    price: 19799,
    image: "/products/nexusundersink.jpg",
  },
  {
    id: "tds-meter",
    name: "TDS Meter",
    description: "A small digital pen tool used to check water quality. It measures the Total Dissolved Solids and tells if your water is pure or hard.",
    price: 199,
    image: "/products/tdsmeter.jpeg",
  },
  {
    id: "ionix water tank",
    name: "IONIX Waste Water Tank ",
    description: "A specialized 18-liter tank designed to collect the rejected waste water from your RO machine so it doesn't go down the drain.",
    price: 1399,
    image: "/products/wastewatertank.jpeg",
  },
];

export default function ProductsGrid() {
  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard
          key={product.name}
          name={product.name}
          price={product.price}
          description={product.description}
          image={product.image}
        />
      ))}
    </div>
  );
}
