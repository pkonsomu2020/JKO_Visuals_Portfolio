import { Card } from "@/components/ui/card";
import { Award, Target, Users } from "lucide-react";

const stats = [
  { icon: Award, value: "150+", label: "Projects Completed" },
  { icon: Users, value: "80+", label: "Happy Clients" },
  { icon: Target, value: "5+", label: "Years Experience" },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: existing copy, unchanged */}
          <div>
            <div className="mb-8 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-accent bg-clip-text text-transparent">
                  About JKO Visuals
                </span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Transforming ideas into visual stories
              </p>
            </div>

            <div className="prose prose-lg max-w-none animate-zoom-in">
              <p className="text-xl text-foreground leading-relaxed mb-6">
                At JKO Visuals, we believe that great design is more than just
                aesthetics—it's about creating meaningful connections between
                brands and their audiences.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With a passion for vibrant colors, bold typography, and innovative
                concepts, we craft visual experiences that leave lasting
                impressions. Every project is an opportunity to push creative
                boundaries and deliver exceptional results.
              </p>
            </div>
          </div>

          {/* Right: image */}
          <div className="relative">
            <div className="relative w-full aspect-[4/5] md:aspect-[5/4] overflow-hidden rounded-2xl border border-border bg-card">
              <img
                src="/JKO_IMG.jpg"
                alt="About JKO Visuals"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-primary/15 blur-3xl" />
            </div>
          </div>
        </div>

        {/* Stats below the two columns */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <Card
              key={stat.label}
              className="p-8 text-center bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
