"use client";

import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { LuArmchair, LuRuler } from "react-icons/lu";
import { whatsappLink } from "@/src/lib/store";

type ProductInfo = {
  name: string;
  category: string;
  material: string;
  finishing: string;
  price: string;
};

type Props = {
  product?: ProductInfo;
};

export default function WhatsAppContact({ product }: Props) {
  // Pesan WhatsApp untuk homepage
  const inquiry = whatsappLink(
    "Halo Nirbhana Furniture, saya ingin bertanya mengenai koleksi furniture Anda."
  );

  const custom = whatsappLink(
    "Halo Nirbhana Furniture, saya ingin berkonsultasi mengenai pembuatan furniture custom."
  );

  // Pesan WhatsApp otomatis untuk detail produk
  function handleWhatsApp(type: "product" | "custom") {
    if (!product) return;

    const productUrl =
      window.location.origin + window.location.pathname;

    const specifications = [
      `*Nama Produk:* ${product.name}`,
      `*Kategori:* ${product.category}`,
      `*Material:* ${product.material}`,
      `*Finishing:* ${product.finishing}`,
      `*Harga:* ${product.price}`,
    ].join("\n");

    const message =
      type === "product"
        ? `Halo Nirbhana Furniture 👋

Saya tertarik dengan produk berikut.

*DETAIL PRODUK*
${specifications}

*Link Produk:*
${productUrl}

Apakah produk ini tersedia? Saya ingin mengetahui informasi mengenai pemesanan, waktu pengerjaan, dan pengiriman.

Terima kasih.`
        : `Halo Nirbhana Furniture 👋

Saya ingin berkonsultasi mengenai pembuatan furniture custom dengan referensi produk berikut.

*REFERENSI PRODUK*
${specifications}

*Link Produk:*
${productUrl}

Saya ingin mendiskusikan perubahan ukuran, desain, finishing, dan estimasi biaya pembuatannya.

Terima kasih.`;

    const url = whatsappLink(message);

    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  // Apabila nomor WhatsApp belum dikonfigurasi
  if (!inquiry || !custom) {
    return product ? (
      <a
        href="/#contact"
        className="inline-block py-3 font-semibold underline"
      >
        Contact Nirbhana
      </a>
    ) : null;
  }

  // ==========================================
  // WHATSAPP HALAMAN VIEW PRODUCT
  // ==========================================

  if (product) {
    return (
      <div className="mt-8 flex flex-col gap-3">

        {/* Tombol konsultasi produk */}
        <button
          type="button"
          onClick={() => handleWhatsApp("product")}
          className="group flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-[#32170f] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#128c50]"
        >
          <FaWhatsapp size={23} />

          <span>Chat via WhatsApp</span>

          <FiArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </button>

        {/* Tombol konsultasi custom */}
        <button
          type="button"
          onClick={() => handleWhatsApp("custom")}
          className="flex min-h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-[#32170f]/30 px-6 py-4 text-sm font-medium text-[#32170f] transition-all duration-300 hover:border-[#32170f] hover:bg-[#eee8df]"
        >
          <LuRuler size={19} />

          Request custom furniture
        </button>

      </div>
    );
  }

  // ==========================================
  // WHATSAPP HALAMAN HOMEPAGE
  // ==========================================

  const options = [
    {
      title: "Product inquiry",
      description: "Explore our teak collection",
      href: inquiry,
      icon: LuArmchair,
    },
    {
      title: "Custom furniture",
      description: "Discuss your ideas with us",
      href: custom,
      icon: LuRuler,
    },
  ];

  return (
    <details className="group fixed right-5 bottom-6 z-[60] md:right-8 md:bottom-8">

      {/* Ikon WhatsApp mengambang */}
      <summary
        aria-label="WhatsApp chat options"
        className="flex size-14 cursor-pointer list-none items-center justify-center rounded-full bg-[#128c50] text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#0e7542] group-open:bg-[#32170f] [&::-webkit-details-marker]:hidden"
      >
        <FaWhatsapp
          size={30}
          className="group-open:hidden"
        />

        <FiX
          size={25}
          className="hidden group-open:block"
        />
      </summary>

      {/* Popup WhatsApp */}
      <div className="absolute right-0 bottom-full mb-4 w-[320px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-stone-200 bg-[#faf9f6] shadow-[0_12px_45px_rgba(50,23,15,0.14)]">

        <div className="px-6 pt-6 pb-5">
          <h3 className="font-serif text-2xl tracking-tight text-[#32170f]">
            Chat with Nirbhana
          </h3>

          <p className="mt-1 text-sm text-stone-500">
            How can we help you?
          </p>
        </div>

        <div className="px-3 pb-3">
          {options.map((option) => {
            const Icon = option.icon;

            return (
              <a
                key={option.title}
                href={option.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/item flex items-center gap-3 rounded-xl px-3 py-4 transition-colors duration-300 hover:bg-[#eee8df]"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eee8df] text-[#613b27] transition-colors duration-300 group-hover/item:bg-[#32170f] group-hover/item:text-white">
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#32170f]">
                    {option.title}
                  </p>

                  <p className="mt-1 text-xs text-stone-500">
                    {option.description}
                  </p>
                </div>

                <FiArrowUpRight
                  size={18}
                  className="shrink-0 text-stone-400 transition-all duration-300 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-[#32170f]"
                />
              </a>
            );
          })}
        </div>
      </div>
    </details>
  );
}