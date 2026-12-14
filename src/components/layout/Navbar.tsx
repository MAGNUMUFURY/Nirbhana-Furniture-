"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/katalog" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#faf9f6]">
      <nav className="flex h-16 w-full items-center justify-between pr-4 md:h-20 md:pr-6 lg:pr-10">
        <Link
          href="/"
          aria-label="Nirbhana Furniture — Home"
          onClick={() => setIsOpen(false)}
          className="relative block h-full w-40 shrink-0 overflow-hidden bg-[#30150c] md:w-48"
        >
          <Image
            src="/logo/nirbhana logo.png"
            alt="Nirbhana Furniture"
            fill
            sizes="(min-width: 768px) 192px, 160px"
            className="object-cover object-center"
          />
        </Link>

        <div className="hidden items-center gap-5 md:flex lg:gap-10">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-stone-600 transition-colors hover:text-amber-800"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/katalog"
          className="hidden bg-[#32170f] px-4 py-3 text-xs font-semibold tracking-widest text-white transition-colors hover:bg-amber-800 md:block lg:px-6"
        >
          EXPLORE COLLECTION
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-11 w-11 items-center justify-center text-2xl text-stone-900 md:hidden"
        >
          {isOpen ? "×" : "☰"}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-stone-200 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.href}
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