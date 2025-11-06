import { Card } from "@/components/ui/card";
import { Quote, Heart, Zap, Target } from "lucide-react";

const Philosophy = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Philosophy Content */}
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Creative Philosophy
              </span>
            </h2>
            
            <div className="relative mb-8">
              <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary/20" />
              <blockquote className="text-xl md:text-2xl font-medium text-foreground leading-relaxed pl-6">
                "Design is not just about making things look beautiful—it's about creating meaningful connections between brands and people through visual storytelling."
              </blockquote>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              At JKO Visuals, we believe every brand has a unique story waiting to be told. Our approach combines strategic thinking with creative excellence to transform ideas into visual masterpieces that resonate, inspire, and drive results.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Passion</div>
                  <div className="text-xs text-muted-foreground">Driven by creativity</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <div className="w-10 h-10 bg-gradient-secondary rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-secondary-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Innovation</div>
                  <div className="text-xs text-muted-foreground">Fresh perspectives</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <div className="w-10 h-10 bg-gradient-accent rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-accent-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Purpose</div>
                  <div className="text-xs text-muted-foreground">Results-focused</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Visual Element */}
          <div className="relative animate-zoom-in">
            <Card className="relative overflow-hidden bg-card border-border shadow-card">
              <div className="aspect-square relative">
                <img
                  src="/JKO_IMG.jpg"
                  alt="JKO Visuals Creative Process"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    Behind Every Great Design
                  </h3>
                  <p className="text-sm text-white/80">
                    Is a story worth telling and a vision worth sharing.
                  </p>
                </div>
              </div>
            </Card>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-primary rounded-full opacity-20 animate-float" />
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-secondary rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;