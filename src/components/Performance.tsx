import { CONTACT_URL, comparisons, unchanged } from "@/content/b300";
import { ArrowUpRight, Container, Heading, Kicker, Accent } from "./ui";

export function Performance() {
  return (
    <section id="performance" aria-labelledby="performance-title" className="relative overflow-hidden border-t border-hair py-16 sm:py-20">
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-green/[0.05] blur-[120px]" />
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker index="03">Generational gains</Kicker>
            <Heading id="performance-title" className="mt-8 max-w-3xl">
              What changed from <Accent>Blackwell.</Accent>
            </Heading>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-ash">
            HGX B300 against HGX B200, from the same NVIDIA specification table.
          </p>
        </div>

        <div className="mt-12 grid border-t border-hair sm:grid-cols-2 lg:grid-cols-4">
          {comparisons.map((c, i) => {
            const ratio = Number((c.b300 / c.b200).toFixed(1));
            return (
              <div
                key={c.label}
                data-reveal
                className={`border-b border-hair py-10 sm:px-8 lg:border-b-0 ${i % 2 === 1 ? "sm:border-l" : ""} ${
                  i === 2 ? "sm:pl-0 lg:border-l lg:pl-8" : ""
                } ${i === 0 ? "sm:pl-0" : ""}`}
              >
                <p className="text-gilded text-[5rem] font-black leading-none tracking-[-0.05em]">
                  {ratio}
                  <span className="text-[3.5rem]">×</span>
                </p>
                <h3 className="mt-5 text-lg font-medium tracking-[-0.02em] text-pearl">{c.label}</h3>
                <dl className="mt-7 space-y-4">
                  {[
                    { name: "HGX B300", v: c.b300, bar: "bg-gradient-to-r from-green-deep via-green to-green-soft", t: "text-pearl" },
                    { name: "HGX B200", v: c.b200, bar: "bg-white/20", t: "text-ash" },
                  ].map((b) => (
                    <div key={b.name}>
                      <div className="flex items-baseline justify-between">
                        <dt className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-ash">{b.name}</dt>
                        <dd className={`tabular text-sm ${b.t}`}>
                          {b.v.toFixed(c.decimals)}
                          {c.unit === "x" ? "x" : ` ${c.unit}`}
                        </dd>
                      </div>
                      <div className="mt-2 h-[3px] rounded-full bg-white/[0.06]" aria-hidden>
                        <div data-bar className={`h-full origin-left rounded-full ${b.bar}`} style={{ width: `${(b.v / c.b300) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-smoke">
          Ratios calculated from NVIDIA&rsquo;s published HGX B300 and HGX B200 figures. Attention performance is listed by NVIDIA relative to Blackwell.
        </p>

        <figure data-reveal className="mx-auto mt-16 max-w-4xl text-center">
          <blockquote className="text-[1.8rem] font-extrabold leading-[1.2] tracking-[-0.035em] text-pearl sm:text-[2.6rem]">
            &ldquo;Boosts dense FP4 performance by <span className="text-green-soft">1.5x</span> and attention performance
            by <span className="text-green-soft">2x</span> over DGX B200.&rdquo;
          </blockquote>
          <figcaption className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-ash">
            NVIDIA, on DGX B300
          </figcaption>
        </figure>

        <div data-reveal className="mt-16 grid gap-12 rounded-[28px] border border-hair bg-onyx/60 p-8 sm:p-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-green">Full transparency</p>
            <h3 className="mt-4 text-[1.9rem] font-medium leading-tight tracking-[-0.03em] text-pearl">
              Where B300 is <Accent>not</Accent> faster.
            </h3>
            <p className="mt-5 leading-relaxed text-ash">
              The gains are concentrated in FP4 compute, memory, networking and attention. FP8 and BF16 throughput and
              NVLink bandwidth match HGX B200, and FP64 is much lower. Running FP64-heavy simulation? We&rsquo;ll help you
              pick the right fit.
            </p>
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 border-b border-green/40 pb-1 text-pearl transition-colors hover:border-green"
            >
              Talk to an engineer <ArrowUpRight className="text-green" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <table className="w-full self-start text-left">
            <caption className="sr-only">Specifications that are equal or lower on HGX B300 compared with HGX B200</caption>
            <thead>
              <tr className="border-b border-hair-strong font-mono text-[0.64rem] uppercase tracking-[0.16em] text-ash">
                <th scope="col" className="pb-3 font-normal">Specification</th>
                <th scope="col" className="pb-3 text-right font-normal">HGX B300</th>
                <th scope="col" className="pb-3 text-right font-normal">HGX B200</th>
              </tr>
            </thead>
            <tbody>
              {unchanged.map((r) => (
                <tr key={r.label} className="border-b border-hair last:border-0">
                  <th scope="row" className="py-4 pr-2 text-[0.92rem] font-normal text-silver">{r.label}</th>
                  <td className="tabular py-4 text-right text-pearl">{r.b300}</td>
                  <td className="tabular py-4 pl-4 text-right text-ash">{r.b200}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-right text-xs text-smoke">
          Tensor Core figures in sparse; dense is ½ the figure shown.
        </p>
      </Container>
    </section>
  );
}
