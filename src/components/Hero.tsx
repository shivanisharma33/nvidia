import { heroCallouts, proofPoints } from "@/content/b300";
import { HeroModel } from "./HeroModel";
import { ReserveForm } from "./ReserveForm";
import { Accent, ButtonLink, Container, Icon } from "./ui";

type Callout = (typeof heroCallouts)[number];

function CalloutBlock({ c, side, delay }: { c: Callout; side: "left" | "right"; delay: number }) {
  const left = side === "left";
  return (
    <div className={`flex w-full items-center gap-3 min-[1600px]:gap-5 ${left ? "flex-row justify-end text-right" : "flex-row-reverse justify-end text-left"}`}>
      <div className="in-rise shrink-0" style={{ ["--d" as string]: `${delay}ms` }}>
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ash min-[1420px]:tracking-[0.18em]">{c.label}</p>
        <p className="mt-2 whitespace-nowrap text-pearl">
          <span className="tabular text-[2.6rem] font-medium leading-none tracking-[-0.04em]">{c.value}</span>
          <span className="ml-1.5 text-sm text-silver">{c.unit}</span>
        </p>
      </div>
      {/* The leader line shortens from its outer end when space is tight */}
      <svg aria-hidden height="10" viewBox="0 0 120 10" preserveAspectRatio="xMaxYMid slice" className={`w-0 max-w-[120px] flex-1 ${left ? "" : "-scale-x-100"}`}>
        <path
          className="in-draw"
          style={{ ["--d" as string]: `${delay + 200}ms` }}
          pathLength={1}
          d="M0 5H112"
          stroke="url(#leader)"
          strokeWidth="1"
        />
        <circle cx="114" cy="5" r="3" fill="#2dff7a" className="in-fade" style={{ ["--d" as string]: `${delay + 900}ms` }} />
        <circle cx="114" cy="5" r="7" fill="none" stroke="#2dff7a" strokeOpacity=".35" className="in-fade" style={{ ["--d" as string]: `${delay + 900}ms` }} />
      </svg>
    </div>
  );
}

