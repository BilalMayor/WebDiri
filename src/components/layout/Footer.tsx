import Link from "next/link";
import { personalData } from "@/data/personal";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-bg-base">
      <div className="container-custom py-16 pb-32 md:pb-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-16">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-1">
              <span className="font-display font-bold text-2xl text-white">
                Rizky<span className="text-text-muted">.dev</span>
              </span>
            </Link>
            <p className="text-text-secondary font-body text-sm leading-relaxed max-w-xs">
              {personalData.tagline}
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse-dot" />
              <span className="text-text-secondary font-body text-xs uppercase tracking-wider">
                {personalData.status}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-[0.2em]">
              Navigation
            </h3>
            <nav className="flex flex-col gap-3">
              {[
                { name: "About", href: "#about" },
                { name: "Skills", href: "#skills" },
                { name: "Projects", href: "#projects" },
                { name: "Journey", href: "#journey" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-text-secondary hover:text-white font-body text-sm transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social & Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-[0.2em]">
              Connect
            </h3>
            <div className="flex flex-col gap-3">
              {[
                {
                  icon: FaGithub,
                  label: "GitHub",
                  href: personalData.github,
                },
                {
                  icon: FaLinkedin,
                  label: "LinkedIn",
                  href: personalData.linkedin,
                },
                {
                  icon: FaInstagram,
                  label: "Instagram",
                  href: personalData.instagram,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-text-secondary hover:text-white font-body text-sm transition-colors duration-200 group w-fit"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted font-body text-xs">
            &copy; {currentYear} {personalData.name}. All rights reserved.
          </p>
          <p className="text-text-muted font-body text-xs">
            Built with <span className="text-white">Next.js</span>,{" "}
            <span className="text-white">GSAP</span> &{" "}
            <span className="text-white">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
