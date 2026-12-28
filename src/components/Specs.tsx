"use client";

import { useState } from "react";
import { oemNote, specFootnotes, specGroups, type SpecRow } from "@/content/b300";
import { Container, Heading, Kicker, Accent } from "./ui";

type Mode = "sparse" | "dense";

const rows = specGroups.flatMap((g) => g.rows);

/** Look a figure up in the datasheet so nothing is typed twice. */
function spec(label: string): SpecRow {
  const row = rows.find((r) => r.label === label);
  if (!row) throw new Error(`Unknown spec: ${label}`);
  return row;
}

const figure = (row: SpecRow, mode: Mode) => (mode === "dense" && row.dense ? row.dense : row.value);

/** Tensor Core rows that share a unit (PFLOPS), so their bars are comparable. */
const compute = ["FP4", "FP8/FP6", "FP16/BF16", "TF32"].map((name) => ({ name, row: spec(`${name} Tensor Core`) }));
const peak = parseFloat(compute[0].row.value);

const highlights = [
  { row: spec("Total memory"), label: "Total memory" },
  { row: spec("Networking bandwidth"), label: "Networking bandwidth" },
  { row: spec("Attention performance"), label: "Attention vs. Blackwell" },
];

function Figure({ value, className = "" }: { value: string; className?: string }) {
  const [n, unit] = value.split(" ");
  return (
    <span className={`tabular whitespace-nowrap font-extrabold leading-none tracking-[-0.045em] text-pearl ${className}`}>
      {n}
      {unit && <span className="ml-[0.3em] text-[max(0.36em,11px)] font-medium tracking-normal text-ash">{unit}</span>}
    </span>
  );
}

function ModeSwitch({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <fieldset className="flex rounded-full border border-hair-strong bg-obsidian p-1">
      <legend className="sr-only">Tensor Core figures</legend>
      {(["sparse", "dense"] as const).map((m) => (
        <label
          key={m}
          className="relative cursor-pointer rounded-full px-4 py-2 text-sm capitalize text-silver transition-colors duration-300 hover:text-pearl has-checked:bg-green has-checked:text-ink has-focus-visible:outline-[1.5px] has-focus-visible:outline-offset-2 has-focus-visible:outline-green"
        >
          <input
            type="radio"
            name="tensor-mode"
            value={m}
            checked={mode === m}
            onChange={() => onChange(m)}
            className="absolute inset-0 cursor-pointer appearance-none rounded-full outline-none"
          />
          {m}
        </label>
      ))}
    </fieldset>
  );
}

/** Eight GPUs joined by the NVLink Switch. */
function NvlinkDiagram() {
  const columns = [66, 182, 298, 414];
  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label="Eight GPUs, all connected through the NVLink 5 Switch"
      className="mx-auto h-auto w-full max-w-[480px]"
    >
      {columns.flatMap((x, c) =>
        [0, 1].map((side) => {
          const chipY = side ? 224 : 4;
          const [from, to] = side ? [224, 174] : [76, 126];
          return (
            <g key={`${x}-${side}`}>
              {[-14, 0, 14].map((dx) => (
                <path key={dx} d={`M${x + dx} ${from}V${to}`} stroke="#2dff7a" strokeOpacity=".28" />
              ))}
              <path
                d={`M${x} ${from}V${to}`}
                pathLength={1}
                stroke="#7dffae"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="link-pulse"
                style={{ animationDelay: `${(c * 2 + side * 3) * -340}ms` }}
              />
              <rect x={x - 36} y={chipY} width="72" height="72" rx="10" fill="#0f160f" stroke="#fff" strokeOpacity=".16" />
              <rect x={x - 21} y={chipY + 15} width="42" height="42" rx="4" fill="#2dff7a" fillOpacity=".1" stroke="#2dff7a" strokeOpacity=".5" />
            </g>
          );
        }),
      )}
      <rect x="30" y="126" width="420" height="48" rx="12" fill="#0a0f0a" stroke="#2dff7a" strokeOpacity=".55" />
      <text x="240" y="156" textAnchor="middle" fill="#f0f5f0" fontSize="17" fontWeight="500">
        {spec("NVIDIA NVLink Switch").value}
      </text>
    </svg>
  );
}

