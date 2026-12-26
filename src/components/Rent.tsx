import { steps, terms } from "@/content/b300";
import { Check, Container, Heading, Kicker, Accent } from "./ui";

export function Rent() {
  return (
    <section id="rent" aria-labelledby="rent-title" className="border-t border-hair bg-onyx py-28 sm:py-36">
      <Container>
        <Kicker index="06">Monthly &amp; long-term rentals</Kicker>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <Heading id="rent-title" className="max-w-3xl">
            Capacity <Accent>on your terms.</Accent>
          </Heading>
          <p className="max-w-sm text-lg leading-relaxed text-ash">
            Rent by the month or reserve for the long run. Pricing is quoted for your configuration and term.
          </p>
        </div>

        <div className="mt-16 grid overflow-hidden rounded-[28px] border border-hair md:grid-cols-2">
          {terms.map((t, i) => (
            <article
              key={t.name}
              data-reveal
              className={`relative p-8 sm:p-12 ${i === 1 ? "border-t border-hair bg-[linear-gradient(150deg,#0f1a12,#0c120c_70%)] md:border-l md:border-t-0" : "bg-obsidian"}`}
            >
              {i === 1 && <span className="absolute right-8 top-8 rounded-full border border-green/40 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-green">Reserved</span>}
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ash">Term</p>
              <h3 className="mt-4 text-[3rem] font-black leading-none tracking-[-0.045em] text-pearl">{t.name}</h3>
              <p className="mt-4 text-lg text-silver">{t.lead}</p>
              <ul className="mt-10 space-y-4 border-t border-hair pt-8">
                {t.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-pearl/90">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-green" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-28">
          <h3 className="text-[1.6rem] font-medium tracking-[-0.03em] text-pearl">
            How it <Accent>works</Accent>
          </h3>
          <ol className="mt-10 grid gap-y-10 border-t border-hair sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal className={`relative pt-10 sm:pr-8 ${i > 0 ? "lg:border-l lg:border-hair lg:pl-8" : ""}`}>
                <span aria-hidden className="absolute left-0 top-0 h-px w-12 bg-green" />
                <span className="text-gilded text-[3.8rem] font-black leading-none tracking-[-0.05em]">{i + 1}</span>
                <h4 className="mt-5 text-lg font-medium tracking-[-0.02em] text-pearl">{s.title}</h4>
                <p className="mt-2 leading-relaxed text-ash">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
