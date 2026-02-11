import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FeaturedMeals from "@/components/FeaturedMeals";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";
import ReservationModal from "@/components/ReservationModal";

const Index = () => {
  const [reserveOpen, setReserveOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onReserve={() => setReserveOpen(true)} />
      <HeroSection onReserve={() => setReserveOpen(true)} />
      <AboutSection />
      <FeaturedMeals />
      <GallerySection />
      <Footer />
      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </div>
  );
};

export default Index;
