import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, BarChart2, PieChart, LineChart, Cpu } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-background">
      
      {/* --- Animated Premium Background ---
        Incorporates soft gradients, floating blobs, and subtle data visualization icons. 
      */}
      <div className="absolute inset-0">
        
        {/* Soft Gradient Overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/90 z-0"></div>

        {/* Floating Animated Blobs */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* Data Visualization Props (Chart Icons) */}
        
        {/* Top-Left Bar Chart (Data Ascent) */}
        <div className="absolute top-16 left-16 text-primary/30 transform -rotate-12 hidden lg:block">
          <BarChart2 className="w-16 h-16 opacity-30 animate-pulse-slow" />
        </div>
        
        {/* Mid-Left Line Graph Detail (Trend Analysis) */}
        <div className="absolute top-1/2 left-10 transform -translate-y-1/2 text-secondary/30 hidden md:block">
          <LineChart className="w-20 h-20 opacity-20 animate-wiggle-slow" />
        </div>

        {/* Top-Right Pie Chart (Market Share / Allocation) */}
        <div className="absolute top-32 right-24 text-primary/30 transform rotate-45 hidden lg:block">
          <PieChart className="w-12 h-12 opacity-40 animate-spin-slow" />
        </div>

        {/* Bottom-Right CPU/AI Chip Icon (Tech Core) */}
        <div className="absolute bottom-16 right-16 text-muted-foreground/30 hidden lg:block">
          <Cpu className="w-16 h-16 opacity-20 animate-bounce-slow" />
        </div>

        {/* Bottom-Left Abstract Lines */}
        <div className="absolute bottom-10 left-48 hidden sm:block">
            <div className="w-16 h-1 bg-secondary/30 rounded-full"></div>
            <div className="w-12 h-1 bg-primary/30 rounded-full mt-2 ml-4"></div>
            <div className="w-20 h-1 bg-primary/30 rounded-full mt-2"></div>
        </div>
        
      </div>

      {/* --- Main Content --- */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Tagline */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Business Growth</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <span className="bg-gradient-primary bg-clip-text text-transparent">Sales</span>
            {" • "}
            <span className="bg-gradient-secondary bg-clip-text text-transparent">Marketing</span>
            {" • "}
            <span className="bg-gradient-rainbow bg-clip-text text-transparent">Customer Support</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Transform your business with AI-powered automation.<br />
            Talk to Sales and Start Your Free Trial Today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:shadow-glow-primary transition-all hover:scale-105 text-lg px-8 py-6 group"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="hover:shadow-glow-secondary transition-all hover:scale-105 text-lg px-8 py-6"
            >
              Talk to Sales
            </Button>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-8 mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">250K+</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-secondary bg-clip-text text-transparent mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold bg-gradient-rainbow bg-clip-text text-transparent mb-2">4.5x</div>
              <div className="text-sm text-muted-foreground">ROI Average</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;