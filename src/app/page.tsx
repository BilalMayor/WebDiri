import { Hero } from "@/components/sections/Hero";
import { AboutMe } from "@/components/sections/AboutMe";
import { Skills } from "@/components/sections/Skills";
import { Statistics } from "@/components/sections/Statistics";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Timeline } from "@/components/sections/Timeline";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="section-divider" />
      <AboutMe />
      <div className="section-divider" />
      <Skills />
      <Statistics />
      <div className="section-divider" />
      <FeaturedProjects />
      <div className="section-divider" />
      <Timeline />
      <div className="section-divider" />
      <GitHubActivity />
      <div className="section-divider" />
      <Contact />
    </>
  );
}
