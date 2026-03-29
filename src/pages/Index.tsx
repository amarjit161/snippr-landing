import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SalonListSection from "@/components/SalonListSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <SalonListSection />
    </div>
  );
};

export default Index;
