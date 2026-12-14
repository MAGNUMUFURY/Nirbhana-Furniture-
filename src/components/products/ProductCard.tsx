import Image from "next/image";
import Link from "next/link";
import type { products } from "@/src/lib/products";

type ProductCardProps = {
  product: (typeof products)[number];
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/katalog/${product.id}`}
      aria-label={`View product: ${product.name}`}
      className="group flex h-full flex-col bg-[#f0ebe3] text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
          {product.category}
        </p>

        <h3 className="mt-2 text-3xl font-medium">{product.name}</h3>

        <p className="mt-3 flex-1 leading-7 text-stone-600">
          {product.description}
        </p>

        <span className="mt-5 text-sm font-semibold text-[#32170f] group-hover:underline">
          View product <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}