import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Zap, Mail, Phone } from "lucide-react";

const CallToAction = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden z-10">
      {/* Background ambient lighting */}
      <div className="bg-orb w-96 h-96 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary/25 animate-float" />
      
      <div className="container mx-auto px-4 relative z-10">
        <Card className="relative overflow-hidden bg-card/80 backdrop-blur-xl border border-border/80 rounded-3xl shadow-2xl card-glint">
          <div className="relative p-8 md:p-14 lg:p-16 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-fade-in">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold text-primary">Ready to Elevate Your Visuals?</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 animate-fade-in leading-[1.1]">
              Let's Create Something{" "}
              <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal text-primary">
                Amazing Together
              </span>
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in font-normal">
              Ready to transform your brand identity, print media, or digital graphics? Reach out today to start a project and bring your vision to life.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-zoom-in">
              <Button
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="rounded-full px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
              >
                <Mail className="mr-2 w-5 h-5" />
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="rounded-full px-8 py-6 font-semibold border-border/80 hover:border-primary/50 hover:bg-card card-glint"
              >
                <Phone className="mr-2 w-5 h-5 text-secondary" />
                Schedule a Consultation
              </Button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto animate-fade-in pt-8 border-t border-border/50">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-extrabold text-primary mb-1">24h</div>
                <div className="text-xs text-muted-foreground font-medium">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-extrabold text-primary mb-1">150+</div>
                <div className="text-xs text-muted-foreground font-medium">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-extrabold text-primary mb-1">98%</div>
                <div className="text-xs text-muted-foreground font-medium">Satisfaction Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-extrabold text-primary mb-1">5+</div>
                <div className="text-xs text-muted-foreground font-medium">Years Experience</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default CallToAction;