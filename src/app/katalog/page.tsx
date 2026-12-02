import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import FeaturedProducts from "@/src/components/home/FeaturedProducts";

export default function CatalogPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#faf9f6]">
        <header className="bg-[#e9e2d7] px-8 py-16 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-5xl font-semibold tracking-tight text-stone-900">
              Furniture Catalog
            </h1>
          </div>
        </header>

        <FeaturedProducts title="All Products" />
      </main>

      <Footer />
    </>
  );
}