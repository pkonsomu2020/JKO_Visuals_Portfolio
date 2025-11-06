import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, MessageSquare, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-hero bg-clip-text text-transparent">
                Let's Create Together
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Ready to bring your vision to life? Get in touch and let's start
              something amazing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-card animate-zoom-in">
              <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-muted-foreground">
                hello@jkovisuals.com
              </p>
            </Card>

            <Card className="p-6 text-center bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-card animate-zoom-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-12 h-12 rounded-full bg-gradient-secondary flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
            </Card>

            <Card className="p-6 text-center bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-card animate-zoom-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-6 h-6 text-accent-foreground" />
              </div>
              <h3 className="font-semibold mb-2">Social</h3>
              <p className="text-sm text-muted-foreground">@jkovisuals</p>
            </Card>
          </div>

          <Card className="p-8 md:p-12 bg-gradient-to-br from-card to-muted/30 border-primary/30 animate-fade-in">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Start Your Project</h3>
              <p className="text-muted-foreground mb-8">
                Have a project in mind? Let's discuss how we can bring your
                vision to life with stunning design.
              </p>
              <Button variant="hero" size="lg" className="group">
                Send a Message
                <Mail className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
