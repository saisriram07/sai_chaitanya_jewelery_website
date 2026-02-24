
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CollectionsSection from "@/components/CollectionsSection";
import CustomDesignSection from "@/components/CustomDesignSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AiChatbot from "@/components/AiChatbot";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <CollectionsSection />
      <CustomDesignSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <AiChatbot />
    </div>
  );
};

export default Index;
