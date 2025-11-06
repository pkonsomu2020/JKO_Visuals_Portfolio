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
    <footer className="bg-muted/30 border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            JKO Visuals
          </div>
          
          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/jko_visuals/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-card border border-border hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:shadow-glow"
            >
              <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.facebook.com/john.o.kennedy.2025"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-card border border-border hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:shadow-glow"
            >
              <Facebook className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.linkedin.com/in/oumakennedyj/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full bg-card border border-border hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:shadow-glow"
            >
              <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.tiktok.com/@jko_visuals"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="w-10 h-10 rounded-full bg-card border border-border hover:border-primary/50 flex items-center justify-center transition-all duration-300 hover:shadow-glow"
            >
              <TikTokIcon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground">
            © {currentYear} JKO Visuals. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
