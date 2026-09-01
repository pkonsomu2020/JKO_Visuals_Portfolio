import { Card } from "@/components/ui/card";
import { CheckCircle2, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    company: "TechStart Inc.",
    role: "CEO",
    content: "JKO Visuals transformed our brand identity completely. The new logo and visual system increased our brand recognition significantly. Absolutely phenomenal work.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Michael Chen",
    company: "Green Leaf Restaurant",
    role: "Owner",
    content: "The poster designs for our grand opening were incredible. We saw a massive increase in foot traffic. Their creativity and attention to detail are unmatched.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    company: "Fashion Forward",
    role: "Marketing Director",
    content: "Working with JKO Visuals was a total game changer. Their packaging designs helped us stand out in retail stores and boosted our product sales.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 md:py-28 bg-background relative z-10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
            <span>Client Endorsements</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            What Our{" "}
            <span className="font-serif italic font-normal text-primary">
              Clients Say
            </span>
          </h2>
          <div className="w-12 h-1 bg-primary/80 rounded-full mx-auto mb-4" />
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-normal">
            Real feedback from brand owners, CEOs, and marketing leaders who partnered with JKO Visuals.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className="relative p-8 bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-500 hover:shadow-card group animate-fade-in card-glint flex flex-col justify-between"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-xs font-semibold text-secondary">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>5.0 Verified Review</span>
                  </div>
                  <Quote className="w-8 h-8 text-primary/20 group-hover:text-primary/40 transition-colors" />
                </div>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-normal mb-8 italic">
                  "{testimonial.content}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-primary/30"
                />
                <div>
                  <h4 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-muted-foreground font-normal">
                    {testimonial.role}, {testimonial.company}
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

export default Testimonials;