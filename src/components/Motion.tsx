"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Page-wide scroll motion. Content is fully visible without JavaScript;
 * animations only run when the user has not asked for reduced motion.
 *
 *   [data-reveal]        fade + rise when scrolled into view
 *   [data-reveal-group]  children reveal in sequence
 *   [data-reveal-rows]   table rows reveal in sequence
 *   [data-bar]           bars grow from the left
 *   [data-count]         numbers count up (data-decimals for precision)
 *   [data-parallax]      gentle vertical drift
 */
export function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const inView = (el: Element) => ({ trigger: el, start: "top 86%", once: true });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { autoAlpha: 0, y: 28, duration: 0.9, ease: "expo.out", scrollTrigger: inView(el) });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((el) => {
        if (el.closest("#top")) return;
        gsap.from(el.children, {
          autoAlpha: 0,
          y: 22,
          duration: 0.9,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: inView(el),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-rows]").forEach((el) => {
        gsap.from(el.children, {
          autoAlpha: 0,
          x: -10,
          duration: 0.6,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: inView(el),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((el) => {
        gsap.from(el, { scaleX: 0, duration: 1.4, ease: "expo.out", scrollTrigger: inView(el) });
      });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals ?? 0);
        const counter = { v: 0 };
        gsap.to(counter, {
          v: target,
          duration: 1.8,
          ease: "expo.out",
          delay: 0.5,
          scrollTrigger: inView(el),
          onUpdate: () => {
            el.textContent = counter.v.toFixed(decimals);
          },
          onComplete: () => {
            el.textContent = target.toFixed(decimals);
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });
      });
    });

    return () => mm.revert();
  });

  return null;
}
