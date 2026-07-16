"use client";

import { useEffect, useRef } from "react";
import { personalData } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { EncryptedText } from "@/components/ui/AnimatedText";
import { useInView } from "@/components/ui/SpotlightCard";
import { gsap, clipRevealSection, textReveal } from "@/lib/gsap";

export function AboutMe() {
  const sectionRef = useRef<HTMLElement>(null);
  const [introRef, introInView] = useInView({ threshold: 0.3 });

  useEffect(() => {
    if (!sectionRef.current) return;
    
    // Apply clip-path reveal to the whole section
    clipRevealSection(sectionRef.current);

    const ctx = gsap.context(() => {
      gsap.from(".about-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      });
      
      const pElements = document.querySelectorAll('.about-text-reveal');
      pElements.forEach(p => {
        textReveal(p);
      });
    }, sectionRef);

    return () => { ctx.revert(); };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 relative bg-bg-surface overflow-hidden"
    >
      <div className="container-custom relative z-10">
        <SectionHeading
          eyebrow="About"
          title="The Developer"
          subtitle="Understanding the motivation and principles behind the code."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          {/* Main Content (Left, 7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div ref={introRef} className="about-item">
              <p className="text-white font-body text-lg md:text-xl leading-relaxed">
                <EncryptedText text={personalData.about.intro} trigger={introInView} speed={20} />
              </p>
            </div>

            <div className="space-y-6">
              <p className="about-text-reveal text-text-secondary font-body text-base md:text-lg leading-relaxed">
                {personalData.about.background}
              </p>
              <p className="about-text-reveal text-text-secondary font-body text-base md:text-lg leading-relaxed">
                {personalData.about.motivation}
              </p>
            </div>

            {/* Goal Highlight */}
            <div className="about-item p-6 md:p-8 rounded-[var(--card-radius-lg)] border-glow bg-bg-base relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h4 className="font-display font-bold text-white text-sm uppercase tracking-[0.2em] mb-3">
                Career Goal
              </h4>
              <p className="text-text-secondary font-body text-base leading-relaxed relative z-10">
                {personalData.about.goal}
              </p>
            </div>
          </div>

          {/* Side Info (Right, 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Values Card */}
            <Card className="about-item p-6 md:p-8">
              <h4 className="font-display font-bold text-white text-sm uppercase tracking-[0.2em] mb-6">
                Core Principles
              </h4>
              <ul className="space-y-4">
                {[
                  "Consistency & Discipline",
                  "Clean Code Advocate",
                  "Continuous Learning",
                  "User-Centered Thinking",
                ].map((value, i) => (
                  <li
                    key={value}
                    className="flex items-center gap-4 group"
                  >
                    <span className="font-mono text-xs text-text-muted w-6">0{i + 1}</span>
                    <span className="text-text-secondary font-body text-sm group-hover:text-white transition-colors">
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Location", value: personalData.locationShort },
                { label: "Status", value: personalData.status },
                { label: "Focus", value: "Frontend UI/UX" },
                { label: "Experience", value: `${personalData.stats.yearsExp}+ Years` },
              ].map((item, i) => (
                <div key={i} className="about-item p-5 rounded-[var(--card-radius)] border-glow bg-bg-base flex flex-col gap-2">
                  <span className="font-body text-[10px] text-text-muted uppercase tracking-[0.2em]">
                    {item.label}
                  </span>
                  <span className="font-body font-medium text-sm text-white">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
