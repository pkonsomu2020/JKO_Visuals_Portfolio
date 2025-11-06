import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const categories = ["All", "Branding", "Print", "Digital", "Packaging"];

const projects = [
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

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Featured Work
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of projects that showcase creativity, innovation, and
            attention to detail.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-zoom-in">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="group relative overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-hover cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {project.category}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
