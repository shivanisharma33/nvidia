import Image from "next/image";
import type { ReactNode } from "react";
import { facilityFeatures, facilityStats, partners } from "@/content/b300";
import dataCenter from "../../public/images/data-center.jpg";
import { Accent, Container, Heading, Kicker } from "./ui";

const featureIcons: Record<(typeof facilityFeatures)[number]["icon"], ReactNode> = {
  network: (
    <>
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <circle cx="19" cy="19" r="2" />
      <path d="M12 7v5m0 0-5.5 5.5M12 12l5.5 5.5" />
    </>
  ),
  storage: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.5" />
      <path d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
    </>
  ),
  power: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />,
  flag: <path d="M5 21V4m0 0h11l-2 4 2 4H5" />,
};

export function Infrastructure() {
  return (
    <section id="infrastructure" aria-labelledby="infrastructure-title" className="relative border-t border-hair py-28 sm:py-36">
      <Container>
        <Kicker index="05">Infrastructure</Kicker>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <Heading id="infrastructure-title" className="max-w-3xl">
            U.S. data halls, <Accent>engineered for uptime.</Accent>
          </Heading>
          <p className="max-w-sm text-lg leading-relaxed text-ash">
            Your B300 nodes run in Tier III U.S. facilities with InfiniBand networking, WEKA storage and power from
            DigiPowerX.
          </p>
        </div>

        <div className="mt-16 grid overflow-hidden rounded-[32px] border border-hair bg-onyx lg:grid-cols-[1.25fr_1fr]">
          {/* Photo */}
          <figure data-reveal className="relative min-h-[380px] overflow-hidden border-b border-hair lg:min-h-[560px] lg:border-b-0 lg:border-r">
            <Image
              src={dataCenter}
              alt="Long data center aisle lined with server racks glowing with green status lights"
              fill
              sizes="(min-width: 1024px) 700px, 100vw"
              placeholder="blur"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_15_10/0.55)_0%,transparent_28%,transparent_55%,rgb(10_15_10/0.92)_100%)]"
            />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-7 pt-6 font-mono text-[0.66rem] uppercase tracking-[0.18em]">
              <span className="text-silver">Data hall</span>
              <span className="flex items-center gap-2 text-green">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 rounded-full bg-green motion-safe:animate-ping" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-green" />
                </span>
                Available now
              </span>
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 px-7 pb-7">
              <p className="max-w-sm text-lg font-semibold leading-snug text-pearl">
                U.S.-owned infrastructure, <span className="font-normal text-silver">operated in the United States.</span>
              </p>
            </figcaption>
          </figure>

          {/* Facility stats */}
          <div className="flex flex-col">
            <dl className="grid flex-1 lg:auto-rows-fr divide-y divide-hair">
              {facilityStats.map((s, i) => (
                <div key={s.label} data-reveal className="flex items-center justify-between gap-6 px-7 py-7 sm:px-9">
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ash">
                    <span className="mr-3 text-smoke">0{i + 1}</span>
                    {s.label}
                  </dt>
                  <dd
                    className={`tabular whitespace-nowrap text-[2rem] font-black leading-none tracking-[-0.045em] sm:text-[2.8rem] ${
                      i === facilityStats.length - 1 ? "text-gilded" : "text-pearl"
                    }`}
                  >
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-hair px-7 py-5 text-xs text-smoke sm:px-9">
              Facility, compliance and uptime details as published by NeoCloudz.
            </p>
          </div>
        </div>

        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {facilityFeatures.map((f) => (
            <li
              key={f.title}
              data-reveal
              className="rounded-[24px] border border-hair bg-onyx p-7 transition-colors duration-500 hover:border-green/30"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-green/25 bg-green/[0.06] text-green">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {featureIcons[f.icon]}
                </svg>
              </span>
              <h3 className="mt-6 text-lg font-bold tracking-[-0.02em] text-pearl">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-ash">{f.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col items-start gap-8 border-t border-hair pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ash">
            Infrastructure partners
          </p>
          <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
            {partners.map((p) => (
              <li key={p.name}>
                <Image
                  src={p.src}
                  alt={p.name}
                  width={p.width}
                  height={p.height}
                  sizes="140px"
                  className={`w-auto opacity-60 brightness-0 invert transition-opacity duration-300 hover:opacity-100 ${
                    p.name === "Supermicro" ? "h-10" : "h-6"
                  }`}
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
