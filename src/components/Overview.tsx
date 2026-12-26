import { Container, Kicker } from "./ui";

const attributes = [
  { k: "Tenancy", v: "Single tenant. The whole node is yours, with no other customers on the host." },
  { k: "Access", v: "Full root access to the hardware. Bring your own OS image, drivers and stack." },
  { k: "Consistency", v: "No neighbouring workloads on your GPUs, so results stay repeatable." },
  { k: "Commitment", v: "Monthly or long-term terms. Capacity you hold, not capacity you queue for." },
];

export function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="relative py-28 sm:py-40">
      <Container>
        <Kicker index="01">Why bare metal</Kicker>
        <h2 id="overview-title" className="sr-only">
          Why dedicated B300 bare metal
        </h2>
        <p
          data-reveal
          className="mt-10 max-w-[62rem] text-[1.75rem] font-normal leading-[1.22] tracking-[-0.025em] text-smoke sm:text-[2.75rem]"
        >
          Your workloads run on <span className="text-pearl">dedicated NVIDIA B300 hardware</span>, with{" "}
          <span className="text-pearl">no shared tenancy and full root access</span>, inside <span className="text-pearl">U.S. Tier III data centers</span>, on{" "}
          <em className="not-italic text-green">terms that fit your roadmap.</em>
        </p>

        <dl className="mt-20 grid gap-px overflow-hidden border-y border-hair bg-hair sm:grid-cols-2 lg:grid-cols-4">
          {attributes.map((a, i) => (
            <div key={a.k} data-reveal className="bg-obsidian py-8 pr-8 sm:px-8 sm:first:pl-0 lg:[&:nth-child(4n+1)]:pl-0">
              <dt className="flex items-baseline gap-3">
                <span className="tabular font-mono text-xs text-green">0{i + 1}</span>
                <span className="text-xl font-medium tracking-[-0.02em] text-pearl">{a.k}</span>
              </dt>
              <dd className="mt-4 leading-relaxed text-ash">{a.v}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
