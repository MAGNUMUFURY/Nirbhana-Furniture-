
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[650px] overflow-hidden bg-[#e9e2d7]">

      <div className="grid min-h-[650px] lg:grid-cols-2">

        {/* Text Content */}
        <div className="flex flex-col justify-center px-8 py-20 lg:px-20">
          <span className="mb-6 text-xs font-semibold tracking-[0.35em] text-amber-800">
            CRAFTED WITH PURPOSE
          </span>

          <h1 className="max-w-xl text-5xl font-semibold leading-tight tracking-tight text-stone-900 md:text-6xl">
            Furniture That
            <span className="block font-normal italic text-amber-800">
              Tells Your Story.
            </span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-8 text-stone-600">
            Discover timeless furniture crafted with quality materials,
            thoughtful details, and a passion for creating beautiful spaces.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/katalog"
              className="bg-stone-900 px-8 py-4 text-xs font-semibold tracking-widest text-white transition hover:bg-amber-800"
            >
              DISCOVER COLLECTION
            </Link>

            <Link
              href="/tentang"
              className="border border-stone-500 px-8 py-4 text-xs font-semibold tracking-widest text-stone-800 transition hover:bg-white"
            >
              OUR STORY
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="relative min-h-[400px] lg:min-h-full">
          <img
            src="/images/hero-furniture.jpg"
            alt="Interior furniture Nirbana Furniture"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}
