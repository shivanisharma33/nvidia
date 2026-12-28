import Image from "next/image";
import { ReserveForm } from "./ReserveForm";
import { Container, Accent } from "./ui";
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
