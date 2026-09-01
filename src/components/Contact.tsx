import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare, Phone, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Brand Identity",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message Sent Successfully!", {
        description: "Thank you for reaching out to JKO Visuals. We will respond within 24 hours."
      });
      setFormData({ name: "", email: "", service: "Brand Identity", message: "" });
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-background relative z-10">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
              <span>Get In Touch</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              Let's Create{" "}
              <span className="font-serif italic font-normal text-primary">
                Something Amazing
              </span>
            </h2>
            <div className="w-12 h-1 bg-primary/80 rounded-full mx-auto mb-4" />
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto font-normal">
              Have a project in mind or need brand guidance? Reach out today and let's start bringing your vision to life.
            </p>
          </div>

          {/* Quick Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-300 hover:shadow-card card-glint group">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4 text-primary-foreground group-hover:scale-110 transition-transform duration-300 shadow-md">
                <Mail size={22} />
              </div>
              <h3 className="font-bold text-base mb-1 text-foreground">Direct Email</h3>
              <a href="mailto:hello@jkovisuals.com" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">
                hello@jkovisuals.com
              </a>
            </Card>

            <Card className="p-6 text-center bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-300 hover:shadow-card card-glint group" style={{ animationDelay: "0.1s" }}>
              <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4 text-secondary-foreground group-hover:scale-110 transition-transform duration-300 shadow-md">
                <Phone size={22} />
              </div>
              <h3 className="font-bold text-base mb-1 text-foreground">Phone Consultation</h3>
              <a href="tel:+15551234567" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">
                +1 (555) 123-4567
              </a>
            </Card>

            <Card className="p-6 text-center bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-300 hover:shadow-card card-glint group" style={{ animationDelay: "0.2s" }}>
              <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4 text-primary group-hover:scale-110 transition-transform duration-300 shadow-md">
                <MessageSquare size={22} />
              </div>
              <h3 className="font-bold text-base mb-1 text-foreground">Social Direct</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                @jko_visuals
              </p>
            </Card>
          </div>

          {/* Interactive Project Inquiry Form Card */}
          <Card className="p-8 md:p-12 bg-card/90 backdrop-blur-xl border border-border/80 rounded-3xl shadow-2xl card-glint animate-fade-in">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Project Inquiry Form</h3>
                <p className="text-xs sm:text-sm text-muted-foreground font-normal">
                  Fill in your details below and we will send you a tailored project proposal.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Your Name *</label>
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-background/60 border-border/80 focus:border-primary rounded-xl py-5 text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Email Address *</label>
                  <Input
                    type="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-background/60 border-border/80 focus:border-primary rounded-xl py-5 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Requested Service</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full bg-background/60 border border-border/80 focus:border-primary rounded-xl p-3 text-sm text-foreground focus:outline-none"
                >
                  <option value="Brand Identity">Brand Identity System</option>
                  <option value="Logo Design">Logo & Monogram Design</option>
                  <option value="Print Design">Print & Poster Collateral</option>
                  <option value="Digital Graphics">Digital & Social Media Assets</option>
                  <option value="Packaging Design">Packaging & Product Labels</option>
                  <option value="Creative Consulting">Art Direction & Consulting</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Project Details *</label>
                <Textarea
                  rows={5}
                  placeholder="Tell us about your brand, scope, budget, and timeline..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background/60 border-border/80 focus:border-primary rounded-xl p-4 text-sm resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl py-6 bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                {isSubmitting ? (
                  <span>Sending Inquiry...</span>
                ) : (
                  <>
                    <span>Send Message Inquiry</span>
                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
