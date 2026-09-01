import Navigation from "@/components/Navigation";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <Navigation />

      {/* Main Portfolio Showcase with Single Header */}
      <main className="pt-20 sm:pt-24">
        <Projects />
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;


