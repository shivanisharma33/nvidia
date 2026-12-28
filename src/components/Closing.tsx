import Image from "next/image";
import { sources } from "@/content/b300";
import { ReserveForm } from "./ReserveForm";
import { ArrowUpRight, Container, Accent } from "./ui";
import gpu from "../../public/images/b300-gpu.png";

export function FinalCta() {
  return (
    <section id="reserve" aria-labelledby="cta-title" className="border-t border-hair py-16 sm:py-20">
      <Container>
        <div data-reveal className="grid overflow-hidden rounded-[28px] border border-hair-strong bg-onyx lg:grid-cols-[0.85fr_1fr]">
          <div className="grain relative isolate flex min-h-[320px] items-center justify-center overflow-hidden border-b border-hair p-8 sm:p-12 lg:border-b-0 lg:border-r">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_42%,rgb(200_255_220/0.09),transparent_75%),linear-gradient(180deg,#111911,#080c08)]" />
            <div className="relative w-[min(400px,58vw)] lg:w-full lg:max-w-[400px]">
              <div aria-hidden className="absolute inset-x-[8%] -bottom-[3%] -z-10 h-[9%] rounded-[50%] bg-black/70 blur-xl" />
              <Image src={gpu} alt="NVIDIA B300 bare metal GPU system" sizes="(min-width: 1024px) 400px, 58vw" className="h-auto w-full" />
            </div>
          </div>

          <div className="p-6 sm:p-12">
            <h2 id="cta-title" className="text-[2.1rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-pearl sm:text-[2.8rem]">
              Reserve your <Accent className="whitespace-nowrap">NVIDIA B300</Accent>
            </h2>
            <ReserveForm />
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
