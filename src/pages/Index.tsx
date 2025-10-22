import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import AIAssistant from "@/components/AIAssistant";
import Testimonials from "@/components/Testimonials";
import Fundraising from "@/components/Fundraising";
import AILeads from "@/components/AILeads";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingChatbot from "@/components/FloatingChatbot";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <AIAssistant />
      <AILeads />
      <Testimonials />
      <Fundraising />
      <FAQ />
      <Footer />
      <FloatingChatbot />
    </div>
  );
};

export default Index;
