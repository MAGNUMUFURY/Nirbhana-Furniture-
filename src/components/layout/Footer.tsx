const whatsappNumber = "";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-stone-300 bg-[#eee8df] px-8 py-12 text-stone-900 lg:px-20"
    >
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
        <div>
          <p className="text-xl font-bold tracking-[0.18em]">
            NIRBHANA<span className="text-amber-700">.</span>
          </p>
          <p className="mt-1 text-xs tracking-[0.35em]">FURNITURE</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-3 text-sm leading-6 text-stone-700">
            Get in touch with our family about a piece from the collection.
          </p>

          {whatsappNumber && (
            <a
              href={`https://wa.me/${whatsappNumber}`}
              className="mt-4 inline-block font-semibold underline underline-offset-4"
            >
              Chat on WhatsApp
            </a>
          )}
        </div>
      </div>
    </footer>
  );
} 