import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import { products } from "@/src/lib/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#faf9f6] px-8 py-16 lg:px-20">
        <article className="mx-auto max-w-4xl">
          <Link
            href="/katalog"
            className="text-sm text-stone-600 underline underline-offset-4"
          >
            ← Back to catalog
          </Link>

          <p className="mt-12 text-xs font-semibold uppercase tracking-widest text-amber-800">
            {product.category}
          </p>

          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-stone-900">
            {product.name}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-stone-600">
            {product.description}
          </p>
        </article>
      </main>

      <Footer />
    </>
  );
}