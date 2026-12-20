"use client";

import { useEffect, useState } from "react";

/**
 * Thin emerald progress bar fixed to the top of the viewport.
 * Tracks scroll progress through the <article> element it's mounted next to;
 * falls back to document scroll if the article element isn't present.
 */
export function ReadingProgress({
  targetSelector = "article",
}: {
  targetSelector?: string;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const target = document.querySelector(targetSelector) as HTMLElement | null;
      const scrollY = window.scrollY;

      if (!target) {
        const total =
          document.documentElement.scrollHeight - window.innerHeight;
        setProgress(total > 0 ? Math.min(scrollY / total, 1) : 0);
        return;
      }

      const start = target.offsetTop - 80;
      const end = start + target.offsetHeight - window.innerHeight;
      if (scrollY < start) return setProgress(0);
      if (scrollY >= end) return setProgress(1);
      setProgress((scrollY - start) / Math.max(end - start, 1));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetSelector]);

  return (
    <div className="fixed inset-x-0 top-0 z-50 h-1 bg-stone-100/50 backdrop-blur-sm">
      <div
        className="h-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-emerald-700 transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
        aria-hidden
      />
    </div>
  );
}
