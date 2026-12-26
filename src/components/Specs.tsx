"use client";

import { useState } from "react";
import { oemNote, specFootnotes, specGroups } from "@/content/b300";
import { Container, Heading, Kicker, Accent } from "./ui";

type Mode = "sparse" | "dense";

export function Specs() {
  const [mode, setMode] = useState<Mode>("sparse");

  return (
    <section id="specs" aria-labelledby="specs-title" className="relative border-t border-hair bg-onyx py-28 sm:py-36">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Kicker index="02">Specifications</Kicker>
            <Heading id="specs-title" className="mt-8">
              The datasheet, <Accent className="whitespace-nowrap">in full.</Accent>
            </Heading>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ash">
              NVIDIA&rsquo;s published figures for the eight-GPU HGX B300 platform, exactly as listed.
            </p>

            <div className="mt-10">
              <p id="mode-label" className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ash">
                Tensor Core figures
              </p>
              <div
                role="radiogroup"
                aria-labelledby="mode-label"
                className="mt-3 inline-flex rounded-full border border-hair-strong bg-obsidian p-1"
              >
                {(["sparse", "dense"] as Mode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    role="radio"
                    aria-checked={mode === m}
                    onClick={() => setMode(m)}
                    className={`rounded-full px-5 py-2 text-sm capitalize transition-all duration-300 ${
                      mode === m ? "bg-green text-ink" : "text-silver hover:text-pearl"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-smoke" aria-live="polite">
                {mode === "sparse"
                  ? "Showing figures as NVIDIA lists them: Tensor Core values in sparse."
                  : "Dense FP4 is listed by NVIDIA. Other dense values are ½ the sparse figure, per NVIDIA's footnote."}
              </p>
            </div>

            <ul className="mt-10 space-y-2 border-t border-hair pt-6 text-sm text-smoke">
              <li>{specFootnotes.sparse}</li>
              <li>Attention performance: {specFootnotes["vs-blackwell"]}</li>
              <li>{oemNote}</li>
            </ul>
          </div>

          <div>
            {specGroups.map((group) => (
              <div key={group.title} data-reveal className="mb-12 last:mb-0">
                <h3 className="flex items-center justify-between border-b border-hair-strong pb-4">
                  <span className="text-lg font-medium tracking-[-0.02em] text-pearl">{group.title}</span>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-green">HGX B300</span>
                </h3>
                <dl data-reveal-rows>
                  {group.rows.map((row) => {
                    const showDense = mode === "dense" && row.dense;
                    const value = showDense ? row.dense : row.value;
                    const tag = row.dense ? (showDense ? "dense" : "sparse") : row.footnote === "vs-blackwell" ? "vs. Blackwell" : null;
                    return (
                      <div
                        key={row.label}
                        className="group grid grid-cols-[1fr_auto] items-baseline gap-6 border-b border-hair py-5 transition-colors hover:border-green/30"
                      >
                        <dt className="text-[0.98rem] text-silver">{row.label}</dt>
                        <dd className="text-right">
                          <span className="tabular text-xl font-medium tracking-[-0.02em] text-pearl sm:text-2xl">{value}</span>
                          {tag && (
                            <span className="ml-3 rounded-full border border-hair-strong px-2 py-0.5 align-middle font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ash">
                              {tag}
                            </span>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
