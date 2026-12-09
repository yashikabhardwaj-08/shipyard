import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ShipYard | Shoe Store",
  description: "Explore stylish shoes, sneakers, boots and sandals at ShipYard.",
};

export default function Home() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>ShipYard Store</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </main>
  );
}

