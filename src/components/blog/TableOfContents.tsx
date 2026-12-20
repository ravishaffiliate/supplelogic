"use client";

import { useEffect, useRef, useState } from "react";
import { ListOrdered, ChevronDown } from "lucide-react";

export type TocItem = {
  id: string;
  label: string;
};

/**
 * Auto-tracking table of contents.
 *   - variant="mobile"  → collapsible card (visible only below lg)
 *   - variant="desktop" → sticky sidebar block (visible only at lg+)
 * Highlights the section closest to the top of the viewport via
 * IntersectionObserver. Render two instances if you want both layouts.
 */
export function TableOfContents({
  items,
  variant,
}: {
  items: TocItem[];
  variant: "mobile" | "desktop";
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [openMobile, setOpenMobile] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (!items.length) return;

    const handler: IntersectionObserverCallback = (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActiveId(visible[0].target.id);
    };

    observerRef.current = new IntersectionObserver(handler, {
      rootMargin: "-15% 0px -70% 0px",
      threshold: 0,
    });

    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observerRef.current.observe(el);
    }

    return () => observerRef.current?.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  const handleClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top, behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
    setOpenMobile(false);
  };

  if (variant === "mobile") {
    return (
      <div className="lg:hidden mb-10 rounded-xl border border-stone-200 bg-white shadow-sm">
        <button
          type="button"
          onClick={() => setOpenMobile((v) => !v)}
          className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
          aria-expanded={openMobile}
        >
          <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-stone-900">
            <ListOrdered className="size-4 text-emerald-700" />
            Table of contents
          </span>
          <ChevronDown
            className={`size-4 text-stone-500 transition-transform ${
              openMobile ? "rotate-180" : ""
            }`}
          />
        </button>
        {openMobile && (
          <ol className="border-t border-stone-200 px-5 py-4 space-y-2 text-sm">
            {items.map((it, i) => (
              <li key={it.id}>
                <a
                  href={`#${it.id}`}
                  onClick={(e) => handleClick(e, it.id)}
                  className={`block transition ${
                    activeId === it.id
                      ? "text-emerald-700 font-medium"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  <span className="mr-2 text-stone-400 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {it.label}
                </a>
              </li>
            ))}
          </ol>
        )}
      </div>
    );
  }

  return (
    <nav
      aria-label="Table of contents"
      className="hidden lg:block sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto"
    >
      <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
        <ListOrdered className="size-3.5" />
        On this page
      </p>
      <ol className="space-y-1.5 border-l border-stone-200">
        {items.map((it, i) => {
          const active = activeId === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                onClick={(e) => handleClick(e, it.id)}
                className={`group relative -ml-px block border-l-2 pl-4 py-1 text-sm transition ${
                  active
                    ? "border-emerald-600 text-emerald-700 font-medium"
                    : "border-transparent text-stone-500 hover:text-stone-900 hover:border-stone-400"
                }`}
              >
                <span className="mr-2 text-[11px] font-mono tabular-nums text-stone-400 group-hover:text-stone-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {it.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
