import { Info } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { WorkGrid } from "@/components/sections/work-grid";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Solution Concepts",
  description:
    "Illustrative software architecture concepts from 4RTH AXIS demonstrating Education, Retail POS & Inventory, Clinic Management, and Field Service Systems.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Solution Concepts", href: "/work" }]}
        eyebrow="Illustrative Solution Concepts"
        title={
          <>
            System blueprints engineered for <em>real</em> operations.
          </>
        }
        subtitle="Explore representative architectural concepts illustrating how 4RTH AXIS organizes modules, user permissions, and workflows across different sectors."
      />
      <section className="bg-white py-12 lg:py-16">
        <div className="container-page">
          <div className="border-line bg-surface-alt mb-8 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm text-body">
            <Info className="mt-0.5 size-4 shrink-0 text-forest-700" aria-hidden />
            <p>
              <strong className="text-graphite-950">Illustrative Concepts:</strong> These blueprints
              illustrate potential custom software architectures we engineer around client
              requirements rather than pre-packaged products or client case studies.
            </p>
          </div>
          <WorkGrid />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
