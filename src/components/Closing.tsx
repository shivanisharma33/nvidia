import Image from "next/image";
import { CONTACT_URL, sources } from "@/content/b300";
import { ArrowUpRight, ButtonLink, Container, Accent } from "./ui";
import gpu from "../../public/images/b300-gpu.png";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="grain relative isolate overflow-hidden border-t border-hair py-16 sm:py-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(45%_60%_at_78%_50%,rgb(45_255_122/0.12),transparent_70%),radial-gradient(30%_40%_at_78%_60%,rgb(45_255_122/0.08),transparent_70%)]" />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div data-reveal>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-green">Available now</p>
            <h2 id="cta-title" className="mt-6 text-[2.8rem] font-medium leading-[0.98] tracking-[-0.045em] text-pearl sm:text-[4.6rem]">
              Reserve your <br />
              <Accent className="text-[1.05em]">NVIDIA B300</Accent> capacity.
            </h2>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-silver">
              Tell us your GPU count, timeline and term. Our team will come back with availability and a quote.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={CONTACT_URL}>Let&rsquo;s connect</ButtonLink>
              <ButtonLink href="#specs" variant="ghost">
                Review the specs
              </ButtonLink>
            </div>
          </div>

          <div data-reveal className="relative mx-auto w-[min(360px,70vw)]">
            <div aria-hidden className="absolute inset-[10%] -z-10 rounded-full bg-green/15 blur-[70px]" />
            <div data-parallax>
              <Image src={gpu} alt="" sizes="360px" className="h-auto w-full drop-shadow-[0_40px_60px_rgb(0_0_0/0.75)]" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Sources() {
  return (
    <section aria-labelledby="sources-title" className="border-t border-hair bg-onyx py-12">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 id="sources-title" className="text-xl font-medium tracking-[-0.02em] text-pearl">
              Sources
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-smoke">
              Every figure on this page links to its source. NVIDIA figures are NVIDIA&rsquo;s published platform
              specifications; node configurations may vary by deployment.
            </p>
          </div>
          <ol className="divide-y divide-hair border-y border-hair">
            {Object.values(sources).map((s) => (
              <li key={s.n} id={`source-${s.n}`} className="grid scroll-mt-28 grid-cols-[2.5rem_1fr] gap-2 py-5 text-sm transition-colors target:bg-green/[0.06]">
                <span className="tabular font-mono text-green">{String(s.n).padStart(2, "0")}</span>
                <span>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-pearl transition-colors hover:text-green-soft"
                  >
                    {s.title}
                    <ArrowUpRight className="text-green" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <span className="mt-1 block text-ash">{s.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
