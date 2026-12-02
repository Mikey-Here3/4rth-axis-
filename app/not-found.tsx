import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GridPattern } from "@/components/magicui/grid-pattern";
import { BrandMark } from "@/components/shared/logo";
import { CTAButton } from "@/components/shared/cta-button";

export const metadata = { title: "Page Not Found — 4RTH AXIS", robots: { index: false } };

const links = [
  { label: "Services", href: "/services", text: "Web, mobile, management systems & UI/UX" },
  { label: "Solutions", href: "/solutions", text: "Tailored system capabilities by domain" },
  { label: "Industries", href: "/industries", text: "How we adapt software to your sector" },
  { label: "Contact", href: "/contact", text: "Start a project inquiry" },
];

export default function NotFound() {
  return (
    <section className="bg-surface-alt relative isolate flex min-h-[85svh] items-center overflow-hidden py-24">
      <GridPattern className="[mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)] opacity-60" />

      <div className="container-page relative flex flex-col items-center text-center">
        <div className="relative flex items-center gap-4">
          <span className="font-display text-graphite-950 text-[clamp(5rem,3rem+10vw,9rem)] leading-none font-extrabold tracking-tight">
            4
          </span>
          <div className="border-line grid size-24 place-items-center rounded-2xl border bg-white shadow-[var(--shadow-lift)] sm:size-28">
            <BrandMark className="size-14" />
          </div>
          <span className="font-display text-forest-700 text-[clamp(5rem,3rem+10vw,9rem)] leading-none font-extrabold tracking-tight">
            4
          </span>
        </div>

        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="text-h1 text-graphite-950 mt-3 max-w-2xl font-bold">
          This route does not exist.
        </h1>
        <p className="text-lead text-body mt-4 max-w-lg">
          The page you requested may have moved during our site restructuring. Use one of the core
          sections below to continue.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <CTAButton href="/">Back to Home</CTAButton>
          <CTAButton href="/contact" variant="secondary" arrow={false}>
            Discuss Your Project
          </CTAButton>
        </div>

        <ul className="mt-14 grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group border-line flex h-full flex-col rounded-xl border bg-white p-4 text-left shadow-[var(--shadow-soft)] transition-all duration-200 hover:-translate-y-0.5 hover:border-forest-700/40 hover:shadow-[var(--shadow-lift)]"
              >
                <span className="text-graphite-950 flex items-center justify-between font-bold">
                  {l.label}
                  <ArrowUpRight
                    className="text-muted-ink size-4 transition-colors group-hover:text-forest-700"
                    aria-hidden
                  />
                </span>
                <span className="text-muted-ink mt-1 text-xs leading-relaxed">{l.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
