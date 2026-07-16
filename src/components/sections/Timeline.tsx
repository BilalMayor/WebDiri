"use client";

import { useRef, useEffect } from "react";
import { personalData } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gsap, clipRevealSection } from "@/lib/gsap";

export function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (!isMobile && trackRef.current) {
        const track = trackRef.current;
        const scrollWidth = track.scrollWidth - window.innerWidth + 100;

        gsap.to(track, {
          x: -scrollWidth,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: `+=${scrollWidth}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });
      } else {
        gsap.from(".timeline-item", {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 40,
          stagger: 0.15,
          duration: 0.6,
          ease: "power2.out",
        });
      }
    }, sectionRef);

    return () => { ctx.revert(); };
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="py-24 md:py-32 relative bg-bg-surface"
    >
      <div className="absolute inset-0 bg-grid-dots opacity-[0.05] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Desktop: Horizontal scroll */}
      <div className="hidden md:block">
        <div className="container-custom mb-16">
          <SectionHeading
            eyebrow="Timeline"
            title="The Journey"
            subtitle="My path in software development, from the first line of code to present."
          />
        </div>

        <div ref={trackRef} className="flex gap-8 px-[var(--section-padding-x)] will-change-transform">
          {personalData.journey.map((event) => (
            <div
              key={event.year}
              className="timeline-item flex-shrink-0 w-[400px] relative"
            >
              {/* Connector line */}
              <div className="absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-white/[0.15] to-transparent" />

              {/* Dot */}
              <div className="relative z-10 flex items-center gap-4 mb-8">
                <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.4)] flex-shrink-0" />
                <span className="font-mono font-bold text-sm text-text-secondary">
                  {event.year}
                </span>
              </div>

              {/* Card */}
              <div className="p-8 rounded-[var(--card-radius-lg)] bg-bg-elevated border-glow transition-all duration-300">
                <h3 className="font-display font-bold text-2xl text-white mb-3">
                  {event.title}
                </h3>
                <p className="font-body text-base text-text-secondary leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
          {/* End marker */}
          <div className="flex-shrink-0 w-[250px] flex items-center justify-center">
            <div className="text-center group">
              <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.6)] mx-auto mb-4 transition-transform group-hover:scale-150" />
              <span className="font-body font-semibold text-sm uppercase tracking-[0.2em] text-white">
                Now & Future
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: Vertical timeline */}
      <div className="md:hidden container-custom">
        <SectionHeading
          eyebrow="Timeline"
          title="The Journey"
          subtitle="My path in software development, from the first line of code to present."
        />

        <div className="relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-[5px] top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent" />

          {personalData.journey.map((event) => (
            <div key={event.year} className="timeline-item relative pl-8 pb-12 last:pb-0">
              {/* Dot */}
              <div className="absolute left-[-4px] top-1 w-3 h-3 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.4)]" />

              <span className="font-mono font-bold text-xs text-text-secondary">
                {event.year}
              </span>
              <h3 className="font-display font-bold text-xl text-white mt-2 mb-2">
                {event.title}
              </h3>
              <p className="font-body text-base text-text-secondary leading-relaxed">
                {event.description}
              </p>
            </div>
          ))}

          {/* End marker */}
          <div className="relative pl-8 pt-8">
            <div className="absolute left-[-4px] top-9 w-3 h-3 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.6)]" />
            <span className="font-body font-semibold text-xs uppercase tracking-[0.2em] text-white">
              Now & Future
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
