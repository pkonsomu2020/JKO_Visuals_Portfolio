import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Award, CheckCircle2, Users, LucideIcon } from "lucide-react";

type Stat = {
  label: string;
  end: number;
  suffix?: string;
  icon: LucideIcon;
};

const STATS: Stat[] = [
  { label: "Years Of Experience", end: 13, suffix: "+", icon: Award },
  { label: "Projects Completed", end: 8000, suffix: "+", icon: CheckCircle2 },
  { label: "Happy Clients", end: 120, suffix: "+", icon: Users },
];

function useCountUp(target: number, durationMs: number) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number>();
  const startRef = useRef<number>();

  useEffect(() => {
    const step = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const progress = Math.min(1, elapsed / durationMs);
      setValue(Math.floor(progress * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, durationMs]);

  return value;
}

const StatCard = ({ label, end, suffix = "", icon: Icon }: Stat) => {
  const value = useCountUp(end, 1400);
  return (
    <Card className="relative overflow-hidden bg-card/80 backdrop-blur-md border border-border/80 hover:border-primary/50 transition-all duration-300 hover:shadow-card card-glint p-6 group">
      <div className="flex items-center justify-between mb-3">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
          <Icon size={24} />
        </div>
        <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-primary">
          {value.toLocaleString()}
          {suffix}
        </div>
      </div>
      <div className="text-sm md:text-base font-medium text-muted-foreground">{label}</div>
      <div className="pointer-events-none absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-primary/15 blur-2xl group-hover:bg-primary/25 transition-all" />
    </Card>
  );
};

const Stats = () => {
  return (
    <section className="py-8 md:py-12 relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STATS.map((s, i) => (
            <div key={s.label} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <StatCard {...s} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;


