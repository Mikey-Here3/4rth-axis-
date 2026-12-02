import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { ctas, footer, siteConfig } from "@/config/site";
import { Logo } from "@/components/shared/logo";
import { BrandIcon } from "@/components/shared/brand-icon";
import { BackToTop } from "@/components/shared/back-to-top";
import { Button } from "@/components/ui/button";
import { CookieSettingsButton } from "./cookie-settings-button";

/** Dark footer: identity, navigation, services, solutions, verified contact & legal links. */
export function Footer() {
  const { contact } = siteConfig;
  const hasVerifiedContact = Boolean(contact.email || contact.phone || contact.address);

  return (
    <footer className="bg-dark-950 relative overflow-hidden text-white">
      <div className="container-page relative">
        {/* Top row */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">{footer.mission}</p>
            <div className="mt-7">
              <Button asChild variant="accent" size="default">
                <Link href={ctas.nav.href}>
                  {ctas.nav.label}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <p className="text-sm font-semibold text-white">{col.title}</p>
                <ul className="mt-4 grid gap-1.5">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link
                        href={l.href}
                        className="inline-flex min-h-8 items-center text-sm text-white/65 transition-colors duration-200 hover:text-lime-400"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Verified contact details (rendered only when configured/verified) */}
        {hasVerifiedContact && (
          <div className="grid grid-cols-1 gap-6 border-b border-white/10 py-7 text-sm text-white/75 md:grid-cols-3">
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail className="size-4 text-lime-400" aria-hidden /> {contact.email}
              </a>
            )}
            {contact.phone && (
              <a
                href={contact.phoneHref || `tel:${contact.phone}`}
                className="inline-flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone className="size-4 text-lime-400" aria-hidden /> {contact.phone}
              </a>
            )}
            {contact.address && (
              <p className="inline-flex items-center gap-3">
                <MapPin className="size-4 shrink-0 text-lime-400" aria-hidden />
                {contact.address}
              </p>
            )}
          </div>
        )}

        {/* Bottom row */}
        <div className="flex flex-col items-start justify-between gap-5 py-7 md:flex-row md:items-center">
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/60">
            <span>
              © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
            </span>
            <CookieSettingsButton className="min-h-10 underline-offset-4 transition-colors hover:text-lime-400 hover:underline" />
          </p>

          <div className="flex items-center gap-3">
            {siteConfig.social.length > 0 && (
              <div className="flex items-center gap-1">
                {siteConfig.social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-lg text-white/70 transition-colors duration-200 hover:bg-white/10 hover:text-lime-400"
                  >
                    <BrandIcon name={s.icon} className="size-4" />
                  </a>
                ))}
              </div>
            )}
            <BackToTop />
          </div>
        </div>

        {/* Subtle architectural wordmark */}
        <div aria-hidden className="pointer-events-none -mb-[2.2vw] overflow-hidden select-none">
          <p className="font-display bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0))] bg-clip-text text-center text-[14vw] leading-[0.85] font-extrabold tracking-[0.04em] text-transparent lg:text-[10.5rem]">
            4RTH AXIS
          </p>
        </div>
      </div>
    </footer>
  );
}
