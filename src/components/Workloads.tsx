"use client";

import { useState } from "react";
import { workloads } from "@/content/b300";
import { Check, Container, Heading, Kicker, Accent } from "./ui";

export function Workloads() {
  const [active, setActive] = useState(0);

  return (
    <section id="workloads" aria-labelledby="workloads-title" className="border-t border-hair bg-onyx py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker index="03">Workloads</Kicker>
            <Heading id="workloads-title" className="mt-8 max-w-3xl">
              From first run <Accent>to production.</Accent>
            </Heading>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-ash">How dedicated B300 capacity maps to the work your team does.</p>
        </div>

        <div className="mt-12 flex flex-col gap-3 lg:h-[600px] lg:flex-row">
          {workloads.map((w, i) => {
            const open = i === active;
            return (
              <article
                key={w.id}
                onMouseEnter={() => setActive(i)}
                className={`group relative overflow-hidden rounded-[24px] border transition-[flex-grow,border-color,background-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] lg:min-w-0 ${
                  open
                    ? "border-green/35 bg-[linear-gradient(160deg,#0f1a12,#0c120c_60%)] lg:flex-[3.4]"
                    : "border-hair bg-obsidian hover:border-hair-strong lg:flex-[1]"
                }`}
              >
                {open && <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green/10 blur-3xl" />}
                <h3>
                  <button
                    type="button"
                    id={`wl-btn-${w.id}`}
                    aria-expanded={open}
                    aria-controls={`wl-panel-${w.id}`}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="relative flex w-full items-center justify-between gap-4 p-6 text-left lg:absolute lg:inset-0 lg:flex-col lg:items-start lg:justify-between lg:p-7"
                  >
                    <span className={`tabular font-mono text-xs text-green transition-opacity duration-500 ${open ? "lg:opacity-0" : ""}`}>0{i + 1}</span>
                    <span
                      className={`flex-1 text-xl font-medium tracking-[-0.02em] text-pearl transition-opacity duration-500 lg:flex-none lg:[writing-mode:vertical-rl] lg:rotate-180 lg:whitespace-nowrap ${
                        open ? "lg:opacity-0" : "lg:opacity-100"
                      }`}
                    >
                      {w.tab}
                    </span>
                    <span
                      aria-hidden
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hair-strong text-pearl transition-transform duration-500 lg:hidden ${open ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                <div
                  id={`wl-panel-${w.id}`}
                  role="region"
                  aria-labelledby={`wl-btn-${w.id}`}
                  hidden={!open}
                  className="relative px-6 pb-7 lg:pointer-events-none lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-end lg:p-10"
                >
                  <div className="grid gap-8 motion-safe:animate-[rise_0.9s_var(--ease-out-expo)_both] xl:grid-cols-[1.25fr_1fr] xl:items-end">
                    <div className="lg:pointer-events-auto">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-green">{w.tab}</p>
                      <p className="mt-3 text-[1.9rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-pearl sm:text-[2.1rem]">{w.title}</p>
                      <p className="mt-4 max-w-lg leading-relaxed text-silver">{w.body}</p>
                      <ul className="mt-6 space-y-2.5">
                        {w.points.map((p) => (
                          <li key={p} className="flex items-start gap-3 text-[0.95rem] text-silver">
                            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-green" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <dl className="grid gap-px min-[375px]:grid-cols-2 lg:pointer-events-auto overflow-hidden rounded-2xl border border-hair bg-hair xl:grid-cols-1">
                      {w.figures.map((f) => (
                        <div key={f.label} className="flex flex-col-reverse bg-obsidian/80 p-4 min-[520px]:p-5">
                          <dt className="mt-2 font-mono text-[0.69rem] uppercase tracking-[0.14em] text-ash">{f.label}</dt>
                          <dd className="tabular whitespace-nowrap text-[1.3rem] font-medium min-[520px]:text-[1.7rem] leading-none tracking-[-0.03em] text-pearl">
                            {f.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
