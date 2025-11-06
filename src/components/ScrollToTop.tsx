import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isVisible && (
        <Button
          onClick={scrollToTop}
          variant="default"
          size="icon"
          className="w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in bg-gradient-primary hover:scale-110 group"
        >
          <ArrowUp className="w-5 h-5 text-primary-foreground group-hover:translate-y-[-2px] transition-transform duration-200" />
        </Button>
      )}
    </div>
  );
};

export default ScrollToTop;