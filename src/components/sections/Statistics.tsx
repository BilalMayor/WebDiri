"use client";

import { useRef, useEffect } from "react";
import { personalData } from "@/data/personal";
import { useInView } from "@/components/ui/SpotlightCard";
import { useCountUp } from "@/components/ui/AnimatedText";
import { gsap, clipRevealSection } from "@/lib/gsap";

const stats = [
  { key: "projects", value: personalData.stats.projects, suffix: "", label: "Projects Built" },
  { key: "commits", value: personalData.stats.commits, suffix: "+", label: "Commits" },
  { key: "yearsExp", value: personalData.stats.yearsExp, suffix: "+", label: "Years Exp." },
  { key: "deployed", value: personalData.stats.deployed, suffix: "", label: "Live Apps" },
];

function StatItem({ stat, inView }: { stat: (typeof stats)[0]; inView: boolean }) {
  const count = useCountUp(stat.value, 2000, inView);

  return (
    <div className="flex flex-col gap-2 relative z-10 group">
      <div className="font-display font-bold text-white leading-none tracking-tight" style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}>
        {count}
        <span className="text-white/30">{stat.suffix}</span>
      </div>
      <div className="font-body font-medium text-text-secondary text-sm md:text-base uppercase tracking-[0.2em]">
        {stat.label}
      </div>
    </div>
  );
}

export function Statistics() {
  const sectionRef = useRef<HTMLElement>(null);
  const [gridRef, inView] = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (!sectionRef.current) return;
    
    clipRevealSection(sectionRef.current);

    const ctx = gsap.context(() => {
      gsap.from(".stat-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);
    
    return () => { ctx.revert(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 relative bg-bg-elevated overflow-hidden border-y border-white/[0.06]"
    >
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <div 
          ref={gridRef} 
          className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8"
        >
          {stats.map((stat, index) => (
            <div 
              key={stat.key} 
              className="stat-item flex justify-center md:justify-start"
            >
              <StatItem stat={stat} inView={inView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
