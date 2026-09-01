import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import jkoLogo from "@/assets/jko-logo.png";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id: string) => {
    if (location.pathname === "/") {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setIsOpen(false);
        return;
      }
    }
    navigate(`/#${id}`);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
      <nav className="pointer-events-auto w-full max-w-5xl bg-card/75 dark:bg-card/70 backdrop-blur-xl border border-border/80 rounded-full px-5 py-2.5 shadow-lg shadow-black/10 dark:shadow-primary/5 transition-all duration-300 card-glint">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <button 
            onClick={() => scrollToSection("home")} 
            className="flex items-center gap-3 group focus:outline-none"
          >
            <img src={jkoLogo} alt="JKO Visuals" className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1.5 text-sm font-medium">
            <button
              onClick={() => scrollToSection("home")}
              className="px-4 py-2 rounded-full text-foreground/80 hover:text-primary hover:bg-primary/10 transition-all duration-300"
            >
              Home
            </button>
            <Link
              to="/portfolio"
              className="px-4 py-2 rounded-full text-foreground/80 hover:text-primary hover:bg-primary/10 transition-all duration-300"
            >
              Portfolio
            </Link>
            <button
              onClick={() => scrollToSection("services")}
              className="px-4 py-2 rounded-full text-foreground/80 hover:text-primary hover:bg-primary/10 transition-all duration-300"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="px-4 py-2 rounded-full text-foreground/80 hover:text-primary hover:bg-primary/10 transition-all duration-300"
            >
              About
            </button>
          </div>

          {/* Action CTAs & Theme Toggle */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Button 
              size="sm"
              onClick={() => scrollToSection("contact")}
              className="rounded-full px-5 bg-primary hover:bg-primary/90 hover:shadow-glow text-primary-foreground font-semibold transition-all duration-300 group"
            >
              Get in Touch
              <ArrowUpRight className="ml-1.5 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              className="p-2 rounded-full text-foreground hover:bg-muted transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="md:hidden pt-4 pb-2 border-t border-border/60 mt-3 animate-fade-in flex flex-col gap-2">
            <button
              onClick={() => scrollToSection("home")}
              className="px-4 py-2.5 rounded-xl text-left font-medium text-foreground hover:text-primary hover:bg-primary/10 transition-all"
            >
              Home
            </button>
            <Link
              to="/portfolio"
              className="px-4 py-2.5 rounded-xl text-left font-medium text-foreground hover:text-primary hover:bg-primary/10 transition-all"
              onClick={() => setIsOpen(false)}
            >
              Portfolio
            </Link>
            <button
              onClick={() => scrollToSection("services")}
              className="px-4 py-2.5 rounded-xl text-left font-medium text-foreground hover:text-primary hover:bg-primary/10 transition-all"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="px-4 py-2.5 rounded-xl text-left font-medium text-foreground hover:text-primary hover:bg-primary/10 transition-all"
            >
              About
            </button>
            <Button 
              size="sm"
              onClick={() => scrollToSection("contact")}
              className="mt-2 w-full rounded-xl bg-primary text-primary-foreground font-semibold py-2.5 flex items-center justify-center gap-2"
            >
              Get in Touch
              <ArrowUpRight size={16} />
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;
