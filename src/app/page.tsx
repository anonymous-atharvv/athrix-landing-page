import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Technology from "@/components/Technology";
import Vision from "@/components/Vision";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-deep-black text-white selection:bg-brand-cyan selection:text-deep-black">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Technology />
      <Vision />
      <CTA />
      <Footer />
    </main>
  );
}
