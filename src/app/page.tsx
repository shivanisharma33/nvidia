import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Overview } from "@/components/Overview";
import { Specs } from "@/components/Specs";
import { Workloads } from "@/components/Workloads";
import { Infrastructure } from "@/components/Infrastructure";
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
        <Workloads />
        <Infrastructure />
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
