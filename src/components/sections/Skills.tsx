"use client";

import { useEffect, useRef, useState } from "react";
import { skillsCategories, techMarquee } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { useInView } from "@/components/ui/SpotlightCard";
import { gsap, clipRevealSection } from "@/lib/gsap";

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState("frontend");
  const [barsRef, barsInView] = useInView({ threshold: 0.2 });

  const activeCategory = skillsCategories.find((c) => c.id === activeTab)!;

  useEffect(() => {
    if (!sectionRef.current) return;
    
    clipRevealSection(sectionRef.current);

    const ctx = gsap.context(() => {
      gsap.from(".skill-tab", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 20,
        stagger: 0.08,
        duration: 0.5,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => { ctx.revert(); };
  }, []);

  useEffect(() => {
    if (!barsInView) return;
    const bars = document.querySelectorAll(".skill-bar-fill");
    
    // Reset width first when tab changes
    gsap.set(bars, { width: "0%" });
    
    // Animate to target
    bars.forEach((bar) => {
      const el = bar as HTMLElement;
      const target = el.dataset.percent || "0";
      gsap.to(el, {
        width: `${target}%`,
        duration: 1.2,
        ease: "power3.out",
        delay: Math.random() * 0.2,
      });
    });
  }, [barsInView, activeTab]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 md:py-32 relative bg-bg-base overflow-hidden"
    >
      <div className="container-custom relative z-10">
        <SectionHeading
          eyebrow="Capabilities"
          title="Tech Stack"
          subtitle="The tools and technologies I use to build modern, high-performance web applications."
        />

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-12 p-1.5 rounded-full border border-white/[0.06] bg-bg-surface w-fit">
          {skillsCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`skill-tab px-6 py-2 rounded-full font-body font-medium text-sm transition-all duration-300 cursor-pointer ${
                activeTab === cat.id
                  ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                  : "bg-transparent text-text-secondary hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div ref={barsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 min-h-[300px]">
          {activeCategory.skills.map((skill, index) => (
            <div
              key={`${activeTab}-${skill.name}`}
              className="p-5 md:p-6 rounded-[var(--card-radius-lg)] border-glow bg-bg-surface hover:bg-bg-elevated transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-display font-bold text-lg text-white">
                  {skill.name}
                </span>
                <span className="font-mono text-xs text-text-muted">
                  {skill.percent}%
                </span>
              </div>
              
              {/* Minimal Progress Bar */}
              <div className="w-full h-1 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="skill-bar-fill h-full rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.3)]"
                  data-percent={skill.percent}
                  style={{ width: "0%" }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Large Marquee Background */}
        <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 -z-10 pointer-events-none overflow-hidden opacity-[0.03]">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[...techMarquee, ...techMarquee].map((tech, i) => (
              <span
                key={`bg-${i}`}
                className="font-display font-bold text-[120px] leading-none uppercase text-transparent"
                style={{ WebkitTextStroke: "1px white" }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
