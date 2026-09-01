import { Card } from "@/components/ui/card";
import { Quote, Heart, Zap, Target } from "lucide-react";

const Philosophy = () => {
  return (
    <section className="py-20 md:py-28 bg-muted/20 relative z-10 overflow-hidden">
      {/* Ambient lighting backdrop */}
      <div className="bg-orb w-96 h-96 top-10 right-10 bg-primary/20 animate-float" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Philosophy Content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-4">
              <span>Our Ethos</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Creative{" "}
              <span className="font-serif italic font-normal text-primary">
                Philosophy
              </span>
            </h2>
            
            <div className="relative mb-8">
              <Quote className="absolute -top-3 -left-3 w-10 h-10 text-primary/20" />
              <blockquote className="font-serif italic text-2xl sm:text-3xl text-foreground leading-relaxed pl-6">
                "Design is not just about making things look beautiful: it is about creating meaningful connections between brands and people through visual storytelling."
              </blockquote>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed font-normal">
              At JKO Visuals, we believe every brand possesses a unique story waiting to be told. Our approach fuses strategic clarity with creative execution to transform ideas into visual masterpieces that resonate, inspire, and drive real results.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-card/80 rounded-2xl border border-border/80 backdrop-blur-sm card-glint">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shrink-0 text-primary-foreground">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">Passion</div>
                  <div className="text-xs text-muted-foreground">Driven by design</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-card/80 rounded-2xl border border-border/80 backdrop-blur-sm card-glint">
                <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center shrink-0 text-secondary-foreground">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">Innovation</div>
                  <div className="text-xs text-muted-foreground">Fresh ideas</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-card/80 rounded-2xl border border-border/80 backdrop-blur-sm card-glint">
                <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shrink-0 text-primary">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">Purpose</div>
                  <div className="text-xs text-muted-foreground">Result focused</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Visual Element */}
          <div className="relative animate-zoom-in">
            <Card className="relative overflow-hidden bg-card/80 backdrop-blur-md border border-border/80 rounded-3xl shadow-2xl card-glint group">
              <div className="aspect-square relative">
                <img
                  src="/JKO_IMG.jpg"
                  alt="JKO Visuals Creative Process"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <h3 className="text-xl font-bold text-white mb-1">
                    Behind Every Great Design
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 font-normal">
                    Is a story worth telling and a vision worth sharing.
                  </p>
                </div>
              </div>
            </Card>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-float" />
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-secondary/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;