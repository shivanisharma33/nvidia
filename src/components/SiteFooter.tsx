import type { ReactNode } from "react";
import { footerColumns, footerLegal, socials } from "@/content/b300";
import { Container, Wordmark } from "./ui";

const socialIcons: Record<(typeof socials)[number]["label"], ReactNode> = {
  X: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.73-8.835L2.25 2.25h6.938l4.26 5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  LinkedIn: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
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
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14A28 28 0 0 0 14.643 2C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
    </svg>
  ),
};

/** Oversized company name that fades into the bottom of the page. */
function GiantName() {
  return (
    <svg aria-hidden viewBox="0 0 1290 194" className="mx-auto mt-4 block w-full max-w-[1290px] select-none">
      <defs>
        <linearGradient id="footer-name" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="194">
          <stop offset="0" stopColor="#2dff7a" stopOpacity=".2" />
          <stop offset="1" stopColor="#2dff7a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="187"
        textLength="1290"
        lengthAdjust="spacing"
        fill="url(#footer-name)"
        className="font-sans text-[251px] font-black"
      >
        NeoCloudz
      </text>
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-hair bg-[#060a06]">
      <Container className="pt-14">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-8 xl:grid-cols-[360px_1fr]">
          <div>
            <a href="https://www.neocloudz.com" aria-label="NeoCloudz home" className="inline-block">
              <Wordmark alt="" className="h-8 w-auto" />
            </a>
            <p className="mt-4 text-[0.95rem] text-pearl">The future of AI compute starts here.</p>
            <p className="mt-2.5 max-w-[300px] font-mono text-[11px] leading-[1.8] text-ash">
              Powered by DigiPowerX &middot; U.S. Tier III data centers &middot; TIA-942 Rated 3 &middot; SOC 2 Type I
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {footerColumns.map((c) => (
              <div key={c.title}>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-pearl">{c.title}</h2>
                {c.body && <p className="mt-4 max-w-[165px] text-sm leading-[1.6] text-ash">{c.body}</p>}
                <ul className={c.body ? "mt-2.5" : "mt-2.5 md:mt-4 md:space-y-2.5"}>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className={`inline-block py-1.5 text-sm leading-[1.4] transition-colors md:py-0 md:leading-[1.6] ${
                          c.body ? "font-bold text-green hover:text-green-soft" : "text-ash hover:text-pearl"
                        }`}
                      >
                        {l.label}
                        {c.body && <span aria-hidden> &rarr;</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-hair pt-6 text-[13px] text-ash lg:flex-row lg:items-center lg:justify-between">
          <p>&copy; 2026 NeoCloudz Inc. &middot; U.S.-owned, U.S.-based infrastructure</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLegal.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="inline-block py-1.5 transition-colors hover:text-pearl md:py-0">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`NeoCloudz on ${s.label} (opens in a new tab)`}
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-hair-strong text-ash transition-colors hover:border-green/40 hover:text-green"
                >
                  {socialIcons[s.label]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <GiantName />
      <p className="mx-auto max-w-3xl px-5 pb-6 pt-2 text-center text-[11px] leading-relaxed text-smoke">
        NVIDIA, Blackwell, NVLink, HGX and DGX are trademarks and/or registered trademarks of NVIDIA Corporation in the
        U.S. and other countries. All other trademarks are the property of their respective owners.
      </p>
    </footer>
  );
}
