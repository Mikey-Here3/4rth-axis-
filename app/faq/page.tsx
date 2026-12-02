import { faqCategories } from "@/content/company";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { JsonLd } from "@/components/shared/json-ld";
import { FaqBrowser } from "@/components/sections/faq-browser";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about working with 4RTH AXIS: custom software engineering, tailored management systems, process, and post-launch evolution.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqCategories.flatMap((c) => c.items))} />
      <PageHero
        breadcrumbs={[{ label: "FAQ", href: "/faq" }]}
        eyebrow="Frequently Asked Questions"
        title={
          <>
            Clear answers on how we <em>engineer</em> systems.
          </>
        }
        subtitle="Understand how 4RTH AXIS approaches custom software, tailored management platforms, scoping, and long-term partnership."
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <FaqBrowser categories={faqCategories} />
        </div>
      </section>
      <FinalCta tone="alt" />
    </>
  );
}
