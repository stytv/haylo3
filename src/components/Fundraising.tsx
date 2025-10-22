import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, DollarSign } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Fundraising = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-background"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-card/80 backdrop-blur-sm border-border/50 shadow-elegant animate-fade-in-up">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-4">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">Investment Opportunity</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Join the <span className="bg-gradient-primary bg-clip-text text-transparent">Future</span> of Business
                </h2>
                <p className="text-lg text-muted-foreground">
                  Be part of the AI revolution transforming how businesses operate
                </p>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Funding Goal</span>
                    <span className="text-sm font-bold text-primary">$5M / $10M</span>
                  </div>
                  <Progress value={50} className="h-3" />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold">850+</div>
                    <div className="text-sm text-muted-foreground">Investors</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <DollarSign className="w-8 h-8 text-secondary mx-auto mb-2" />
                    <div className="text-2xl font-bold">$250K</div>
                    <div className="text-sm text-muted-foreground">Min. Investment</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold">28%</div>
                    <div className="text-sm text-muted-foreground">Projected ROI</div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-primary hover:shadow-glow-primary transition-all hover:scale-105 text-lg px-8 py-6"
                >
                  Invest in Haylo
                </Button>
                <p className="text-sm text-muted-foreground mt-4">
                  Limited spots available for early investors
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Fundraising;
