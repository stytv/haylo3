import { Card, CardContent } from "@/components/ui/card";
import { Target, Sparkles, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const AILeads = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-dark">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Lead Generation</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Get <span className="bg-gradient-primary bg-clip-text text-transparent">AI-Generated Leads</span> Tailored to Your Business
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8">
              Our intelligent AI analyzes millions of data points to find and qualify the perfect leads for your business. No more cold calling or manual research.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Precision Targeting</h3>
                  <p className="text-muted-foreground">AI identifies prospects most likely to convert based on your criteria</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Real-Time Updates</h3>
                  <p className="text-muted-foreground">Get fresh leads updated continuously as market conditions change</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Automated Outreach</h3>
                  <p className="text-muted-foreground">AI engages leads with personalized messages across all channels</p>
                </div>
              </div>
            </div>

            <Button 
              size="lg" 
              className="bg-gradient-primary hover:shadow-glow-primary transition-all hover:scale-105"
            >
              Start Generating Leads
            </Button>
          </div>

          {/* Right Dashboard Visual */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-elegant">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-6">Lead Dashboard</h3>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <div className="text-3xl font-bold text-primary mb-1">1,247</div>
                    <div className="text-sm text-muted-foreground">New Leads Today</div>
                  </div>
                  <div className="bg-secondary/10 p-4 rounded-lg">
                    <div className="text-3xl font-bold text-secondary mb-1">89%</div>
                    <div className="text-sm text-muted-foreground">Quality Score</div>
                  </div>
                </div>

                {/* Lead List */}
                <div className="space-y-3">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-primary"></div>
                        <div>
                          <div className="font-medium text-sm">Tech Startup #{item}</div>
                          <div className="text-xs text-muted-foreground">Score: 95/100</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">Hot Lead</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AILeads;
