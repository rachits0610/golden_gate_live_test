"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HomeAnimations({ children }: { children: ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".home-page-main h1, .home-page-main h2").forEach((heading) => {
        gsap.from(heading, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: heading, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(
        ".home-page-main article:not(.facility-item), .home-page-main .contact-strip, .home-page-main .events-callout, .home-page-main .contact-details-card"
      ).forEach((element) => {
        gsap.from(element, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(
        ".home-page-main img, .home-page-main .property-image-wrap"
      ).forEach((image) => {
        gsap.from(image, {
          clipPath: "inset(100% 0% 0% 0%)",
          scale: 1.06,
          duration: 1,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: image,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, document.querySelector(".home-page-main") ?? undefined);

    return () => ctx.revert();
  }, []);

  return children;
}
