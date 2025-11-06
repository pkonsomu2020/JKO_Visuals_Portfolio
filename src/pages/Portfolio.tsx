import Navigation from "@/components/Navigation";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

const Portfolio = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Page header */}
      <section className="pt-24 pb-10 bg-muted/20 border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-primary bg-clip-text text-transparent">Portfolio</span>
          </h1>
          <p className="mt-3 text-muted-foreground max-w-2xl">
            Explore a larger selection of projects across branding, print, digital, and packaging.
          </p>
        </div>
      </section>

      {/* Reuse existing Projects section */}
      <Projects />

      <Footer />
    </div>
  );
};

export default Portfolio;


