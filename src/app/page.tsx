import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import Features from "@/components/landing/features";
import TopWeakLinks from "@/components/landing/top-weak-links";
import BeforeAfter from "@/components/landing/before-after";
import HowItWorks from "@/components/landing/how-it-works";
import Pricing from "@/components/landing/pricing";
import Faqs from "@/components/landing/faqs";
import Cta from "@/components/landing/cta";
import Footer from "@/components/landing/footer";

export default function Home() {
  return (
    <main className="bg-white text-black">
      <Navbar />
      <Hero />
      <Features />
      <TopWeakLinks />
      <BeforeAfter />
      <HowItWorks />
      <Pricing />
      <Faqs />
      <Cta />
      <Footer />
    </main>
  );
}