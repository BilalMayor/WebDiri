"use client";

import * as React from "react";
import Link from "next/link";
import { personalData } from "@/data/personal";
import { Menu, X, Home, User, Code2, FolderGit2, History, Mail } from "lucide-react";
import { StatusBadge } from "@/components/ui/Badge";
import { gsap } from "@/lib/gsap";

const navLinks = [
  { name: "About", href: "#about", icon: User },
  { name: "Skills", href: "#skills", icon: Code2 },
  { name: "Projects", href: "#projects", icon: FolderGit2 },
  { name: "Journey", href: "#journey", icon: History },
  { name: "Contact", href: "#contact", icon: Mail },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("");

  React.useEffect(() => {
    // Determine active section on scroll
    const handleScroll = () => {
      const sections = ["about", "skills", "projects", "journey", "contact"];
      let current = "";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    const item = e.currentTarget;
    const rect = item.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const distance = Math.abs(e.clientX - centerX);
    
    // Scale based on distance (max scale 1.4 when distance is 0)
    const scale = Math.max(1, 1.4 - distance * 0.01);
    
    // Apply transform only to the icon inside
    const iconContainer = item.querySelector('.dock-icon-container') as HTMLElement;
    if (iconContainer) {
      iconContainer.style.transform = `scale(${scale})`;
      iconContainer.style.transition = 'none'; // remove transition for smooth tracking
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const item = e.currentTarget;
    const iconContainer = item.querySelector('.dock-icon-container') as HTMLElement;
    if (iconContainer) {
      iconContainer.style.transform = `scale(1)`;
      iconContainer.style.transition = 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
    }
  };

  // Mobile menu animation
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        ".mobile-link",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, ease: "power3.out", duration: 0.6, delay: 0.2 }
      );
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  return (
    <>
      {/* Desktop Floating Dock */}
      <div className="hidden md:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <nav className="glass-dark px-4 py-3 rounded-full flex items-center gap-2 border-glow">
          {/* Home Link / Logo */}
          <Link
            href="/"
            className="group relative px-3 py-2 flex flex-col items-center justify-center dock-item"
            onMouseMove={(e) => handleMouseMove(e, -1)}
            onMouseLeave={handleMouseLeave}
            aria-label="Home"
          >
            <div className="dock-icon-container flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.05] group-hover:bg-white/[0.1] transition-colors border border-white/[0.06] group-hover:border-white/[0.2]">
              <span className="font-display font-bold text-lg text-white group-hover:text-white transition-colors">
                R
              </span>
            </div>
            
            {/* Tooltip */}
            <span className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-bg-surface border border-white/10 px-3 py-1 rounded text-xs font-body font-medium whitespace-nowrap text-white">
              Home
            </span>
            
            {activeSection === "" && (
              <span className="absolute -bottom-1 w-1 h-1 rounded-full bg-white opacity-80" />
            )}
          </Link>

          <div className="w-px h-8 bg-white/[0.1] mx-2" />

          {/* Section Links */}
          {navLinks.map((link, i) => {
            const Icon = link.icon;
            const isActive = activeSection === link.href.substring(1);
            
            return (
              <Link
                key={link.name}
                href={link.href}
                className="group relative px-2 py-2 flex flex-col items-center justify-center dock-item"
                onMouseMove={(e) => handleMouseMove(e, i)}
                onMouseLeave={handleMouseLeave}
                aria-label={link.name}
              >
                <div className={`dock-icon-container flex items-center justify-center w-10 h-10 transition-colors ${isActive ? 'text-white' : 'text-text-secondary group-hover:text-white'}`}>
                  <Icon strokeWidth={isActive ? 2.5 : 2} className="w-5 h-5" />
                </div>
                
                {/* Tooltip */}
                <span className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-bg-surface border border-white/10 px-3 py-1 rounded text-xs font-body font-medium whitespace-nowrap text-white">
                  {link.name}
                </span>

                {/* Active Indicator */}
                <span className={`absolute -bottom-1 w-1 h-1 rounded-full bg-white transition-opacity duration-300 ${isActive ? 'opacity-80' : 'opacity-0'}`} />
              </Link>
            );
          })}

          <div className="w-px h-8 bg-white/[0.1] mx-2" />

          {/* GitHub / External */}
          <a
            href={personalData.github}
            target="_blank"
            rel="noreferrer"
            className="group relative px-3 py-2 flex flex-col items-center justify-center dock-item"
            onMouseMove={(e) => handleMouseMove(e, navLinks.length)}
            onMouseLeave={handleMouseLeave}
            aria-label="GitHub"
          >
            <div className="dock-icon-container flex items-center justify-center w-10 h-10 rounded-full bg-white text-black hover:bg-white/90 transition-colors">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </div>
            <span className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-bg-surface border border-white/10 px-3 py-1 rounded text-xs font-body font-medium whitespace-nowrap text-white">
              GitHub
            </span>
          </a>
        </nav>
      </div>

      {/* Mobile Top Header */}
      <header className="md:hidden fixed top-0 left-0 w-full z-50 glass-dark border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-display font-bold text-xl text-white">
            Rizky<span className="text-text-muted">.dev</span>
          </Link>
          <button
            className="p-2 text-text-secondary hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-black/95 backdrop-blur-xl transition-all duration-300 flex flex-col pt-24 pb-8 px-6 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-6 flex-1 justify-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="mobile-link font-display font-bold text-4xl text-white opacity-0"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span>{link.name}</span>
                <link.icon className="w-6 h-6 text-text-muted" />
              </div>
            </Link>
          ))}
        </nav>
        
        <div className="mobile-link opacity-0 flex flex-col items-center gap-6 mt-8">
          <StatusBadge status={personalData.status} />
          <a
            href={personalData.github}
            target="_blank"
            rel="noreferrer"
            className="w-full py-4 rounded-xl bg-white text-black font-body font-semibold flex items-center justify-center gap-2"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View GitHub Profile
          </a>
        </div>
      </div>
    </>
  );
}
