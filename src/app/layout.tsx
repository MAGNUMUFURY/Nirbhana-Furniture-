import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/src/components/layout/Navbar";
import Hero from "@/src/components/home/Hero";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nirbhana Furniture",
  description: "Furniture crafted with quality and purpose.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <Suspense
          fallback={
            <div aria-hidden="true" className="h-40 bg-stone-900 md:h-56" />
          }
        >
          <Hero />
        </Suspense>
        {children}
      </body>
    </html>
  );
}