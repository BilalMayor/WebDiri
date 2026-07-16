"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

interface EncryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
  trigger?: boolean;
}

export function EncryptedText({
  text,
  className = "",
  speed = 30,
  trigger = true,
}: EncryptedTextProps) {
  const [displayed, setDisplayed] = useState(text);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!trigger) return;

    const letters = text.split("");
    let iteration = 0;

    const scramble = () => {
      setDisplayed(
        letters
          .map((letter, index) => {
            if (letter === " ") return " ";
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration < letters.length) {
        iteration += 1 / 3;
        frameRef.current = window.setTimeout(scramble, speed) as unknown as number;
      }
    };

    frameRef.current = window.setTimeout(scramble, 200) as unknown as number;

    return () => clearTimeout(frameRef.current);
  }, [text, speed, trigger]);

  return <span className={className}>{displayed}</span>;
}

export function useCountUp(
  target: number,
  duration = 2000,
  trigger = false
): number {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!trigger || startedRef.current) return;
    startedRef.current = true;

    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [target, duration, trigger]);

  return count;
}

export function useMousePosition() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return pos;
}

export function useMagnetic(
  strength = 0.3
): [React.RefObject<HTMLButtonElement | null>] {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const btn = ref.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * strength;
      const y = (e.clientY - rect.top - rect.height / 2) * strength;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => {
    const btn = ref.current;
    if (!btn) return;
    btn.style.transform = "translate(0, 0)";
    btn.style.transition = "transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)";
    setTimeout(() => {
      if (btn) btn.style.transition = "";
    }, 500);
  }, []);

  useEffect(() => {
    const btn = ref.current;
    if (!btn) return;

    btn.addEventListener("mousemove", handleMouseMove);
    btn.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      btn.removeEventListener("mousemove", handleMouseMove);
      btn.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return [ref];
}
