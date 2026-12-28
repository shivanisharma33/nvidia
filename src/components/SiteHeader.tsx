"use client";

import { useEffect, useState } from "react";
import { SIGN_IN_URL, SIGN_UP_URL, sectionNav } from "@/content/b300";
import { Wordmark } from "./ui";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = sectionNav
      .map((n) => document.querySelector<HTMLElement>(n.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    const onScroll = () => window.scrollY < 300 && setActive(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-hair bg-obsidian/95">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-md focus:bg-pearl focus:px-4 focus:py-2 focus:text-obsidian"
      >
        Skip to content
      </a>

      <div className="relative flex h-16 items-center justify-between gap-4 px-5 sm:px-10">
        <a href="#top" aria-label="NeoCloudz, back to top" className="shrink-0">
          <Wordmark alt="" eager className="h-7 w-auto min-[360px]:h-8" />
        </a>

        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex items-center gap-8">
            {sectionNav.map((item) => {
              const current = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={current ? "location" : undefined}
                    className={`relative block py-5 text-sm font-medium transition-colors hover:text-pearl ${
                      current ? "text-green" : "text-silver"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 -bottom-px h-px bg-green transition-opacity duration-300 ${
                        current ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={SIGN_IN_URL}
            className="hidden whitespace-nowrap rounded-md px-3 py-[9px] text-sm font-semibold text-silver transition-colors hover:text-pearl sm:block"
          >
            Sign In
          </a>
          <a
            href={SIGN_UP_URL}
            className="whitespace-nowrap rounded-md border border-green/45 bg-green/[0.06] px-3 py-[9px] text-sm font-bold min-[360px]:px-[18px] text-green transition-colors hover:bg-green/[0.14]"
          >
            Sign Up
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-hair bg-white/[0.04] text-pearl lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden>
              <path
                d={open ? "M4 4l10 10M14 4 4 14" : "M2.5 5h13M2.5 9h13M2.5 13h13"}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hair bg-obsidian px-5 pb-6 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="divide-y divide-hair">
            {sectionNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.href ? "location" : undefined}
                  className={`block py-4 text-[15px] font-medium ${active === item.href ? "text-green" : "text-pearl"}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={SIGN_IN_URL}
          className="mt-4 flex h-11 items-center justify-center rounded-md border border-hair-strong bg-white/[0.04] text-sm font-semibold text-pearl sm:hidden"
        >
          Sign In
        </a>
        <a
          href="#reserve"
          onClick={() => setOpen(false)}
          className="mt-4 flex h-11 items-center justify-center rounded-md border border-green/45 bg-green/[0.06] text-sm font-bold text-green"
        >
          Reserve capacity
        </a>
      </div>
    </header>
  );
}
