import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/src/components/layout/Footer";
import ProductGallery from "@/src/components/products/ProductGallery";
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

  const photos = [
    { src: product.image, alt: product.imageAlt },
    ...product.gallery,
  ];

  return (
    <>
      <main className="bg-[#faf9f6] text-stone-900">
        <div className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-12">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-2 text-sm text-stone-700 hover:underline"
          >
            <span aria-hidden="true">←</span>
            Back to collection
          </Link>

          <article className="mt-6 grid items-start gap-8 md:grid-cols-[1.2fr_1fr] lg:gap-16">
            <ProductGallery
              key={product.id}
              name={product.name}
              photos={photos}
            />

            <div className="md:pt-4">
              <h1 className="font-serif text-4xl leading-tight text-[#32170f] md:text-6xl">
                {product.name}
              </h1>

              <p className="mt-5 max-w-md text-base leading-8 text-stone-600 lg:text-lg">
                {product.description}
              </p>

              <h2 className="mt-9 text-lg font-semibold text-[#32170f]">
                Product details
              </h2>

              <dl className="mt-3 divide-y divide-stone-300 border-y border-stone-300 text-sm">
                <div className="grid grid-cols-2 gap-4 py-4">
                  <dt className="text-stone-600">Material</dt>
                  <dd className="font-medium">{product.material}</dd>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4">
                  <dt className="text-stone-600">Category</dt>
                  <dd className="font-medium">{product.category}</dd>
                </div>

              <div className="grid grid-cols-2 gap-4 py-4">
                <dt className="text-stone-600">Finish</dt>
                <dd className="font-medium">{product.finishing}</dd>
            </div>
            
              </dl>

              <Link
                href="/#contact"
                className="mt-8 inline-flex bg-[#32170f] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-900"
              >
                Contact Nirbhana
              </Link>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}