import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>404</h1>

      <p>Product not found.</p>

      <Link href="/">Go back Home</Link>
    </main>
  );
}
