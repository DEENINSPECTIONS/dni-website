"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll reveals ([data-reveal]) and number count-ups ([data-count]).
 * Pages are complete without this: only elements still below the screen get hidden.
 */
export function Motion() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frames: number[] = [];

    const count = (el: HTMLElement) => {
      const full = el.textContent ?? "";
      const match = full.match(/^(\d+)(.*)$/);
      if (!match) return;
      const [, end, rest] = match;
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 1400, 1);
        el.textContent = p === 1 ? full : `${Math.round(Number(end) * (1 - (1 - p) ** 3))}${rest}`;
        if (p < 1) frames.push(requestAnimationFrame(tick));
      };
      frames.push(requestAnimationFrame(tick));
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          const el = target as HTMLElement;
          io.unobserve(el);
          if (el.hasAttribute("data-count")) count(el);
          if (el.classList.contains("is-hidden")) {
            el.classList.replace("is-hidden", "is-shown");
            // Hand the element back to its own hover transitions once it has arrived.
            el.addEventListener("transitionend", function done(e) {
              if (e.target !== el) return;
              el.classList.remove("is-shown");
              el.removeEventListener("transitionend", done);
            });
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add("is-hidden");
        io.observe(el);
      }
    });
    document.querySelectorAll("[data-count]").forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      frames.forEach(cancelAnimationFrame);
      document.querySelectorAll(".is-hidden").forEach((el) => el.classList.remove("is-hidden"));
    };
  }, [path]);

  return null;
}
