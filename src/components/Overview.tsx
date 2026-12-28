import { BareMetalStack } from "./BareMetalStack";
import { Container, Heading, Kicker, Accent } from "./ui";

const attributes = [
  { title: "Single tenant", body: "The whole node is yours." },
  { title: "Full root access", body: "Your OS, drivers and stack." },
  { title: "Repeatable results", body: "No neighbouring workloads." },
  { title: "Monthly or long-term", body: "Capacity you hold." },
];

export function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="relative overflow-hidden py-16 sm:py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Kicker index="01">Why bare metal</Kicker>
            <Heading id="overview-title" className="mt-8 lg:text-[4rem]">
              Nothing between you and <Accent className="whitespace-nowrap">the hardware.</Accent>
            </Heading>
            <p className="mt-6 max-w-md text-balance text-lg leading-relaxed text-ash">
              Dedicated NVIDIA B300 nodes in U.S. Tier III data centers.
            </p>
          </div>
          <BareMetalStack />
        </div>

        <ul data-reveal-group className="mt-12 grid border-t border-hair-strong sm:grid-cols-2 lg:grid-cols-4">
          {attributes.map((a) => (
            <li
              key={a.title}
              className="border-b border-hair py-5 sm:py-7 sm:even:border-l sm:even:pl-8 lg:border-b-0 lg:pb-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-8"
            >
              <h3 className="text-xl font-medium tracking-[-0.02em] text-pearl">{a.title}</h3>
              <p className="mt-2 text-ash">{a.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
