import { Card } from "@/components/ui/card";
import { Palette, PenTool, Layers, Smartphone, Package, Zap, ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  {
    number: "01",
    icon: Palette,
    title: "Brand Identity System",
    subtitle: "Complete Visual Ecosystem",
    description: "Crafting iconic visual identity systems, bespoke guidelines, color rules, and brand positioning built for long-term recognition.",
    tags: ["Visual Guidelines", "Color Systems", "Brand Tone", "Style Guides"]
  },
  {
    number: "02",
    icon: PenTool,
    title: "Logo & Monogram Art",
    subtitle: "Distinctive Brand Marks",
    description: "Engineering timeless monograms and logo marks engineered to retain legibility and prestige across print and digital screens.",
    tags: ["Custom Typography", "Vector Icons", "Monograms", "Iconography"]
  },
  {
    number: "03",
    icon: Layers,
    title: "Print & Poster Collateral",
    subtitle: "High-Impact Print Assets",
    description: "Transforming physical surfaces into works of art. From event posters to editorial magazines, brochure layouts, and promotional flyers.",
    tags: ["Event Posters", "Brochures", "Business Cards", "Flyers"]
  },
  {
    number: "04",
    icon: Smartphone,
    title: "Digital & Social Graphics",
    subtitle: "Engaging Motion & Ad Media",
    description: "Eye-catching digital campaigns, social media assets, ad banners, and graphics designed for high user engagement.",
    tags: ["Social Media", "Digital Banners", "UI Elements", "Campaign Assets"]
  },
  {
    number: "05",
    icon: Package,
    title: "Packaging & Label Design",
    subtitle: "3D Product Presentation",
    description: "Unforgettable product packaging, bottle labels, merchandise concepts, and retail box layouts designed to dominate shelves.",
    tags: ["Box Packaging", "Product Labels", "Retail Design", "3D Mockups"]
  },
  {
    number: "06",
    icon: Zap,
    title: "Art Direction & Consulting",
    subtitle: "Strategic Creative Guidance",
    description: "Strategic creative direction, visual audits, brand positioning analysis, and art direction for high-growth campaigns.",
    tags: ["Art Direction", "Visual Audit", "Design Strategy", "Brand Elevation"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-background relative z-10 overflow-hidden">
      {/* Background ambient light orb */}
      <div className="bg-orb w-96 h-96 top-1/3 right-5 bg-primary/15 animate-float pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-4 tracking-wider uppercase">
              <Layers size={13} />
              <span>Specialized Capabilities</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              Our Core{" "}
              <span className="font-serif italic font-normal text-primary">
                Design Services
              </span>
            </h2>
            <div className="w-16 h-1 bg-primary rounded-full mx-auto mb-4" />
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-normal">
              Comprehensive creative solutions engineered to transform concepts into powerful visual assets.
            </p>
          </div>
        </ScrollReveal>

        {/* Ultra Creative Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <ScrollReveal
                key={service.title}
                animation="fade-up"
                delay={index * 120}
              >
                <Card className="relative group h-full p-8 rounded-3xl bg-card/70 backdrop-blur-xl border border-border/80 hover:border-primary/60 transition-all duration-500 hover:shadow-[0_0_35px_rgba(59,130,246,0.18)] hover:-translate-y-2 card-glint overflow-hidden flex flex-col justify-between">
                  {/* Glowing Accent Corner Border */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Floating Number Badge Header */}
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary/25">
                        <IconComponent className="w-7 h-7" />
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-serif italic font-extrabold text-muted-foreground/60 group-hover:text-primary transition-colors">
                          {service.number}
                        </span>
                        <div className="w-8 h-8 rounded-full border border-border bg-background/60 flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/50 transition-all">
                          <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                    
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider block mb-1">
                      {service.subtitle}
                    </span>

                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6 font-normal">
                      {service.description}
                    </p>
                  </div>

                  {/* Creative Interactive Pill Tags */}
                  <div className="flex flex-wrap gap-2 pt-6 border-t border-border/60">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-semibold text-foreground bg-card/90 border border-border/80 group-hover:border-primary/30 px-3 py-1 rounded-full transition-all duration-300 shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
