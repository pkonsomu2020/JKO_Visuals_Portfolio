import { Card } from "@/components/ui/card";
import { Award, Target, Users, HeartHandshake, Lightbulb, Compass } from "lucide-react";

const pillars = [
  { icon: HeartHandshake, title: "Passion", desc: "Driven by pure creative dedication" },
  { icon: Lightbulb, title: "Innovation", desc: "Crafting fresh visual perspectives" },
  { icon: Target, title: "Purpose", desc: "Delivering result-focused designs" },
];

const stats = [
  { icon: Award, value: "150+", label: "Projects Completed" },
  { icon: Users, value: "80+", label: "Happy Clients" },
  { icon: Compass, value: "5+", label: "Years Experience" },
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted/20 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="bg-orb w-96 h-96 top-1/2 left-0 -translate-y-1/2 bg-primary/20 animate-float" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Story & Narrative */}
          <div className="lg:col-span-7 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-4">
              <span>About Studio</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Crafting Visuals That{" "}
              <span className="font-serif italic font-normal text-primary">
                Resonate & Connect
              </span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p className="text-foreground font-medium text-lg sm:text-xl">
                At JKO Visuals, we believe that great design is more than just aesthetics: it is about creating meaningful connections between brands and their audiences.
              </p>
              <p>
                With a passion for vibrant color harmony, bold typography, and strategic concepts, we craft visual experiences that leave lasting impressions. Every project is an opportunity to push creative boundaries and deliver exceptional results.
              </p>
            </div>

            {/* Core Value Pillars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((p) => {
                const IconComponent = p.icon;
                return (
                  <div key={p.title} className="p-4 rounded-2xl bg-card/80 border border-border/80 backdrop-blur-sm card-glint flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <IconComponent size={18} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-foreground">{p.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Studio / Designer Portrait */}
          <div className="lg:col-span-5 relative animate-zoom-in">
            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-3xl border border-border/80 bg-card shadow-2xl card-glint group">
              <img
                src="/JKO_IMG.jpg"
                alt="JKO Visuals Studio Lead"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 z-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Creative Director</p>
                <h3 className="text-2xl font-bold text-white">JKO Visuals Studio</h3>
              </div>
            </div>
            <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-primary/20 blur-3xl" />
          </div>
        </div>

        {/* Stats Grid Below */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => {
            const IconComp = stat.icon;
            return (
              <Card
                key={stat.label}
                className="p-6 text-center bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-500 hover:shadow-card card-glint animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                  <IconComp className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
