import { Card } from "@/components/ui/card";
import { Search, Lightbulb, Palette, RefreshCw, Rocket } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const processSteps = [
  {
    id: "01",
    title: "Discovery",
    description: "Understanding your brand objectives, market position, and target audience through deep research.",
    icon: Search,
    rotation: "rotate-[-2deg]",
    stepTag: "STEP 01 / 05"
  },
  {
    id: "02",
    title: "Concept",
    description: "Brainstorming creative directions and developing initial visual concepts for review and alignment.",
    icon: Lightbulb,
    rotation: "rotate-[1.5deg]",
    stepTag: "STEP 02 / 05"
  },
  {
    id: "03",
    title: "Design",
    description: "Creating precise visual assets with meticulous attention to typography, color harmony, and layout.",
    icon: Palette,
    rotation: "rotate-[-1.5deg]",
    stepTag: "STEP 03 / 05"
  },
  {
    id: "04",
    title: "Refine",
    description: "Iterating based on collaborative feedback to perfect every single detail of the final visual design.",
    icon: RefreshCw,
    rotation: "rotate-[2deg]",
    stepTag: "STEP 04 / 05"
  },
  {
    id: "05",
    title: "Deliver",
    description: "Providing production-ready assets and brand guidelines for seamless real-world and digital execution.",
    icon: Rocket,
    rotation: "rotate-[-1deg]",
    stepTag: "STEP 05 / 05"
  }
];

const DesignProcess = () => {
  return (
    <section className="py-20 md:py-28 bg-muted/20 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
              <span>Workflow & Execution</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              Our 5 Step{" "}
              <span className="font-serif italic font-normal text-primary">
                Design Process
              </span>
            </h2>
            <div className="w-12 h-1 bg-primary/80 rounded-full mx-auto mb-4" />
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-normal">
              A structured, collaborative methodology engineered to deliver consistent, high-impact creative results.
            </p>
          </div>
        </ScrollReveal>

        {/* Process Cards Container */}
        <div className="relative">
          {/* Dashed Connecting Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 border-t-2 border-dashed border-primary/30 -z-0 transform -translate-y-1/2 pointer-events-none" />

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {processSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <ScrollReveal
                  key={step.id}
                  animation="fade-up"
                  delay={index * 100}
                >
                  <Card
                    className={`relative p-6 bg-card/90 backdrop-blur-xl border border-border/80 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform ${step.rotation} hover:rotate-0 hover:-translate-y-2 card-glint flex flex-col justify-between h-full group`}
                  >
                    {/* Top Push-Pin / Tack Dot */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-secondary border-2 border-amber-200 shadow-md z-30 flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
                    </div>

                    <div>
                      {/* Top Header: Big Number + Icon Box */}
                      <div className="flex items-center justify-between mb-4 pt-2">
                        <span className="text-4xl sm:text-5xl font-black text-primary tracking-tight font-sans">
                          {step.id}
                        </span>
                        <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0">
                          <IconComponent size={20} />
                        </div>
                      </div>

                      {/* Step Title & Description */}
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {step.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-normal">
                        {step.description}
                      </p>
                    </div>

                    {/* Step Tag Sub-Footer */}
                    <div className="pt-6 mt-4 border-t border-border/40">
                      <span className="text-[10px] font-mono font-semibold tracking-widest text-muted-foreground/70 uppercase">
                        {step.stepTag}
                      </span>
                    </div>
                  </Card>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignProcess;