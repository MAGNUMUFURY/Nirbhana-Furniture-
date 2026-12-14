import Footer from "@/src/components/layout/Footer";
import ProductCard from "@/src/components/products/ProductCard";
import { products } from "@/src/lib/products";

export default function CatalogPage() {
  return (
    <>
      <main className="min-h-screen bg-[#faf9f6]">
        <section
          aria-labelledby="catalog-products"
          className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-14"
        >
          <h2
            id="catalog-products"
            className="mb-6 text-2xl font-semibold text-[#32170f]"
          >
            All products ({products.length})
          </h2>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </>
  );
}