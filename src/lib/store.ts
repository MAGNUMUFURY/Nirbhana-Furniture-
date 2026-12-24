// Isi dengan nomor WhatsApp bisnis, misalnya format 628xxxxxxxxxx.
const whatsappNumber: string = "088987083097";

// Gunakan ID yang sama dengan products.ts. Masukkan rupiah tanpa titik.
// Contoh format angka: 2500000. null berarti harga belum diberikan.
const prices: Record<string, number | null> = {
  "dining-table": 4000000,
  "lounge-chair": 3500000,
  sideboard: 4500000,
};

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function productPrice(id: string) {
  const price = prices[id];
  if (typeof price !== "number" || !Number.isSafeInteger(price) || price <= 0) {
    return "Price on request";
  }
  return rupiah.format(price);
}

export function whatsappLink(message: string) {
  const phone = whatsappNumber.replace(/[\s()+-]/g, "").replace(/^0/, "62");
  if (!/^[1-9]\d{7,14}$/.test(phone)) return null;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
