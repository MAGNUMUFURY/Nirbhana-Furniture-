
"use client";

import { useState } from "react";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/#collection" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-[#faf9f6]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

        <Link href="/" className="leading-none">
          <span className="text-2xl font-bold tracking-[0.18em] text-stone-900">
            NIRBHANA<span className="text-amber-700">.</span>
          </span>
          <span className="mt-1 block text-[9px] tracking-[0.45em] text-stone-500">
            FURNITURE
          </span>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-stone-600 transition hover:text-amber-800"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/katalog"
          className="hidden bg-stone-900 px-6 py-3 text-xs font-semibold tracking-widest text-white transition hover:bg-amber-800 md:block"
        >
          EXPLORE COLLECTION
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl text-stone-900 md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? "×" : "☰"}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-stone-200 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-sm text-stone-700"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
