import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`}>
      <div
        style={{
          border: "1px solid #ddd",
          padding: "16px",
          borderRadius: "8px",
        }}
      >
        <Image
          src={product.image}
          alt={product.name}
          width={200}
          height={200}
          sizes="(max-width: 640px) 250px, 200px"
          priority={product.id === "wave-runner"}

        />

        <h2>{product.name}</h2>

        <p>{product.category}</p>

        <p>${product.price}</p>
      </div>
    </Link>
  );
}
