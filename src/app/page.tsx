import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Hero from "@/src/components/home/Hero";
import FeaturedProducts from "@/src/components/home/FeaturedProducts";
import AboutSection from "@/src/components/home/AboutSection";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#faf9f6]">
        <Hero />
        <FeaturedProducts title="Our Featured Collection" />
        <AboutSection />
      </main>

      <Footer />
    </>
  );
}