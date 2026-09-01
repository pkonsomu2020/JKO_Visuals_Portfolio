import { Instagram, Facebook, Linkedin } from "lucide-react";

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 3v3a6 6 0 0 0 6 6" />
    <path d="M12 3v12.5a3.5 3.5 0 1 1-3.5-3.5h.5" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card/40 border-t border-border/80 py-12 relative z-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-6">
          {/* Brand Headline */}
          <div className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
            JKO Visuals Studio
          </div>
          
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md text-center font-normal">
            Transforming concepts into high-impact visual masterpieces through strategic branding, print media, and digital graphics.
          </p>

          {/* Social Icon Links */}
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/jko_visuals/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-card/80 border border-border/80 hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:shadow-glow card-glint group"
            >
              <Instagram className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.facebook.com/john.o.kennedy.2025"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-card/80 border border-border/80 hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:shadow-glow card-glint group"
            >
              <Facebook className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.linkedin.com/in/oumakennedyj/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-card/80 border border-border/80 hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:shadow-glow card-glint group"
            >
              <Linkedin className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.tiktok.com/@jko_visuals"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="w-10 h-10 rounded-full bg-card/80 border border-border/80 hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:shadow-glow card-glint group"
            >
              <TikTokIcon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>

          <p className="text-xs text-muted-foreground font-normal pt-2">
            Copyright {currentYear} JKO Visuals Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
