"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Hero() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isCollection = pathname === "/katalog";

  return (
    <div
      className={`relative isolate flex overflow-hidden bg-stone-900 ${
        isHome
          ? "min-h-[560px] items-end md:min-h-[650px] md:items-center"
          : "h-40 md:h-56"
      }`}
    >
      <Image
        src="/images/hero/hero-01.png"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-[62%_60%] md:object-[center_60%]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/50 to-black/10 md:bg-linear-to-r md:from-black/80 md:via-black/45 md:to-transparent"
      />

      {isHome && (
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-14 text-white md:px-10 md:py-24">
          <div className="max-w-xl">
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-amber-200">
              TEAK FURNITURE
            </p>

            <h1 className="text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
              Furniture That
              <span className="block font-serif font-normal italic">
                Tells Your Story.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-7 text-stone-100 md:text-lg">
              Discover teak dining tables, lounge chairs, and sideboards from
              our family furniture business.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/katalog"
                className="inline-flex items-center bg-white px-6 py-3 text-sm font-semibold text-stone-900 transition-colors hover:bg-amber-100"
              >
                Discover collection
              </Link>

              <Link
                href="/#about"
                className="inline-flex items-center border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                Our story
              </Link>
            </div>
          </div>
        </div>
      )}

      {isCollection && (
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-6 py-5 text-white md:px-10">
          <h1 className="font-serif text-4xl leading-tight md:text-6xl">
            Our Teak Collection
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-stone-100 md:text-base">
            Explore dining tables, lounge chairs, and sideboards from Nirbhana
            Furniture.
          </p>
        </div>
      )}
    </div>
  );
}