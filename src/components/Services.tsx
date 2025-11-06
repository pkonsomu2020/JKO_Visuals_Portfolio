import { Card } from "@/components/ui/card";
import { Palette, Package, Smartphone, PenTool, Layers, Zap } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Brand Identity",
    description:
      "Crafting unique visual identities that capture your brand's essence and resonate with your audience.",
  },
  {
    icon: PenTool,
    title: "Logo Design",
    description:
      "Creating memorable logos that stand the test of time and make lasting impressions.",
  },
  {
    icon: Layers,
    title: "Print Design",
    description:
      "From business cards to posters, designing print materials that command attention.",
  },
  {
    icon: Smartphone,
    title: "Digital Graphics",
    description:
      "Eye-catching graphics for social media, websites, and digital campaigns.",
  },
  {
    icon: Package,
    title: "Packaging Design",
    description:
      "Innovative packaging solutions that enhance product appeal and shelf presence.",
  },
  {
    icon: Zap,
    title: "Creative Consulting",
    description:
      "Strategic design guidance to elevate your brand's visual communication.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-secondary bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive design solutions tailored to bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-card group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:shadow-glow transition-all duration-500">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
