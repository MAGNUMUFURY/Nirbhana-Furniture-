import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import Footer from "@/src/components/layout/Footer";
import ProductGallery from "@/src/components/products/ProductGallery";
import WhatsAppContact from "@/src/components/products/WhatsAppContact";

import { products } from "@/src/lib/products";
import { productPrice } from "@/src/lib/store";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

async function ProductDetails({ params }: ProductPageProps) {
  // Mengambil ID produk dari URL
  const { id } = await params;

  // Mencari produk berdasarkan ID
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  // Mengambil harga produk
  const price = productPrice(product.id);

  // Menggabungkan foto utama dan galeri
  const photos = [
    {
      src: product.image,
      alt: product.imageAlt,
    },
    ...product.gallery,
  ];

  // Informasi spesifikasi produk
  const details = [
    {
      label: "Material",
      value: product.material,
    },
    {
      label: "Finish",
      value: product.finishing,
    },
    {
      label: "Category",
      value: product.category,
    },
  ];

  return (
    <article className="mt-7 grid items-start gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">

      {/* Galeri produk */}
      <ProductGallery
        key={product.id}
        name={product.name}
        photos={photos}
      />

      {/* Informasi produk */}
      <div className="min-w-0 lg:pt-2">

        {/* Kategori */}
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-900">
          {product.category}
        </p>

        {/* Nama produk */}
        <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight md:text-6xl">
          {product.name}
        </h1>

        {/* Harga produk */}
        <p className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
          <span className="sr-only">Price </span>
          {price}
        </p>

        {/* Deskripsi produk */}
        <p className="mt-5 max-w-lg leading-7 text-stone-600">
          {product.description}
        </p>

        {/* Detail spesifikasi produk */}
        <section className="my-7 bg-[#f1ece4] px-5 py-5 md:px-7">

          <h2 className="mb-3 font-serif text-2xl">
            Product details
          </h2>

          <dl className="divide-y divide-[#32170f]/15 border-t border-[#32170f]/15">
            {details.map(({ label, value }) =>
              value ? (
                <div
                  key={label}
                  className="flex justify-between gap-4 py-3 text-sm last:pb-0"
                >
                  <dt className="text-stone-600">
                    {label}
                  </dt>

                  <dd className="text-right font-medium">
                    {value}
                  </dd>
                </div>
              ) : null
            )}
          </dl>
        </section>

        {/* WhatsApp otomatis berdasarkan produk */}
        <WhatsAppContact
          product={{
            name: product.name,
            category: product.category,
            material: product.material,
            finishing: product.finishing,
            price: price,
          }}
        />

      </div>
    </article>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <>
      <main className="bg-[#faf9f6] text-[#32170f]">
        <div className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-12">

          {/* Tombol kembali ke katalog */}
          <Link
            href="/katalog"
            className="inline-flex items-center gap-2 text-sm transition-colors hover:text-amber-800 hover:underline"
          >
            ← Back to collection
          </Link>

          {/* Loading halaman produk */}
          <Suspense
            fallback={
              <p className="py-12 text-stone-500">
                Loading product…
              </p>
            }
          >
            <ProductDetails params={params} />
          </Suspense>

        </div>
      </main>

      <Footer />
    </>
  );
}