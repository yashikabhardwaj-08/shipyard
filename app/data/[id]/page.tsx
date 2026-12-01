import { getProduct, products } from "../../data/products";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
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
      <img
        src={product.image}
        alt={product.name}
        width={300}
      />

      <h1>{product.name}</h1>

      <p>{product.category}</p>

      <p>{product.description}</p>

      <h2>${product.price}</h2>
    </main>
  );
}
