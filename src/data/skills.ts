export interface Skill {
  name: string;
  level: "Expert" | "Intermediate" | "Beginner";
  percent: number;
  icon?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: Skill[];
}

export const skillsCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "HTML", level: "Expert", percent: 95 },
      { name: "CSS / SCSS", level: "Expert", percent: 90 },
      { name: "JavaScript", level: "Intermediate", percent: 75 },
      { name: "TypeScript", level: "Beginner", percent: 50 },
      { name: "React", level: "Intermediate", percent: 70 },
      { name: "Next.js", level: "Intermediate", percent: 65 },
      { name: "Tailwind CSS", level: "Intermediate", percent: 80 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "REST API", level: "Intermediate", percent: 65 },
      { name: "MySQL", level: "Beginner", percent: 45 },
      { name: "Firebase", level: "Beginner", percent: 40 },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    skills: [
      { name: "Git", level: "Intermediate", percent: 70 },
      { name: "GitHub", level: "Intermediate", percent: 75 },
      { name: "Vercel", level: "Intermediate", percent: 65 },
      { name: "VS Code", level: "Expert", percent: 90 },
      { name: "Figma", level: "Beginner", percent: 40 },
    ],
  },
  {
    id: "soft",
    label: "Soft Skills",
    skills: [
      { name: "Problem Solving", level: "Intermediate", percent: 75 },
      { name: "Teamwork", level: "Intermediate", percent: 80 },
      { name: "Komunikasi Teknis", level: "Intermediate", percent: 70 },
      { name: "Time Management", level: "Intermediate", percent: 65 },
      { name: "Adaptabilitas", level: "Intermediate", percent: 80 },
    ],
  },
];

export const techMarquee = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Git",
  "GitHub",
  "Firebase",
  "MySQL",
  "Figma",
  "Vercel",
  "VS Code",
  "REST API",
];

// Legacy export for backwards compatibility
export const skillsData = {
  frontend: skillsCategories[0].skills.map(({ name, level }) => ({ name, level })),
  backend: skillsCategories[1].skills.map(({ name, level }) => ({ name, level })),
  tools: skillsCategories[2].skills.map(({ name, level }) => ({ name, level })),
  softSkills: skillsCategories[3].skills.map((s) => s.name),
};
