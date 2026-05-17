"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    function easeInOutCubic(value: number) {
      return value < 0.5
        ? 4 * value * value * value
        : 1 - Math.pow(-2 * value + 2, 3) / 2;
    }

    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest("a[href^='#']");

      if (!link) {
        return;
      }

      const href = link.getAttribute("href");

      if (!href || href === "#") {
        return;
      }

      const target = document.querySelector(href);

      if (!target) {
        return;
      }

      event.preventDefault();

      const start = window.scrollY;
      const top = target.getBoundingClientRect().top + window.scrollY - 100;
      const distance = top - start;
      const duration = 1600;
      const startTime = performance.now();

      function step(now: number) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        window.scrollTo(0, start + distance * eased);

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    }

    document.addEventListener("click", handleClick);

    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
