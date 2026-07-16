"use client";

import { useEffect, useRef } from "react";
import { projectsData } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ExternalLink, ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { gsap, clipRevealSection, staggerCascade } from "@/lib/gsap";

export function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = projectsData.filter((p) => p.featured).slice(0, 3);

  useEffect(() => {
    if (!sectionRef.current) return;
    
    clipRevealSection(sectionRef.current);

    const ctx = gsap.context(() => {
      staggerCascade(".project-card", { trigger: ".projects-grid", start: "top 75%" });
    }, sectionRef);
    
    return () => { ctx.revert(); };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 md:py-32 relative bg-bg-base"
    >
      <div className="container-custom">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected Works"
          subtitle="A showcase of recent projects focusing on performance, clean code, and modern design."
        />

        <div className="projects-grid grid grid-cols-1 md:grid-cols-2 gap-8">
          {featured.map((project, index) => (
            <div
              key={project.id}
              className={`project-card ${index === 0 ? "md:col-span-2" : ""}`}
            >
              <SpotlightCard className="group h-full flex flex-col md:flex-row bg-bg-elevated border-white/[0.06] rounded-[var(--card-radius-lg)] overflow-hidden transition-all duration-500 hover:border-white/[0.15]">
                
                {/* Image / Title Area */}
                <div className={`relative bg-bg-surface overflow-hidden flex items-center justify-center p-12 ${index === 0 ? "md:w-1/2 min-h-[300px] md:min-h-full" : "h-64"}`}>
                  <div className="absolute inset-0 bg-noise opacity-[0.05]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                  
                  <h3 className="font-display font-bold text-3xl md:text-5xl text-white/40 group-hover:text-white transition-colors duration-500 relative z-20 text-center px-4 leading-tight">
                    {project.title}
                  </h3>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-md z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.demoUrl && (
                      <Button asChild>
                        <a href={project.demoUrl} target="_blank" rel="noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Live
                        </a>
                      </Button>
                    )}
                    {project.repoUrl && (
                      <Button variant="secondary" asChild>
                        <a href={project.repoUrl} target="_blank" rel="noreferrer">
                          <FaGithub className="w-4 h-4 mr-2" />
                          Source
                        </a>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Content Area */}
                <div className={`p-8 md:p-10 flex flex-col flex-1 ${index === 0 ? "md:w-1/2" : ""}`}>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.badge && (
                      <Badge variant="accent">{project.badge}</Badge>
                    )}
                    <Badge>{project.category}</Badge>
                    <span className="font-mono text-xs text-text-muted self-center ml-auto">
                      {project.date}
                    </span>
                  </div>

                  <p className="font-body text-base text-text-secondary leading-relaxed mb-8 flex-1">
                    {project.shortDesc}
                  </p>

                  <div className="flex flex-col gap-3">
                    <span className="font-body text-xs uppercase tracking-[0.2em] text-text-muted">
                      Technologies
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="tech" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center project-card">
          <Button variant="secondary" size="lg" asChild className="group">
            <a href="#projects">
              View Complete Archive
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
