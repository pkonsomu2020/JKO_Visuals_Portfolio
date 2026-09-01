import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowRight, Eye, Maximize2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Project = {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
};

const featuredProjects: Project[] = [
  {
    id: 1,
    title: "Brand Identity Revolution",
    category: "Branding",
    image: "/Portfolio/poster-2.jpg",
    description: "Complete brand transformation for a tech startup, creating a modern visual identity system that resonates with their target audience."
  },
  {
    id: 2,
    title: "Creative Poster Campaign",
    category: "Print Design",
    image: "/Portfolio/poster-1.jpg",
    description: "Eye-catching poster series designed for a major cultural event, driving bold engagement through visual storytelling."
  },
  {
    id: 3,
    title: "Digital Marketing Suite",
    category: "Digital Design",
    image: "/Portfolio/poster-3.jpg",
    description: "Comprehensive digital graphics package crafted for social channels, web banners, and online campaign promotions."
  }
];

const FeaturedWork = () => {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="py-20 md:py-28 bg-background relative z-10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
            <span>Portfolio Highlights</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Featured{" "}
            <span className="font-serif italic font-normal text-primary">
              Creative Projects
            </span>
          </h2>
          <div className="w-12 h-1 bg-primary/80 rounded-full mx-auto mb-4" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-normal">
            Discover a curated selection of our most impactful design transformations across branding, print, and digital mediums.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <Card
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative overflow-hidden bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-500 hover:shadow-hover cursor-pointer animate-fade-in card-glint flex flex-col justify-between"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="bg-primary backdrop-blur-md text-primary-foreground rounded-full px-4 py-2 flex items-center gap-2 text-xs font-semibold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <Maximize2 size={14} />
                    <span>Quick Preview</span>
                  </div>
                </div>
                
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-background/80 backdrop-blur-md rounded-full p-2 text-primary border border-border">
                    <Eye size={16} />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-normal">
                  {project.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center animate-zoom-in">
          <Button
            size="lg"
            onClick={() => navigate("/portfolio")}
            className="rounded-full px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
          >
            Explore Complete Portfolio
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-4xl bg-card/95 backdrop-blur-xl border border-border/80 p-6 rounded-3xl shadow-2xl overflow-hidden">
          {selectedProject && (
            <div>
              <DialogHeader className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                    {selectedProject.category}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Eye size={14} className="text-primary" />
                    Full Resolution Poster Preview
                  </span>
                </div>
                <DialogTitle className="text-2xl sm:text-3xl font-bold text-foreground">
                  {selectedProject.title}
                </DialogTitle>
              </DialogHeader>

              <div className="relative aspect-auto max-h-[60vh] overflow-hidden rounded-2xl border border-border bg-black mb-4 flex items-center justify-center">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="max-h-[60vh] w-auto object-contain rounded-xl"
                />
              </div>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {selectedProject.description}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default FeaturedWork;