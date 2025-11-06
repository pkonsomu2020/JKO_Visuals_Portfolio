import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const featuredProjects = [
  {
    id: 1,
    title: "Brand Identity Revolution",
    category: "Branding",
    image: "/Portfolio/poster-2.jpg",
    description: "Complete brand transformation for a tech startup, creating a modern identity that resonates with their target audience."
  },
  {
    id: 2,
    title: "Creative Poster Campaign",
    category: "Print Design",
    image: "/Portfolio/poster-1.jpg",
    description: "Eye-catching poster series that increased event attendance by 300% through bold visual storytelling."
  },
  {
    id: 3,
    title: "Digital Marketing Suite",
    category: "Digital Design",
    image: "/Portfolio/poster-3.jpg",
    description: "Comprehensive digital graphics package that boosted social media engagement by 250%."
  }
];

const FeaturedWork = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Featured Work
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover some of our most impactful projects that transformed brands and elevated visual experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="group relative overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-hover cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-primary/90 backdrop-blur-sm rounded-full p-2">
                    <Eye className="w-4 h-4 text-primary-foreground" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {project.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center animate-zoom-in">
          <Button
            variant="default"
            size="lg"
            onClick={() => navigate("/portfolio")}
            className="group"
          >
            View All Work
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWork;