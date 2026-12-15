"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// Smooth scroll + page-wide scroll animations. Nothing here runs under reduced motion.
export default function ScrollFX() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // inertial smooth scroll on mouse/trackpad; touch keeps native scrolling
      const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
      const raf = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      // in-page anchor links glide instead of jumping
      const onClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute("href")!;
        const target = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
        if (target === null) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: id === "#top" ? 0 : -64 });
        history.replaceState(null, "", id);
      };
      document.addEventListener("click", onClick);

      // progress bar
      gsap.to(bar.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      // hero: name splits apart, portrait lifts, the whole block dims as you leave
      const hero = { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true };
      gsap.to("[data-hero-a]", { xPercent: -18, ease: "none", scrollTrigger: hero });
      gsap.to("[data-hero-b]", { xPercent: 14, ease: "none", scrollTrigger: hero });
      gsap.to("[data-hero-portrait]", { yPercent: -22, scale: 1.08, ease: "none", scrollTrigger: hero });

      // marquee: drifts on its own, speeds up and flips direction with scroll velocity
      const strip = document.querySelector<HTMLElement>("[data-marquee]");
      let loop: gsap.core.Tween | undefined;
      let st: ScrollTrigger | undefined;
      if (strip) {
        strip.style.animation = "none";
        loop = gsap.to(strip, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
        st = ScrollTrigger.create({
          onUpdate: (self) => {
            const boost = self.direction * gsap.utils.clamp(1, 8, Math.abs(self.getVelocity()) / 200);
            gsap.to(loop!, {
              timeScale: boost,
              duration: 0.15,
              overwrite: true,
              onComplete: () => void gsap.to(loop!, { timeScale: self.direction, duration: 1.2, ease: "power2.out" }),
            });
          },
        });
      }

      // big footer word: letters rise one after another as it scrolls in
      gsap.from("[data-letter]", {
        yPercent: 110,
        rotate: 6,
        stagger: 0.04,
        ease: "none",
        scrollTrigger: { trigger: "[data-bigword]", start: "top bottom", end: "bottom 85%", scrub: 0.6 },
      });

      return () => {
        document.removeEventListener("click", onClick);
        gsap.ticker.remove(raf);
        lenis.destroy();
        loop?.kill();
        st?.kill();
        if (strip) strip.style.animation = "";
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left scale-x-0 bg-orange motion-reduce:hidden"
    />
  );
}
