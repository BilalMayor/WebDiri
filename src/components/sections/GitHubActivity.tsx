"use client";

import { useEffect, useRef, useState } from "react";
import { personalData } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gsap, clipRevealSection, staggerCascade } from "@/lib/gsap";
import { FaGithub } from "react-icons/fa";

function generateHeatmapData(): { day: string; count: number; opacity: number }[] {
  const data: { day: string; count: number; opacity: number }[] = [];
  const today = new Date();

  for (let i = 365; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const count = Math.floor(Math.random() * 8);
    const opacity = count === 0 ? 0.05 : count / 8;
    data.push({
      day: date.toISOString().split("T")[0],
      count,
      opacity,
    });
  }
  return data;
}

function ContributionHeatmap() {
  const [data, setData] = useState<{ day: string; count: number; opacity: number }[]>([]);

  useEffect(() => {
    setData(generateHeatmapData());
  }, []);

  if (data.length === 0) {
    return <div className="h-[100px] animate-pulse bg-white/[0.02] rounded-lg" />;
  }

  const weeks: typeof data[] = [];
  let currentWeek: typeof data = [];

  data.forEach((day) => {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });
  if (currentWeek.length > 0) weeks.push(currentWeek);

  return (
    <div className="overflow-x-auto pb-4 scrollbar-hide">
      <div className="flex gap-1 min-w-fit">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day, di) => (
              <div
                key={`${wi}-${di}`}
                className="w-3 h-3 rounded-[2px] transition-colors duration-200 hover:ring-1 hover:ring-white bg-white"
                style={{ opacity: day.opacity }}
                title={`${day.day}: ${day.count} contributions`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-4 justify-end">
        <span className="font-body text-xs text-text-muted">Less</span>
        {[0.05, 0.25, 0.5, 0.75, 1].map((opacity) => (
          <div
            key={opacity}
            className="w-3 h-3 rounded-[2px] bg-white"
            style={{ opacity }}
          />
        ))}
        <span className="font-body text-xs text-text-muted">More</span>
      </div>
    </div>
  );
}

const topLanguages = [
  { name: "TypeScript", percent: 45, color: "rgba(255,255,255,1)" },
  { name: "JavaScript", percent: 30, color: "rgba(255,255,255,0.7)" },
  { name: "CSS/SCSS", percent: 15, color: "rgba(255,255,255,0.4)" },
  { name: "HTML", percent: 10, color: "rgba(255,255,255,0.2)" },
];

const recentRepos = [
  { name: "taskflow", desc: "Kanban board built with Next.js", tech: "Next.js" },
  { name: "portodiri", desc: "My personal portfolio website", tech: "React" },
  { name: "weather-dash", desc: "Weather forecasting dashboard", tech: "TypeScript" },
];

export function GitHubActivity() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (sectionRef.current) {
        staggerCascade(".gh-item", { trigger: sectionRef.current });
      }
    }, sectionRef);
    
    return () => { ctx.revert(); };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 relative bg-bg-base">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Open Source"
          title="GitHub Activity"
          subtitle="My code contributions, repositories, and most used languages."
        />

        {/* Heatmap */}
        <div className="gh-item p-8 rounded-[var(--card-radius-lg)] border-glow bg-bg-elevated mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-xl text-white">
              {personalData.stats.contributions}+ Contributions
            </h3>
            <span className="font-body text-xs text-text-muted">Last 365 Days</span>
          </div>
          <ContributionHeatmap />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Top Languages */}
          <div className="gh-item p-8 rounded-[var(--card-radius-lg)] border-glow bg-bg-elevated">
            <h3 className="font-display font-bold text-xl text-white mb-8">
              Language Stats
            </h3>
            {/* Bar */}
            <div className="flex h-2 rounded-full overflow-hidden mb-8">
              {topLanguages.map((lang) => (
                <div
                  key={lang.name}
                  style={{
                    width: `${lang.percent}%`,
                    backgroundColor: lang.color,
                  }}
                  className="transition-all duration-500"
                />
              ))}
            </div>
            <div className="space-y-4">
              {topLanguages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="font-body text-sm font-medium text-white">
                      {lang.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-text-secondary">
                    {lang.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Repos */}
          <div className="gh-item p-8 rounded-[var(--card-radius-lg)] border-glow bg-bg-elevated">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-bold text-xl text-white">
                Recent Repositories
              </h3>
              <a href={personalData.github} target="_blank" rel="noreferrer" className="text-text-muted hover:text-white transition-colors">
                <FaGithub className="w-5 h-5" />
              </a>
            </div>
            <div className="space-y-4">
              {recentRepos.map((repo) => (
                <a
                  key={repo.name}
                  href={`${personalData.github}/${repo.name}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col gap-2 p-4 rounded-xl border border-white/[0.03] bg-bg-surface hover:bg-white/[0.05] hover:border-white/[0.1] transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-white group-hover:underline">
                      {repo.name}
                    </span>
                    <span className="font-mono text-[10px] text-text-secondary border border-white/10 px-2 py-0.5 rounded-full bg-white/[0.02]">
                      {repo.tech}
                    </span>
                  </div>
                  <span className="font-body text-sm text-text-muted">
                    {repo.desc}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
