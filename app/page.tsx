import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/home/hero";
import { Introduction } from "@/components/sections/home/introduction";
import { CoreServices } from "@/components/sections/home/core-services";
import { BusinessSolutions } from "@/components/sections/home/business-solutions";
import { Industries } from "@/components/sections/home/industries";
import { WhyFourthAxis } from "@/components/sections/home/why-fourth-axis";
import { Process } from "@/components/sections/home/process";
import { ConceptsShowcase } from "@/components/sections/home/concepts-showcase";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = buildMetadata({
  title: "4RTH AXIS — Intelligent Systems. Real Business Impact.",
  description:
    "4RTH AXIS designs and engineers custom business software, web applications, mobile applications, and centralized management systems tailored to real operational workflows.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <CoreServices />
      <BusinessSolutions />
      <Industries />
      <WhyFourthAxis />
      <Process />
      <ConceptsShowcase />
      <FinalCta tone="alt" />
    </>
  );
}
