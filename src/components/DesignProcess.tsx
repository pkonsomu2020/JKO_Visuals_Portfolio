import { Card } from "@/components/ui/card";
import { Search, Lightbulb, Palette, RefreshCw, Rocket } from "lucide-react";

const processSteps = [
  {
    id: 1,
    title: "Discovery",
    description: "Understanding your brand, goals, and target audience through comprehensive research and consultation.",
    icon: Search,
    color: "text-blue-500"
  },
  {
    id: 2,
    title: "Concept",
    description: "Brainstorming creative ideas and developing initial concepts that align with your vision.",
    icon: Lightbulb,
    color: "text-yellow-500"
  },
  {
    id: 3,
    title: "Design",
    description: "Creating stunning visual solutions with attention to detail and brand consistency.",
    icon: Palette,
    color: "text-purple-500"
  },
  {
    id: 4,
    title: "Refine",
    description: "Iterating based on feedback to perfect every element and ensure exceptional quality.",
    icon: RefreshCw,
    color: "text-green-500"
  },
  {
    id: 5,
    title: "Deliver",
    description: "Providing final assets with ongoing support to ensure successful implementation.",
    icon: Rocket,
    color: "text-primary"
  }
];

const DesignProcess = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Design Process
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our proven 5-step process ensures every project delivers exceptional results that exceed expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {processSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <Card
                key={step.id}
                className="relative p-6 text-center bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-card group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative mb-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-sm font-bold text-secondary-foreground">
                    {step.id}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
                
                {/* Connection line for desktop */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -right-3 w-6 h-0.5 bg-gradient-to-r from-primary to-transparent" />
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DesignProcess;