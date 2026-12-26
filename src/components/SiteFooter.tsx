import type { ReactNode } from "react";
import { footerColumns, footerLegal, socials } from "@/content/b300";
import { Badge, Wordmark } from "./ui";

const socialIcons: Record<(typeof socials)[number]["label"], ReactNode> = {
  X: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.73-8.835L2.25 2.25h6.938l4.26 5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  LinkedIn: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  Instagram: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  Facebook: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.324v-21.35c0-.732-.593-1.325-1.325-1.325z" />
    </svg>
  ),
};

export function SiteFooter() {
  return (
    <footer className="border-t border-hair bg-[#060a06]">
      <div className="mx-auto w-full max-w-[1280px] px-5 pb-10 pt-16 sm:px-10 xl:px-0">
        <div className="grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-16">
          <div>
            <a href="https://www.neocloudz.com" aria-label="NeoCloudz home" className="inline-block">
              <Wordmark alt="" className="h-8 w-auto" />
            </a>
            <p className="mt-6 max-w-[260px] text-sm leading-[1.7] text-ash">
              The future of AI compute starts here. Powered by DigiPower &bull; U.S. Tier III Data Centers &bull;
              TIA-942 Rated 3 &bull; SOC 2 Type I Compliant
            </p>
            <ul className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`NeoCloudz on ${s.label} (opens in a new tab)`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-hair bg-[#141a14] text-ash transition-colors hover:border-green/40 hover:text-green"
                  >
                    {socialIcons[s.label]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
            {footerColumns.map((c) => (
              <div key={c.title}>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.1em] text-ash">{c.title}</h2>
                <ul className="mt-5 space-y-3.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="inline-flex items-center gap-2 text-sm text-silver transition-colors hover:text-green"
                      >
                        {l.label}
                        {l.badge && <Badge>{l.badge}</Badge>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-hair pt-8 text-[13px] text-ash md:flex-row md:items-center md:justify-between">
          <p>&copy; 2026 NeoCloudz Inc. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLegal.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="transition-colors hover:text-pearl">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 max-w-3xl text-[11px] leading-relaxed text-smoke">
          NVIDIA, Blackwell, NVLink, HGX and DGX are trademarks and/or registered trademarks of NVIDIA Corporation in the
          U.S. and other countries. All other trademarks are the property of their respective owners.
        </p>
      </div>
    </footer>
  );
}
