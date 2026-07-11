"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Content is visible by default in the DOM/CSS at all times — this only
// ever *adds* motion on top of an already-visible page. If this effect
// never runs (slow network, JS error), nothing is left stuck at opacity 0.
export function MotionInit() {
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      document.querySelectorAll<SVGPathElement>(".rope-draw").forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: path, start: "top 92%" },
        });
      });

      const cells = gsap.utils.toArray<HTMLElement>(".net-reveal");
      gsap.set(cells, { opacity: 0, scale: 0.86, y: 26 });
      cells.forEach((el, i) => {
        gsap.to(el, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.9,
          ease: "back.out(1.4)",
          delay: (i % 4) * 0.06,
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });

      gsap.to(".sway-strand", {
        rotate: 0.6,
        transformOrigin: "50% 0%",
        duration: 5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      gsap.to(".sway-cell", {
        y: 6,
        rotate: 0.4,
        duration: 4.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.4, from: "random" },
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
