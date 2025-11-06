import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";

type Stat = {
  label: string;
  end: number;
  suffix?: string;
};

const STATS: Stat[] = [
  { label: "Years Of Experience", end: 13, suffix: "+" },
  { label: "Projects Completed", end: 8000, suffix: "+" },
  { label: "Happy Clients", end: 120, suffix: "+" },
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

const StatCard = ({ label, end, suffix = "" }: Stat) => {
  const value = useCountUp(end, 1400);
  return (
    <Card className="relative overflow-hidden bg-card/70 backdrop-blur-sm border-border hover:border-primary/50 transition-colors">
      <div className="p-6">
        <div className="text-4xl md:text-5xl font-bold text-primary">
          {value.toLocaleString()}
          {suffix}
        </div>
        <div className="mt-2 text-sm md:text-base text-muted-foreground">{label}</div>
      </div>
      <div className="pointer-events-none absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-primary/15 blur-2xl" />
    </Card>
  );
};

const Stats = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STATS.map((s, i) => (
            <div key={s.label} className="animate-fade-in" style={{ animationDelay: `${i * 0.08}s` }}>
              <StatCard {...s} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;