export function Specs() {
  const [mode, setMode] = useState<Mode>("sparse");

  return (
    <section id="specs" aria-labelledby="specs-title" className="relative border-t border-hair bg-onyx py-16 sm:py-20">
      <Container>
        <Kicker index="02">Specifications</Kicker>
        <Heading id="specs-title" className="mt-8">
          Eight GPUs. <Accent className="whitespace-nowrap">One system.</Accent>
        </Heading>

        <div data-reveal className="mt-10 overflow-hidden rounded-[28px] border border-hair-strong bg-obsidian sm:mt-12">
          <div className="grid lg:grid-cols-[1.15fr_1fr]">
            {/* Compute */}
            <div className="flex flex-col p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-lg font-medium tracking-[-0.02em] text-pearl">
                  Tensor Core compute <span className="ml-1 text-sm font-normal tracking-normal text-ash">PFLOPS</span>
                </h3>
                <ModeSwitch mode={mode} onChange={setMode} />
              </div>

              <dl className="mt-10 grid flex-1 grid-cols-4 gap-2 sm:gap-4">
                {compute.map(({ name, row }, i) => {
                  const n = parseFloat(figure(row, mode));
                  return (
                    <div key={name} className="flex flex-col-reverse">
                      <dt className="border-t border-hair-strong pt-4 text-[0.69rem] tracking-[-0.02em] text-silver sm:text-sm sm:tracking-normal">{name}</dt>
                      <dd className="flex h-[280px] flex-col justify-end sm:h-[340px]">
                        <span
                          className={`tabular font-extrabold leading-none tracking-[-0.045em] text-pearl ${
                            i === 0 ? "text-[2.6rem] sm:text-[4.5rem]" : "text-[1.7rem] sm:text-[2.4rem]"
                          }`}
                        >
                          {n}
                        </span>
                        <span
                          aria-hidden
                          className={`mt-4 block rounded-t-[4px] transition-[height] duration-700 ease-out-expo motion-reduce:transition-none ${
                            i === 0 ? "bg-gradient-to-t from-green/25 to-green" : "bg-gradient-to-t from-white/[0.04] to-white/25"
                          }`}
                          style={{ height: `${(n / peak) * 72}%` }}
                        />
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            {/* Interconnect */}
            <div className="flex flex-col justify-between gap-10 border-t border-hair-strong p-6 sm:p-10 lg:border-l lg:border-t-0">
              <h3 className="text-lg font-medium tracking-[-0.02em] text-pearl lg:leading-[46px]">Fifth-generation NVLink</h3>
              <NvlinkDiagram />
              <dl className="flex items-end justify-between gap-4 sm:gap-6">
                <div className="flex flex-col-reverse gap-3">
                  <dt className="text-sm text-ash">Total bandwidth</dt>
                  <dd><Figure value={spec("Total NVLink bandwidth").value} className="text-[2.6rem] sm:text-[3.4rem]" /></dd>
                </div>
                <div className="flex flex-col-reverse gap-3">
                  <dt className="whitespace-nowrap text-sm text-ash">GPU-to-GPU</dt>
                  <dd><Figure value={spec("NVLink GPU-to-GPU bandwidth").value} className="text-[1.7rem] sm:text-[2.2rem]" /></dd>
                </div>
              </dl>
            </div>
          </div>

          <dl className="grid border-t border-hair-strong sm:grid-cols-3">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="flex items-center justify-between gap-4 border-b border-hair-strong px-6 py-6 last:border-b-0 sm:flex-col-reverse sm:items-start sm:justify-end sm:border-b-0 sm:border-r sm:px-10 sm:py-8 sm:last:border-r-0"
              >
                <dt className="text-sm text-ash">{h.label}</dt>
                <dd><Figure value={h.row.value} className="text-[2.2rem] sm:text-[2.8rem]" /></dd>
              </div>
            ))}
          </dl>

          {/* Every published row, one click away */}
          <details className="group border-t border-hair-strong">
            <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-6 font-medium text-pearl transition-colors hover:bg-white/[0.03] focus-visible:-outline-offset-4 sm:px-10 [&::-webkit-details-marker]:hidden">
              Full datasheet
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden className="text-green">
                <path d="M3 10h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path
                  d="M10 3v14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="origin-center transition-transform duration-300 group-open:scale-y-0 motion-reduce:transition-none"
                />
              </svg>
            </summary>
            <div className="px-6 pb-10 pt-4 sm:px-10">
              <div className="grid gap-x-12 gap-y-10 lg:grid-cols-3">
                {specGroups.map((group) => (
                  <div key={group.title}>
                    <h4 className="border-b border-hair-strong pb-3 text-sm font-medium text-green">{group.title}</h4>
                    <dl>
                      {group.rows.map((row) => (
                        <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-hair py-3 text-sm last:border-b-0">
                          <dt className="text-ash">{row.label}</dt>
                          <dd className="tabular text-right text-pearl">{figure(row, mode)}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ash">
                {mode === "sparse"
                  ? `Tensor Core: sparse figures. FP4 dense is ${spec("FP4 Tensor Core").dense}; the others are ½ the sparse figure.`
                  : "Tensor Core: dense figures. FP4 dense is listed by NVIDIA; the others are ½ the sparse figure."}{" "}
                Attention performance: {specFootnotes["vs-blackwell"]} {oemNote}
              </p>
            </div>
          </details>
        </div>
      </Container>
    </section>
  );
}
