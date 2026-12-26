import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Overview } from "@/components/Overview";
import { Specs } from "@/components/Specs";
import { Performance } from "@/components/Performance";
import { Workloads } from "@/components/Workloads";
import { Infrastructure } from "@/components/Infrastructure";
import { Rent } from "@/components/Rent";
import { FinalCta, Sources } from "@/components/Closing";
import { SiteFooter } from "@/components/SiteFooter";
import { Motion } from "@/components/Motion";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Overview />
        <Specs />
        <Performance />
        <Workloads />
        <Infrastructure />
        <Rent />
        <FinalCta />
        <Sources />
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
