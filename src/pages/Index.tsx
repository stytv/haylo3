import Navbar from "@/components/Navbar";
import AceternityHero from "@/components/AceternityHero";
import AceternityFeatures from "@/components/AceternityFeatures";
import AceternityCarouselSection from "@/components/AceternityCarousel";
import AceternityTestimonials from "@/components/AceternityTestimonials";
import AceternityCTA from "@/components/AceternityCTA";
import AceternityDock from "@/components/AceternityDock";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <AceternityHero />
      <AceternityFeatures />
      <AceternityCarouselSection />
      <AceternityTestimonials />
      <AceternityCTA />
      <Footer />
      <AceternityDock />
    </div>
  );
};

export default Index;
