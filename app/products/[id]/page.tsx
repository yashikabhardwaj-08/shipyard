import { getProduct, products } from "../../data/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";
import dynamic from "next/dynamic";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p>Loading reviews...</p>,
});

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | ShipYard",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: PageProps) {
  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main style={{ padding: "40px" }}>
      <Image
        src={product.image}
        alt={product.name}
        width={300}
        height={300}
      />

      <h1>{product.name}</h1>

      <p>{product.category}</p>

      <p>{product.description}</p>

      <h2>${product.price}</h2>
      <Reviews />
    </main>
  );
}
