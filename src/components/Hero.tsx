import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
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
      className="relative min-h-screen overflow-hidden pt-24 md:pt-32 pb-16 md:pb-24"
    >
      {/* Responsive background image layer */}
      <div className="absolute inset-0 -z-10">
        {/* Solid blue base on small devices only */}
        <div className="absolute inset-0 bg-[#0a1d3a] md:bg-transparent" />

        <picture>
          {/* WebP responsive sources */}
          <source
            type="image/webp"
            srcSet="/HERO_Sizes/MOBILE%20SMALL%20-%20480%20%C3%97%20270.webp 480w, /HERO_Sizes/MOBILE%20-%20640%20%C3%97%20360.webp 640w, /HERO_Sizes/Large%20Mobile%20_%20Small%20Tablet%20-%20768%20%C3%97%20432.webp 768w, /HERO_Sizes/Tablet%20-%201024%20%C3%97%20576.webp 1024w, /HERO_Sizes/Tablet%20_%20HD%20Laptop%20-%201280%20%C3%97%20720.webp 1280w, /HERO_Sizes/Retina%20HD%20-%201536%20%C3%97%20864.webp 1536w, /HERO_Sizes/Full%20HD%20Desktop%20-%201920%20%C3%97%201080.webp 1920w, /HERO_Sizes/2K%20Desktop%20-%202560%20%C3%97%201440.webp 2560w, /HERO_Sizes/Hi-DPI%20Optional%20-%203200%20%C3%97%201800.webp 3200w, /HERO_Sizes/4K%20Optional%20-%203840%20%C3%97%202160.webp 3840w"
            sizes="100vw"
          />
          {/* Fallback image */}
          <img
            src="/HERO_Section.png"
            alt=""
            className="h-full w-full object-cover object-center lg:object-right"
            sizes="100vw"
            loading="eager"
            decoding="async"
          />
        </picture>

        {/* Desktop-only gradient structure retained */}
        <div className="hidden md:block absolute inset-0 bg-[linear-gradient(90deg,rgba(6,20,40,0.9)_0%,rgba(6,20,40,0.6)_22%,rgba(6,20,40,0.25)_45%,transparent_65%)]" />
        <div className="hidden md:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#061428]/70 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 gap-10 md:gap-14 items-center">
          {/* Left: copy */}
          <div className="order-2 md:order-1 text-center md:text-left animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                            bg-white/80 dark:bg-card/60 backdrop-blur-sm 
                            border border-blue-200 dark:border-primary/30 
                            shadow-lg dark:shadow-none mb-6">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-primary" />
              <span className="text-sm text-slate-700 dark:text-muted-foreground font-semibold">JKO Visuals Studio</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="dark:bg-gradient-hero dark:bg-clip-text dark:text-transparent 
                             text-white dark:text-transparent 
                             drop-shadow-lg dark:drop-shadow-none
                             [text-shadow:2px_2px_4px_rgba(0,0,0,0.8)] dark:[text-shadow:none]">
                Transform Ideas Into
              </span>
              <br />
              <span className="dark:bg-gradient-primary dark:bg-clip-text dark:text-transparent 
                             text-blue-700 dark:text-transparent font-extrabold
                             drop-shadow-lg dark:drop-shadow-none
                             [text-shadow:2px_2px_4px_rgba(0,0,0,0.4)] dark:[text-shadow:none]">
                Visual Masterpieces
              </span>
            </h1>

            <p className="text-lg md:text-xl mb-10 max-w-xl md:max-w-2xl md:pr-6 mx-auto md:mx-0
                          text-white dark:text-muted-foreground font-medium
                          drop-shadow-md dark:drop-shadow-none
                          [text-shadow:1px_1px_3px_rgba(0,0,0,0.7)] dark:[text-shadow:none]
                          bg-black/20 dark:bg-transparent backdrop-blur-sm dark:backdrop-blur-none
                          p-4 dark:p-0 rounded-lg dark:rounded-none border border-white/30 dark:border-transparent">
              Elevating brands through stunning graphic design, bold creativity, and unforgettable visual experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 md:justify-start justify-center">
              <Button
                variant="hero"
                size="lg"
                onClick={goToPortfolio}
                className="group"
              >
                View My Work
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("contact")}
              >
                Start a Project
              </Button>
            </div>
          </div>

          {/* Image overlay section removed as requested */}
        </div>
      </div>

      {/* background handled by HERO_Section.png */}
    </section>
  );
};

export default Hero;
