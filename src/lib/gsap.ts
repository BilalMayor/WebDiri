import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export function fadeInUp(
  targets: gsap.TweenTarget,
  options?: {
    trigger?: string | Element;
    start?: string;
    delay?: number;
    stagger?: number;
  }
) {
  const {
    trigger,
    start = "top 85%",
    delay = 0,
    stagger = 0,
  } = options || {};

  return gsap.from(targets, {
    scrollTrigger: trigger
      ? {
          trigger: trigger as string,
          start,
          toggleActions: "play none none reverse",
        }
      : undefined,
    opacity: 0,
    y: 40,
    duration: 0.8,
    delay,
    stagger,
    ease: "power3.out",
  });
}

export function staggerReveal(
  targets: gsap.TweenTarget,
  options?: {
    trigger?: string | Element;
    start?: string;
    stagger?: number;
  }
) {
  const { trigger, start = "top 80%", stagger = 0.12 } = options || {};

  return gsap.from(targets, {
    scrollTrigger: trigger
      ? {
          trigger: trigger as string,
          start,
          toggleActions: "play none none reverse",
        }
      : undefined,
    opacity: 0,
    y: 60,
    duration: 0.6,
    stagger,
    ease: "power2.out",
  });
}

export function textReveal(element: Element) {
  const words = (element.textContent || "").split(" ");
  element.innerHTML = words
    .map(
      (word) =>
        `<span style="display:inline-block;overflow:hidden;vertical-align:bottom;"><span style="display:inline-block;">${word}</span></span>`
    )
    .join(" ");

  const spans = element.querySelectorAll("span > span");

  gsap.from(spans, {
    scrollTrigger: {
      trigger: element,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    opacity: 0,
    y: "100%",
    stagger: 0.06,
    duration: 0.7,
    ease: "power3.out",
  });
}

export function charReveal(element: Element, delay = 0.5) {
  const text = element.textContent || "";
  element.innerHTML = text
    .split("")
    .map(
      (char) =>
        `<span style="display:inline-block;will-change:transform,opacity;">${char === " " ? "&nbsp;" : char}</span>`
    )
    .join("");

  const chars = element.querySelectorAll("span");

  gsap.from(chars, {
    opacity: 0,
    y: 60,
    rotateX: -45,
    duration: 0.8,
    stagger: 0.03,
    ease: "power4.out",
    delay,
  });
}

/** Clip-path section reveal: slides content up from hidden */
export function clipRevealSection(
  element: Element,
  options?: { start?: string; duration?: number }
) {
  const { start = "top 85%", duration = 1.2 } = options || {};

  gsap.fromTo(
    element,
    { clipPath: "inset(100% 0 0 0)" },
    {
      clipPath: "inset(0% 0 0 0)",
      duration,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: element,
        start,
        toggleActions: "play none none reverse",
      },
    }
  );
}

/** Stagger cascade — elegant cascading entrance */
export function staggerCascade(
  targets: gsap.TweenTarget,
  options?: {
    trigger?: string | Element;
    start?: string;
    stagger?: number;
    delay?: number;
  }
) {
  const { trigger, start = "top 80%", stagger = 0.08, delay = 0 } = options || {};

  return gsap.from(targets, {
    scrollTrigger: trigger
      ? {
          trigger: trigger as string,
          start,
          toggleActions: "play none none reverse",
        }
      : undefined,
    opacity: 0,
    y: 30,
    scale: 0.97,
    duration: 0.6,
    stagger,
    delay,
    ease: "power2.out",
  });
}
