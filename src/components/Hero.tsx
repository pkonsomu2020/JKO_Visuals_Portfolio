import { Button } from "@/components/ui/button";
import { ArrowRight, Briefcase, FolderKanban, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const goToPortfolio = () => {
    navigate("/portfolio");
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center overflow-hidden pt-28 md:pt-36 pb-20 md:pb-28"
    >
      {/* Ambient background light orbs */}
      <div className="bg-orb w-96 h-96 top-10 left-5 bg-primary/35 animate-float" />
      <div className="bg-orb w-80 h-80 bottom-10 right-5 bg-secondary/25 animate-float" style={{ animationDelay: '3s' }} />

      {/* Background layer */}
      <div className="absolute inset-0 -z-10 opacity-40 dark:opacity-30">
        <picture>
          <source
            type="image/webp"
            srcSet="/HERO_Sizes/MOBILE%20SMALL%20-%20480%20%C3%97%20270.webp 480w, /HERO_Sizes/MOBILE%20-%20640%20%C3%97%20360.webp 640w, /HERO_Sizes/Large%20Mobile%20_%20Small%20Tablet%20-%20768%20%C3%97%20432.webp 768w, /HERO_Sizes/Tablet%20-%201024%20%C3%97%20576.webp 1024w, /HERO_Sizes/Tablet%20_%20HD%20Laptop%20-%201280%20%C3%97%20720.webp 1280w, /HERO_Sizes/Retina%20HD%20-%201536%20%C3%97%20864.webp 1536w, /HERO_Sizes/Full%20HD%20Desktop%20-%201920%20%C3%97%201080.webp 1920w"
            sizes="100vw"
          />
          <img
            src="/HERO_Section.png"
            alt="Hero Visual Background"
            className="h-full w-full object-cover object-center mix-blend-overlay"
            loading="eager"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0 bg-background/80" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          {/* Availability Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-card/80 dark:bg-card/70 backdrop-blur-md border border-primary/30 shadow-sm text-xs font-semibold text-foreground mb-8 card-glint">
            <span>Available for New Projects</span>
            <span className="text-muted-foreground">|</span>
            <span className="text-primary font-medium">JKO Visuals Studio</span>
          </div>

          {/* Mixed Display Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
            Transforming Ideas Into{" "}
            <br className="hidden sm:inline" />
            <span className="font-serif italic font-normal text-primary">
              Visual Masterpieces
            </span>
          </h1>

          {/* Subtitle Copy */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
            Elevating modern brands through strategic brand identity, bold logo design, print media, and unforgettable digital experiences.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={goToPortfolio}
              className="w-full sm:w-auto rounded-full px-8 py-6 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
            >
              <FolderKanban className="mr-2 w-5 h-5" />
              View Portfolio
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="w-full sm:w-auto rounded-full px-8 py-6 text-base font-semibold border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-300 card-glint"
            >
              <Briefcase className="mr-2 w-5 h-5 text-secondary" />
              Start a Project
            </Button>
          </div>

          {/* Scroll Down Indicator */}
          <div className="mt-14 sm:mt-16 flex flex-col items-center justify-center animate-bounce">
            <button
              onClick={() => scrollToSection("services")}
              className="group flex flex-col items-center text-muted-foreground hover:text-primary transition-colors text-xs font-semibold gap-1.5 focus:outline-none"
              aria-label="Scroll down to services"
            >
              <span>Scroll Down to Discover</span>
              <div className="w-8 h-8 rounded-full border border-border/80 bg-card/80 backdrop-blur-md flex items-center justify-center text-primary group-hover:border-primary/50 shadow-sm card-glint">
                <ChevronDown className="w-4 h-4 text-primary group-hover:translate-y-0.5 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
