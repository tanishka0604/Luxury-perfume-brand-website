import { useEffect, useState } from "react";
import { ShopProvider } from "./hooks/useShop";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedCollection from "./components/FeaturedCollection";
import LuxuryCollection from "./components/LuxuryCollection";
import BestSellers from "./components/BestSellers";
import WhyChooseUs from "./components/WhyChooseUs";
import Categories from "./components/Categories";
import Reviews from "./components/Reviews";
import PricingGiftSets from "./components/PricingGiftSets";
import Newsletter from "./components/Newsletter";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import FloatingParticles from "./components/FloatingParticles";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [loading]);

  return (
    <ShopProvider>
      <LoadingScreen show={loading} />
      <FloatingParticles />
      <Navbar />
      <main className="relative z-[2]">
        <Hero />
        <FeaturedCollection />
        <LuxuryCollection />
        <BestSellers />
        <WhyChooseUs />
        <Categories />
        <Reviews />
        <PricingGiftSets />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </ShopProvider>
  );
}
