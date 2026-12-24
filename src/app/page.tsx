import FeaturedProducts from "@/src/components/home/FeaturedProducts";
import AboutSection from "@/src/components/home/AboutSection";
import Footer from "@/src/components/layout/Footer";
import WhatsAppContact from "@/src/components/products/WhatsAppContact";

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-[#faf9f6]">
        <FeaturedProducts />
        <AboutSection />
      </main>

      <Footer />

      <WhatsAppContact />
    </>
  );
}