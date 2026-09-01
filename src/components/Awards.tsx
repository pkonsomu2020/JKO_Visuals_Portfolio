import { Card } from "@/components/ui/card";
import { Trophy, Award, Users, Calendar } from "lucide-react";

const achievements = [
  {
    id: 1,
    title: "Design Excellence Award",
    organization: "Creative Design Association",
    year: "2024",
    description: "Recognized for outstanding brand identity and visual strategy execution.",
    icon: Trophy
  },
  {
    id: 2,
    title: "Best Print Media Design",
    organization: "Print Media Industry Awards",
    year: "2023",
    description: "Honored for innovative poster campaign design and promotional media.",
    icon: Award
  },
  {
    id: 3,
    title: "Client Choice Award",
    organization: "Design Community Forum",
    year: "2023",
    description: "Highest satisfaction rating awarded for client collaboration and quality.",
    icon: Users
  }
];

const stats = [
  { number: "150+", label: "Projects Completed", icon: Calendar },
  { number: "98%", label: "Client Satisfaction", icon: Users },
  { number: "5+", label: "Years Experience", icon: Trophy },
  { number: "3", label: "Design Awards", icon: Award }
];

const Awards = () => {
  return (
    <section className="py-20 md:py-28 bg-muted/20 relative z-10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
            <span>Honors & Achievements</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Awards &{" "}
            <span className="font-serif italic font-normal text-primary">
              Recognition
            </span>
          </h2>
          <div className="w-12 h-1 bg-primary/80 rounded-full mx-auto mb-4" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-normal">
            Honored for excellence in visual design, creative innovation, and unwavering commitment to client success.
          </p>
        </div>

        {/* Stats Summary Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card
                key={index}
                className="p-6 text-center bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-500 hover:shadow-card group animate-zoom-in card-glint"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 mx-auto bg-primary rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 shadow-md">
                  <IconComponent className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="text-3xl font-extrabold text-primary mb-1">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm font-medium text-muted-foreground">
                  {stat.label}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Award Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <Card
                key={achievement.id}
                className="relative p-6 bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-500 hover:shadow-card group animate-fade-in card-glint overflow-hidden flex flex-col justify-between"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform duration-300 shadow-md">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                      {achievement.year}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-1 text-foreground group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>
                  
                  <p className="text-xs font-semibold text-primary/90 mb-3 uppercase tracking-wider">
                    {achievement.organization}
                  </p>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed font-normal">
                    {achievement.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Awards;