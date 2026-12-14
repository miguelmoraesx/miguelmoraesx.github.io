"use client";

import { useEffect, useRef, useState } from "react";

/** Progressive enhancement: content stays visible without JavaScript. */
export function PortfolioMotion({ locale }: { locale: "en" | "pt" }) {
  const [paused, setPaused] = useState(false);
  const control = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let active: HTMLElement | null = null;
    const reset = () => {
      cancelAnimationFrame(frame);
      active?.style.removeProperty("--pointer-x");
      active?.style.removeProperty("--pointer-y");
      active = null;
    };
    const move = (event: PointerEvent) => {
      if (root.dataset.motion !== "active" || !finePointer.matches) return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(".hero, .project-row, .skill-group, .cve-card") : null;
      if (active !== target) reset();
      active = target;
      if (!target) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = target.getBoundingClientRect();
        target.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
        target.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
      });
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      reset();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;
    const sync = () => {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
      const disabled = paused || preference.matches;
      root.dataset.motion = disabled ? "paused" : "active";
      if (disabled || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          observer?.unobserve(entry.target);
          const animation = entry.target.animate([
            { opacity: 0.25, transform: "translateY(18px)" },
            { opacity: 1, transform: "translateY(0)" },
          ], { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" });
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        });
      }, { threshold: 0.08 });
      document.querySelectorAll(".section-heading, .cve-card, .experience-entry, .featured-project, .project-row, .research-item, .skill-group, .education-layout, .awards-list article, .contact-layout").forEach(element => observer?.observe(element));
    };
    sync();
    preference.addEventListener("change", sync);
    return () => {
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      preference.removeEventListener("change", sync);
      delete root.dataset.motion;
    };
  }, [paused]);

  // Pause the decorative animation while its section is off screen.
  useEffect(() => {
    const element = control.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const hero = element.closest(".hero");
    const updateVisibility = () => {
      document.documentElement.dataset.tabHidden = String(document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting);
      if (hero instanceof HTMLElement) hero.dataset.visible = String(entry.isIntersecting);
    });
    observer.observe(hero || element);
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
      delete document.documentElement.dataset.tabHidden;
    };
  }, []);

  return <div className="motion-composition" ref={control}>
    <svg className="signal-map" viewBox="0 0 280 160" fill="none" aria-hidden="true">
      <path className="signal-grid" d="M0 40H280M0 80H280M0 120H280M60 0V160M140 0V160M220 0V160" />
      <g className="signal-orbit"><ellipse cx="140" cy="80" rx="98" ry="48" /><circle cx="238" cy="80" r="3" /></g>
      <g className="signal-orbit signal-orbit-secondary"><ellipse cx="140" cy="80" rx="65" ry="65" /><circle cx="140" cy="15" r="3" /></g>
      <path className="signal-cross" d="M130 80H150M140 70V90" />
      <circle className="signal-core" cx="140" cy="80" r="21" />
      <circle className="signal-pulse" cx="140" cy="80" r="30" />
      <circle className="signal-pulse signal-pulse-delayed" cx="140" cy="80" r="30" />
    </svg>
    <button type="button" className="motion-toggle focus-ring" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
      <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>
      {locale === "pt" ? (paused ? "Retomar animações" : "Pausar animações") : (paused ? "Resume animations" : "Pause animations")}
    </button>
  </div>;
}
