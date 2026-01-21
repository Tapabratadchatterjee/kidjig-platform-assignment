import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy"; // New
import Features from "@/components/Features";
import CodeShowcase from "@/components/CodeShowcase";
import PricingCalculator from "@/components/PricingCalculator"; // New
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 selection:bg-purple-500/30">
      <Navbar />
      <Hero />
      <TrustedBy />         {/* Adds authority */}
      <Features />
      <CodeShowcase />
      <PricingCalculator /> {/* Adds interactivity */}
      <Footer />
    </main>
  );
}