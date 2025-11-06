import { Card } from "@/components/ui/card";
import { Trophy, Award, Users, Calendar } from "lucide-react";

const achievements = [
  {
    id: 1,
    title: "Design Excellence Award",
    organization: "Creative Design Association",
    year: "2024",
    description: "Recognized for outstanding brand identity work",
    icon: Trophy,
    color: "text-yellow-500"
  },
  {
    id: 2,
    title: "Best Print Design",
    organization: "Print Media Awards",
    year: "2023",
    description: "Winner for innovative poster campaign series",
    icon: Award,
    color: "text-blue-500"
  },
  {
    id: 3,
    title: "Client Choice Award",
    organization: "Design Community",
    year: "2023",
    description: "Highest client satisfaction rating",
    icon: Users,
    color: "text-green-500"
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
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Awards & Recognition
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Recognized for excellence in design and commitment to delivering exceptional results.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card
                key={index}
                className="p-6 text-center bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-card group animate-zoom-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 mx-auto bg-gradient-primary rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="text-3xl font-bold text-primary mb-1 group-hover:scale-105 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <Card
                key={achievement.id}
                className="relative p-6 bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-hover group animate-fade-in overflow-hidden"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="text-sm font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {achievement.year}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-2 font-medium">
                    {achievement.organization}
                  </p>
                  
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
                
                {/* Background decoration */}
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-primary opacity-5 rounded-full group-hover:opacity-10 transition-opacity duration-500" />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Awards;