import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import UploadSection from "@/components/UploadSection";
import DiseaseInfoSection from "@/components/DiseaseInfoSection";
import PrecautionsSection from "@/components/PrecautionsSection";
import PerformanceSection from "@/components/PerformanceSection";
import TechStackSection from "@/components/TechStackSection";
import Footer from "@/components/Footer";
import FarmingBackground from "@/components/FarmingBackground";

const Index = () => {
  return (
    <main className="min-h-screen relative">
      <FarmingBackground />
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <AboutSection />
        <HowItWorksSection />
        <UploadSection />
        <DiseaseInfoSection />
        <PrecautionsSection />
        <PerformanceSection />
        <TechStackSection />
        <Footer />
      </div>
    </main>
  );
};

export default Index;