export function Hero() {
  const [tl, tr, bl, br] = heroCallouts;
  return (
    <section id="top" aria-labelledby="hero-title" className="grain relative isolate overflow-clip">
      {/* Spotlight */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 lg:right-[440px] bg-[radial-gradient(50%_40%_at_50%_0%,rgb(125_255_174/0.10),transparent_70%),radial-gradient(35%_30%_at_50%_62%,rgb(45_255_122/0.10),transparent_70%)]"
      />
      <svg aria-hidden className="absolute h-0 w-0">
        <defs>
          <linearGradient id="leader" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="112" y2="0">
            <stop offset="0" stopColor="#2dff7a" stopOpacity="0" />
            <stop offset="1" stopColor="#2dff7a" stopOpacity=".8" />
          </linearGradient>
        </defs>
      </svg>

      <div className="mx-auto grid w-full max-w-[1720px] gap-x-8 px-5 sm:px-10 lg:grid-cols-[minmax(0,1fr)_400px] xl:gap-x-10 xl:grid-cols-[minmax(0,1fr)_420px] min-[1600px]:gap-x-14 min-[1600px]:grid-cols-[minmax(0,1fr)_440px]">
      {/* Same height as the form beside it; the floor reflection fades out below */}
      <div className="min-w-0 lg:mt-24 lg:flex lg:h-[717px] lg:flex-col">
      <div className="relative pt-32 text-center sm:pt-36 lg:pt-0">
        <p
          className="in-rise mx-auto inline-flex items-center gap-2.5 rounded-full border border-hair-strong bg-white/[0.03] px-4 py-1.5 text-[0.82rem] text-silver backdrop-blur"
          style={{ ["--d" as string]: "0ms" }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
          </span>
          Available now in U.S.-based data centers
        </p>

        <h1 id="hero-title" className="mt-8 lg:mt-5">
          <span
            className="in-rise block bg-gradient-to-b from-pearl via-pearl to-silver/70 bg-clip-text text-[3.6rem] font-black leading-[0.92] tracking-[-0.05em] text-transparent sm:text-[6rem] lg:text-[5rem] xl:text-[6rem]"
            style={{ ["--d" as string]: "100ms" }}
          >
            NVIDIA B300
          </span>
          <span
            className="in-rise mt-3 block lg:mt-2 text-[2.1rem] font-extrabold leading-tight tracking-[-0.04em] text-green sm:text-[3.2rem] lg:text-[2.4rem] xl:text-[2.7rem]"
            style={{ ["--d" as string]: "220ms" }}
          >
            Bare Metal GPU Capacity
          </span>
        </h1>

        <p
          className="in-rise mx-auto mt-7 max-w-xl text-[1.08rem] leading-relaxed text-silver sm:text-lg lg:mt-4 lg:max-w-[41rem] lg:text-base"
          style={{ ["--d" as string]: "320ms" }}
        >
          High-performance, dedicated GPU infrastructure for your next build. Eight NVIDIA Blackwell Ultra GPUs per HGX
          B300 system, single-tenant, with root access.
        </p>

        <div className="in-rise mt-9 flex lg:mt-6 flex-wrap justify-center gap-3" style={{ ["--d" as string]: "420ms" }}>
          <ButtonLink href="#reserve">Reserve capacity</ButtonLink>
          <ButtonLink href="#specs" variant="ghost">
            Explore the specs
          </ButtonLink>
        </div>
      </div>

      {/* Product stage */}
      <div className="relative mt-10 sm:mt-6 lg:mt-auto">
        <div className="relative grid items-center lg:-mb-[106px] xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="hidden flex-col items-end gap-24 xl:flex">
            <CalloutBlock c={tl} side="left" delay={900} />
            <CalloutBlock c={bl} side="left" delay={1100} />
          </div>

          <div className="relative mx-auto w-[min(420px,78vw)] lg:w-[200px] xl:w-[296px]">
            {/* rings */}
            <svg aria-hidden viewBox="0 0 600 600" className="absolute left-1/2 top-1/2 -z-10 w-[170%] -translate-x-1/2 -translate-y-1/2">
              {[150, 210, 280].map((r, i) => (
                <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="#fff" strokeOpacity={0.06 - i * 0.015} className="in-fade" style={{ ["--d" as string]: `${400 + i * 150}ms` }} />
              ))}
            </svg>
            <div aria-hidden className="absolute left-1/2 top-[55%] -z-10 h-[60%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green/10 blur-[80px]" />
            <div className="in-emerge" style={{ ["--d" as string]: "350ms" }}>
              <div data-parallax>
                <HeroModel />
              </div>
            </div>
            <div aria-hidden className="absolute inset-x-[-40%] bottom-28 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>

          <div className="hidden flex-col items-start gap-24 xl:flex">
            <CalloutBlock c={tr} side="right" delay={1000} />
            <CalloutBlock c={br} side="right" delay={1200} />
          </div>
        </div>

        {/* Mobile / tablet callouts */}
        <dl className="relative mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hair bg-hair lg:mt-0 lg:grid-cols-4 xl:hidden">
          {heroCallouts.map((c) => (
            <div key={c.label} className="flex flex-col-reverse bg-onyx p-5 lg:justify-end lg:p-3">
              <dt className="mt-2 font-mono text-[0.69rem] uppercase tracking-[0.1em] text-ash">{c.label}</dt>
              <dd className="text-pearl">
                <span className="tabular text-[1.9rem] lg:text-[1.5rem] font-medium leading-none tracking-[-0.04em]">{c.value}</span>
                <span className="ml-1 text-xs text-silver lg:ml-0 lg:mt-1 lg:block lg:text-[11px]">{c.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      </div>

      {/* Capacity form: level with the hero content beside it on wide screens */}
      <div className="pt-10 lg:pt-24">
        <div className="in-rise" style={{ ["--d" as string]: "500ms" }}>
          <div id="reserve" className="rounded-[24px] border border-hair-strong bg-onyx/90 p-6 transition-colors duration-500 target:border-green/50">
            <h2 id="reserve-title" className="text-[1.55rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-pearl">
              Reserve your <Accent className="whitespace-nowrap">NVIDIA B300</Accent>
            </h2>
            <ReserveForm />
          </div>
        </div>
      </div>
      </div>

      {/* Proof band (from the banner) */}
      <Container className="relative mt-12 pb-0 xl:mt-24">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-hair bg-hair sm:grid-cols-3" aria-label="Highlights">
          {proofPoints.map((p) => (
            <li key={p.title} className="flex items-center gap-4 bg-obsidian px-6 py-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-green/30 text-green">
                <Icon name={p.icon} />
              </span>
              <span className="text-[0.98rem] text-pearl">
                {p.title} {p.subtitle}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
