"use client";

import { useEffect, useRef } from "react";
import { personalData } from "@/data/personal";
import { techMarquee } from "@/data/skills";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { gsap, charReveal, staggerCascade } from "@/lib/gsap";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Reveal main title
      if (titleRef.current) {
        charReveal(titleRef.current, 0.2);
      }

      // 2. Cascade remaining hero info
      staggerCascade(".hero-info", { delay: 0.8 });

      // 3. Stagger Bento grid items
      gsap.from(".bento-cell", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        delay: 1.2,
      });
    }, sectionRef);

    // Mouse parallax for grid
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      document.documentElement.style.setProperty("--mouse-x", `${x * 100}%`);
      document.documentElement.style.setProperty("--mouse-y", `${y * 100}%`);
      
      if (sectionRef.current) {
        sectionRef.current.style.backgroundPosition = `${x * 20}px ${y * 20}px`;
      }
    };
    
    window.addEventListener("mousemove", handleMouseMove);

    return () => { 
      ctx.revert();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen pt-32 pb-24 overflow-hidden bg-grid-dots bg-fixed transition-all duration-300 ease-out"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-base/80 to-bg-base pointer-events-none" />
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10 flex flex-col gap-16">
        
        {/* TOP: Typographic Hero */}
        <div className="flex flex-col gap-6 md:gap-8 max-w-4xl">
          <div className="hero-info flex items-center gap-4">
            <StatusBadge status={personalData.status} />
            <span className="flex items-center gap-1.5 text-text-secondary font-body text-sm">
              <MapPin className="w-3.5 h-3.5" />
              {personalData.locationShort}
            </span>
          </div>

          <h1
            ref={titleRef}
            className="font-display font-bold text-white leading-[0.95] tracking-[-0.04em] uppercase"
            style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)" }}
          >
            {personalData.firstName}
            <br />
            {personalData.lastName}.
          </h1>

          <div className="hero-info flex flex-col sm:flex-row sm:items-center gap-6 mt-4">
            <p className="text-text-secondary font-body text-lg md:text-xl leading-relaxed max-w-xl">
              {personalData.tagline}
            </p>
            <div className="hidden sm:block w-px h-12 bg-white/10" />
            <span className="font-body font-semibold uppercase text-xs tracking-[0.2em] text-white/50">
              {personalData.role}
            </span>
          </div>

          <div className="hero-info flex flex-wrap gap-4 pt-4">
            <Button size="lg" asChild>
              <a href="#projects">
                View Work
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <a href="#contact">Contact</a>
            </Button>
          </div>
        </div>

        {/* BOTTOM: Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[160px]">
          
          {/* Bento 1: Stats */}
          <div className="bento-cell md:col-span-2 flex flex-col justify-between group">
            <div className="flex items-center justify-between">
              <span className="font-body text-xs uppercase tracking-[0.2em] text-text-muted">Impact</span>
              <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-white transition-colors group-hover:translate-x-1" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="font-display font-bold text-3xl text-white">{personalData.stats.projects}</div>
                <div className="font-body text-xs text-text-secondary mt-1">Projects</div>
              </div>
              <div>
                <div className="font-display font-bold text-3xl text-white">{personalData.stats.commits}+</div>
                <div className="font-body text-xs text-text-secondary mt-1">Commits</div>
              </div>
              <div>
                <div className="font-display font-bold text-3xl text-white">{personalData.stats.yearsExp}+</div>
                <div className="font-body text-xs text-text-secondary mt-1">Years</div>
              </div>
            </div>
          </div>

          {/* Bento 2: Connect */}
          <a href={personalData.github} target="_blank" rel="noreferrer" className="bento-cell group flex flex-col items-center justify-center gap-4 text-center hover:bg-white hover:text-black transition-all duration-500">
            <FaGithub className="w-10 h-10 text-white group-hover:text-black transition-colors" />
            <div>
              <div className="font-display font-bold text-lg">@{personalData.githubUsername}</div>
              <div className="font-body text-xs text-text-secondary group-hover:text-black/60">Follow on GitHub</div>
            </div>
          </a>

          {/* Bento 3: Tech Marquee */}
          <div className="bento-cell md:col-span-2 lg:col-span-1 p-0 overflow-hidden relative flex items-center bg-white/[0.02]">
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-bg-elevated to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-bg-elevated to-transparent z-10" />
            <div className="flex flex-col gap-4 w-full transform -rotate-12 scale-110">
              <div className="flex gap-4 animate-marquee whitespace-nowrap">
                {[...techMarquee].map((tech, i) => (
                  <span key={`t1-${i}`} className="font-display font-bold text-2xl text-white/10 uppercase tracking-wider">{tech}</span>
                ))}
              </div>
              <div className="flex gap-4 animate-marquee-reverse whitespace-nowrap">
                {[...techMarquee].reverse().map((tech, i) => (
                  <span key={`t2-${i}`} className="font-display font-bold text-2xl text-white/10 uppercase tracking-wider">{tech}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Bento 4: Quote */}
          <div className="bento-cell md:col-span-3 lg:col-span-2 bg-white/[0.02] flex items-center">
            <div className="flex gap-4 items-start">
              <span className="font-display font-bold text-6xl text-white/10 leading-none">"</span>
              <p className="font-body text-lg text-text-secondary leading-relaxed italic pr-6 pt-2">
                Code is like humor. When you have to explain it, it's bad.
              </p>
            </div>
          </div>

          {/* Bento 5: Resume */}
          <a href="/cv.pdf" target="_blank" download className="bento-cell group flex items-center justify-between border-white/[0.1] bg-white/[0.02] hover:bg-white/[0.05]">
            <div className="flex flex-col gap-1">
              <span className="font-display font-bold text-lg text-white">Resume</span>
              <span className="font-body text-xs text-text-secondary">Download PDF</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
              <Download className="w-4 h-4" />
            </div>
          </a>

        </div>
      </div>
    </section>
  );
}
