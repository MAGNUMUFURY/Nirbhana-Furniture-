import Link from "next/link";
import ProductCard from "@/src/components/products/ProductCard";
import { products } from "@/src/lib/products";

type FeaturedProductsProps = {
  title?: string;
};

export default function FeaturedProducts({
  title = "Featured Collection",
}: FeaturedProductsProps) {
  const featuredProducts = products.slice(0, 3);

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="bg-[#faf9f6] px-6 py-16 md:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="collection-heading"
          className="font-serif text-4xl leading-tight text-stone-900 md:text-5xl"
        >
          {title}
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/katalog"
            className="inline-flex min-h-11 items-center gap-3 border border-[#32170f] px-6 py-3 text-sm font-semibold text-[#32170f] transition-colors hover:bg-[#f0ebe3] focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            View full collection
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}