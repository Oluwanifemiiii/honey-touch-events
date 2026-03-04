import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import AboutPreview from "@/components/home/AboutPreview";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import TestimonialsPreview from "@/components/home/TestimonialsPreview";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen">
      {/* Noise Overlay for luxury texture */}
      <div className="noise-overlay" />
      
      <Navigation />
      
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutPreview />
        <PortfolioPreview />
        <TestimonialsPreview />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
