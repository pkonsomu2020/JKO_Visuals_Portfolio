import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Maximize2, Eye } from "lucide-react";

type Project = {
  id: number;
  title: string;
  category: string;
  image: string;
};

const categories = ["All", "Branding", "Print", "Digital", "Packaging"];

const projects: Project[] = [
  { id: 1, title: "Creative Poster Design", category: "Print", image: "/Portfolio/poster-1.jpg" },
  { id: 2, title: "Brand Identity Poster", category: "Branding", image: "/Portfolio/poster-2.jpg" },
  { id: 3, title: "Digital Art Poster", category: "Digital", image: "/Portfolio/poster-3.jpg" },
  { id: 4, title: "Typography Poster", category: "Print", image: "/Portfolio/poster-4.jpg" },
  { id: 5, title: "Brand Campaign", category: "Branding", image: "/Portfolio/poster-5.jpg" },
  { id: 6, title: "Product Launch Poster", category: "Packaging", image: "/Portfolio/poster-6.jpg" },
  { id: 7, title: "Event Poster Design", category: "Print", image: "/Portfolio/poster-7.jpg" },
  { id: 8, title: "Digital Marketing", category: "Digital", image: "/Portfolio/poster-8.jpg" },
  { id: 9, title: "Corporate Branding", category: "Branding", image: "/Portfolio/poster-9.jpg" },
  { id: 10, title: "Promotional Design", category: "Print", image: "/Portfolio/poster-10.jpg" },
  { id: 11, title: "Package Design Concept", category: "Packaging", image: "/Portfolio/poster-11.jpg" },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="py-20 md:py-28 bg-muted/20 relative z-10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
            <span>Portfolio Archive</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Visual Works &{" "}
            <span className="font-serif italic font-normal text-primary">
              Masterpieces
            </span>
          </h2>
          <div className="w-12 h-1 bg-primary/80 rounded-full mx-auto mb-4" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-normal">
            Explore our comprehensive design gallery. Click any project poster to view in full resolution.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12 animate-zoom-in">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <Button
                key={category}
                variant={isActive ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "border-border/80 hover:border-primary/40 hover:bg-card card-glint"
                }`}
              >
                {category}
              </Button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative overflow-hidden bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-500 hover:shadow-card cursor-pointer animate-fade-in card-glint"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Overlay backdrop */}
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Center Quick View indicator */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-primary/90 backdrop-blur-md text-primary-foreground rounded-full px-4 py-2 flex items-center gap-2 text-xs font-semibold shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <Maximize2 size={14} />
                    <span>View Poster</span>
                  </div>
                </div>

                {/* Bottom text panel reveal */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-10">
                  <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20 inline-block mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                </div>
              </div>
            </Card>
          ))}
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

              <div className="relative aspect-auto max-h-[65vh] overflow-hidden rounded-2xl border border-border bg-black mb-2 flex items-center justify-center">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="max-h-[65vh] w-auto object-contain rounded-xl"
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
