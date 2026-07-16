"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const isMobile = window.matchMedia("(pointer: coarse)").matches;
    if (isMobile) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    let cursorX = 0;
    let cursorY = 0;
    let dotX = 0;
    let dotY = 0;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      cursor.style.transform = `translate(${cursorX - 4}px, ${cursorY - 4}px)`;
    };

    const animate = () => {
      dotX += (cursorX - dotX) * 0.08;
      dotY += (cursorY - dotY) * 0.08;
      dot.style.transform = `translate(${dotX - 16}px, ${dotY - 16}px)`;
      rafId = requestAnimationFrame(animate);
    };

    const onHoverStart = () => setIsHovering(true);
    const onHoverEnd = () => setIsHovering(false);

    document.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(animate);

    const interactives = document.querySelectorAll("a, button, [role='button'], input, textarea, select");
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onHoverStart);
      el.addEventListener("mouseleave", onHoverEnd);
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onHoverStart);
        el.removeEventListener("mouseleave", onHoverEnd);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="hidden md:block fixed top-0 left-0 rounded-full bg-white pointer-events-none z-[99999] transition-all duration-200 mix-blend-difference"
        style={{
          width: isHovering ? "16px" : "8px",
          height: isHovering ? "16px" : "8px",
        }}
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className="hidden md:block fixed top-0 left-0 rounded-full border pointer-events-none z-[99998] transition-all duration-200 mix-blend-difference"
        style={{
          width: isHovering ? "48px" : "32px",
          height: isHovering ? "48px" : "32px",
          opacity: isHovering ? 0.6 : 0.3,
          borderColor: "rgba(255, 255, 255, 1)",
        }}
        aria-hidden="true"
      />
    </>
  );
}
