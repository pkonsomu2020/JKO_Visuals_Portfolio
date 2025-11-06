import { Card } from "@/components/ui/card";
import { Badge, Palette, Monitor, Package, Type, Image } from "lucide-react";

const skills = [
  {
    id: 1,
    title: "Brand Identity",
    description: "Logo design, brand guidelines, visual identity systems that create lasting impressions.",
    icon: Badge,
    color: "from-blue-500 to-blue-600",
    skills: ["Logo Design", "Brand Guidelines", "Visual Identity", "Brand Strategy"]
  },
  {
    id: 2,
    title: "Print Design",
    description: "Posters, brochures, business cards, and marketing materials that make an impact.",
    icon: Palette,
    color: "from-purple-500 to-purple-600",
    skills: ["Poster Design", "Brochures", "Business Cards", "Marketing Materials"]
  },
  {
    id: 3,
    title: "Digital Graphics",
    description: "Social media content, web graphics, and digital campaigns that engage audiences.",
    icon: Monitor,
    color: "from-green-500 to-green-600",
    skills: ["Social Media", "Web Graphics", "Digital Ads", "UI Elements"]
  },
  {
    id: 4,
    title: "Packaging Design",
    description: "Product packaging and labels that stand out on shelves and drive sales.",
    icon: Package,
    color: "from-orange-500 to-orange-600",
    skills: ["Product Packaging", "Labels", "Box Design", "Retail Graphics"]
  },
  {
    id: 5,
    title: "Typography",
    description: "Custom lettering, font pairing, and typographic solutions that communicate effectively.",
    icon: Type,
    color: "from-red-500 to-red-600",
    skills: ["Custom Lettering", "Font Pairing", "Typography", "Text Layout"]
  },
  {
    id: 6,
    title: "Illustration",
    description: "Custom illustrations, icons, and visual elements that bring concepts to life.",
    icon: Image,
    color: "from-pink-500 to-pink-600",
    skills: ["Custom Illustrations", "Icon Design", "Vector Art", "Digital Art"]
  }
];

const Skills = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive design capabilities across all visual mediums to bring your brand vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <Card
                key={skill.id}
                className="relative p-6 bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-hover group animate-fade-in overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${skill.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {skill.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {skill.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {skill.skills.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full border border-primary/20"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Background decoration */}
                <div className={`absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r ${skill.color} opacity-5 rounded-full group-hover:opacity-10 transition-opacity duration-500`} />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;