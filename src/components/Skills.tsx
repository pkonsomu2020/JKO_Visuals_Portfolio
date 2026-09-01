import { Card } from "@/components/ui/card";
import { Badge, Palette, Monitor, Package, Type, Image } from "lucide-react";

const PhotoshopIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="6" fill="#31A8FF" fillOpacity="0.2" stroke="#31A8FF" strokeWidth="1.5"/>
    <text x="12" y="16.5" fontSize="11" fontWeight="800" fill="#31A8FF" textAnchor="middle" fontFamily="sans-serif">Ps</text>
  </svg>
);

const IllustratorIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="6" fill="#FF9A00" fillOpacity="0.2" stroke="#FF9A00" strokeWidth="1.5"/>
    <text x="12" y="16.5" fontSize="11" fontWeight="800" fill="#FF9A00" textAnchor="middle" fontFamily="sans-serif">Ai</text>
  </svg>
);

const InDesignIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="6" fill="#FF3366" fillOpacity="0.2" stroke="#FF3366" strokeWidth="1.5"/>
    <text x="12" y="16.5" fontSize="11" fontWeight="800" fill="#FF3366" textAnchor="middle" fontFamily="sans-serif">Id</text>
  </svg>
);

const FigmaIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <path d="M12 2H8.5C6.57 2 5 3.57 5 5.5C5 7.43 6.57 9 8.5 9H12V2Z" fill="#F24E1E"/>
    <path d="M12 9H8.5C6.57 9 5 10.57 5 12.5C5 14.43 6.57 16 8.5 16H12V9Z" fill="#A259FF"/>
    <path d="M8.5 23C6.57 23 5 21.43 5 19.5C5 17.57 6.57 16 8.5 16C10.43 16 12 17.57 12 19.5V23H8.5Z" fill="#0ACF83"/>
    <path d="M12 2H15.5C17.43 2 19 3.57 19 5.5C19 7.43 17.43 9 15.5 9H12V2Z" fill="#FF7262"/>
    <path d="M19 12.5C19 14.43 17.43 16 15.5 16C13.57 16 12 14.43 12 12.5C12 10.57 13.57 9 15.5 9C17.43 9 19 10.57 19 12.5Z" fill="#1ABCFE"/>
  </svg>
);

const CorelDrawIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill="#22C55E" fillOpacity="0.2" stroke="#22C55E" strokeWidth="1.5" />
    <path d="M12 6C8.7 6 6 8.7 6 12C6 15.3 8.7 18 12 18C15.3 18 18 15.3 18 12" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="12" cy="12" r="3" fill="#22C55E" />
  </svg>
);

const AfterEffectsIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="6" fill="#9999FF" fillOpacity="0.2" stroke="#9999FF" strokeWidth="1.5"/>
    <text x="12" y="16.5" fontSize="11" fontWeight="800" fill="#9999FF" textAnchor="middle" fontFamily="sans-serif">Ae</text>
  </svg>
);

const LightroomIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="6" fill="#31A8FF" fillOpacity="0.2" stroke="#31A8FF" strokeWidth="1.5"/>
    <text x="12" y="16.5" fontSize="11" fontWeight="800" fill="#31A8FF" textAnchor="middle" fontFamily="sans-serif">Lr</text>
  </svg>
);

const BlenderIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill="#EA580C" fillOpacity="0.2" stroke="#EA580C" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="4" fill="#EA580C" />
    <path d="M17 7L12 12" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const toolsList = [
  { name: "Adobe Photoshop", icon: PhotoshopIcon },
  { name: "Adobe Illustrator", icon: IllustratorIcon },
  { name: "Adobe InDesign", icon: InDesignIcon },
  { name: "Figma", icon: FigmaIcon },
  { name: "CorelDraw", icon: CorelDrawIcon },
  { name: "After Effects", icon: AfterEffectsIcon },
  { name: "Adobe Lightroom", icon: LightroomIcon },
  { name: "Blender 3D", icon: BlenderIcon },
];

const skills = [
  {
    id: 1,
    title: "Brand Identity",
    description: "Logo design, brand guidelines, and complete visual identity systems that create lasting impressions.",
    icon: Badge,
    skills: ["Logo Design", "Brand Guidelines", "Visual Identity", "Brand Strategy"]
  },
  {
    id: 2,
    title: "Print Design",
    description: "Promotional posters, event flyers, brochures, business cards, and marketing collateral.",
    icon: Palette,
    skills: ["Poster Design", "Brochures", "Business Cards", "Flyers"]
  },
  {
    id: 3,
    title: "Digital Graphics",
    description: "Social media content, website banners, digital campaigns, and interactive UI assets.",
    icon: Monitor,
    skills: ["Social Media", "Web Graphics", "Digital Ads", "UI Elements"]
  },
  {
    id: 4,
    title: "Packaging Design",
    description: "Product packaging concepts, labels, and retail graphics engineered to stand out on shelves.",
    icon: Package,
    skills: ["Product Packaging", "Labels", "Box Design", "Retail Graphics"]
  },
  {
    id: 5,
    title: "Typography",
    description: "Custom lettering, font pairing, and typographic layouts that communicate with clarity.",
    icon: Type,
    skills: ["Custom Lettering", "Font Pairing", "Typography", "Text Layout"]
  },
  {
    id: 6,
    title: "Illustration",
    description: "Custom digital illustrations, icon sets, and vector graphics tailored for modern brands.",
    icon: Image,
    skills: ["Custom Illustration", "Icon Design", "Vector Art", "Digital Art"]
  }
];

const Skills = () => {
  return (
    <section className="py-20 md:py-28 bg-muted/20 relative z-10 overflow-hidden">
      {/* Tools Ticker Marquee Strip */}
      <div className="mb-16 border-y border-border/80 bg-card/60 backdrop-blur-md py-4">
        <div className="flex overflow-hidden whitespace-nowrap select-none [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex shrink-0 animate-marquee-left gap-8 items-center">
            {toolsList.concat(toolsList).map((tool, idx) => {
              const ToolLogo = tool.icon;
              return (
                <div key={idx} className="flex items-center gap-3 text-sm font-semibold text-foreground uppercase tracking-wider px-4">
                  <ToolLogo />
                  <span>{tool.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
            <span>Expertise & Tools</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Technical Skills &{" "}
            <span className="font-serif italic font-normal text-primary">
              Craftsmanship
            </span>
          </h2>
          <div className="w-12 h-1 bg-primary/80 rounded-full mx-auto mb-4" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-normal">
            Mastery across leading industry tools and design disciplines to bring any visual concept to life.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <Card
                key={skill.id}
                className="relative p-6 bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-500 hover:shadow-card group animate-fade-in card-glint overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md shrink-0">
                    <IconComponent size={22} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {skill.title}
                  </h3>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6 font-normal">
                  {skill.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {skill.skills.map((item, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 bg-primary/10 text-primary font-medium rounded-full border border-primary/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;