import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layers, Palette, Printer, Monitor, ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const stacks = [
  {
    number: "01",
    title: "Brand Identity Systems",
    subtitle: "Strategic Branding & Monogram Design",
    description:
      "We engineer memorable visual identity systems from the ground up, combining logo design, brand guidelines, typography hierarchies, and cohesive color palettes that elevate market positioning.",
    features: [
      "Custom Logo & Monogram Assets",
      "Brand Style Guidelines & Rules",
      "Typography & Color Standards",
      "Vector Asset Deliverables"
    ],
    icon: Palette,
    badge: "Branding",
    image: "/Portfolio/poster-2.jpg",
    stickyTop: "top-28"
  },
  {
    number: "02",
    title: "Print & Large Format Media",
    subtitle: "High Impact Poster & Campaign Design",
    description:
      "Transforming physical touchpoints into works of art. From event posters and promotional flyers to editorial layouts and packaging concepts, our print media captures attention instantly.",
    features: [
      "Event & Promotional Posters",
      "Corporate Brochure Layouts",
      "Packaging & Label Concepts",
      "High Resolution Print Ready Files"
    ],
    icon: Printer,
    badge: "Print Media",
    image: "/Portfolio/poster-1.jpg",
    stickyTop: "top-36"
  },
  {
    number: "03",
    title: "Digital & Social Assets",
    subtitle: "Engaging Visual Content & Campaigns",
    description:
      "Crafting digital assets tailored for modern web and mobile channels. We design social media campaigns, digital banners, marketing collateral, and graphics optimized for max engagement.",
    features: [
      "Social Media Campaign Graphics",
      "Digital Marketing Banners",
      "Web Visual Elements",
      "Motion & Animated Graphics"
    ],
    icon: Monitor,
    badge: "Digital Art",
    image: "/Portfolio/poster-3.jpg",
    stickyTop: "top-44"
  }
];

const StackingCards = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 md:py-28 bg-muted/30 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
            <Layers size={14} />
            <span>Interactive Stack Reveal</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Creative{" "}
            <span className="font-serif italic font-normal text-primary">
              Disciplines Stack
            </span>
          </h2>
          <div className="w-12 h-1 bg-primary/80 rounded-full mx-auto mb-4" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-normal">
            Scroll down to see our core design disciplines stack up seamlessly as you explore our workflow.
          </p>
        </div>

        {/* Stack Container */}
        <div className="max-w-5xl mx-auto space-y-8 relative">
          {stacks.map((item, index) => {
            const IconComp = item.icon;
            return (
              <div key={item.number} className={`sticky ${item.stickyTop} z-${10 + index}`}>
                <Card className="p-8 md:p-12 bg-card/95 backdrop-blur-xl border border-border/80 rounded-3xl shadow-2xl card-glint transition-all duration-300 hover:border-primary/40">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Left Copy Column */}
                    <div className="lg:col-span-7 space-y-6">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl sm:text-4xl font-extrabold text-primary font-serif italic">
                          {item.number}
                        </span>
                        <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                          {item.badge}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm font-semibold text-primary/90">
                          {item.subtitle}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-normal">
                        {item.description}
                      </p>

                      {/* Feature Bullet Checklist */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {item.features.map((feat) => (
                          <div key={feat} className="flex items-center gap-2 text-xs font-medium text-foreground">
                            <CheckCircle2 size={15} className="text-primary shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Visual Image Column */}
                    <div className="lg:col-span-5 relative">
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border/80 bg-muted group">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-background/20 group-hover:opacity-0 transition-opacity" />
                        <div className="absolute top-4 right-4 bg-card/80 backdrop-blur-md p-2 rounded-xl border border-border text-primary">
                          <IconComp size={20} />
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Stack CTA Footer */}
        <div className="text-center mt-16 animate-fade-in">
          <Button
            size="lg"
            onClick={() => navigate("/portfolio")}
            className="rounded-full px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
          >
            <span>Explore All Work</span>
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default StackingCards;
