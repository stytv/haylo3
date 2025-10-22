import { Brain, Users, TrendingUp, MessageCircle, Mail, BarChart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description: "Get real-time business intelligence and predictive analytics.",
  },
  {
    icon: Users,
    title: "Customer Segmentation",
    description: "Automatically categorize and target your ideal customers.",
  },
  {
    icon: TrendingUp,
    title: "Sales Optimization",
    description: "Maximize conversions with AI-driven sales strategies.",
  },
  {
    icon: MessageCircle,
    title: "Multi-Channel Support",
    description: "Manage WhatsApp, Facebook, Email, and more in one place.",
  },
  {
    icon: Mail,
    title: "Automated Campaigns",
    description: "Create and deploy marketing campaigns with AI assistance.",
  },
  {
    icon: BarChart,
    title: "Advanced Analytics",
    description: "Track performance with comprehensive dashboards.",
  },
];

const AIAssistant = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            New & Improved Way of <span className="bg-gradient-secondary bg-clip-text text-transparent">Doing Business</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            All-in-one AI assistant that revolutionizes how you work
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="group bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-elegant hover:-translate-y-1 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 mb-4 bg-gradient-primary rounded-xl flex items-center justify-center group-hover:shadow-glow-primary transition-all group-hover:scale-110">
                    <Icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;
