import Link from "next/link";
import { products } from "@/src/lib/products";

type FeaturedProductsProps = {
  title?: string;
};

export default function FeaturedProducts({
  title = "Featured Collection",
}: FeaturedProductsProps) {
  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="bg-[#faf9f6] px-8 py-16 lg:px-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="collection-heading"
          className="text-4xl font-semibold tracking-tight text-stone-900 md:text-5xl"
        >
          {title}
        </h2>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <li
              key={product.id}
              className="flex flex-col border-t-2 border-amber-800 bg-[#f0ebe3] p-6 lg:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
                {product.category}
              </p>

              <h3 className="mt-5 text-3xl font-medium text-stone-900">
                {product.name}
              </h3>

              <p className="mt-3 flex-1 leading-7 text-stone-600">
                {product.description}
              </p>

              <Link
                href={`/katalog/${product.id}`}
                aria-label={`View product: ${product.name}`}
                className="mt-6 inline-flex self-start items-center gap-2 border border-stone-700 px-4 py-2 text-sm font-semibold text-stone-900 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                View product <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}