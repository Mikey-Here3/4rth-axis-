"use client";

import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { ctas, mainNav, megaMenuFeature, siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { Logo } from "@/components/shared/logo";
import { Icon } from "@/components/shared/icon";
import { Button } from "@/components/ui/button";
import { BrandIcon } from "@/components/shared/brand-icon";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Sticky corporate navigation bar with Services mega-menu and responsive mobile drawer.
 */
export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 10);
  });

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <motion.header
      initial={false}
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "glass border-line shadow-[var(--shadow-soft)]"
          : "border-transparent bg-white/90",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Logo />

        {/* Desktop navigation */}
        <NavigationMenu.Root className="relative hidden lg:block" delayDuration={80}>
          <NavigationMenu.List className="flex items-center gap-1">
            {mainNav.map((item) =>
              "mega" in item && item.mega ? (
                <NavigationMenu.Item key={item.href}>
                  <NavigationMenu.Trigger
                    className={cn(
                      "group hover:bg-surface-alt hover:text-graphite-950 data-[state=open]:bg-surface-alt data-[state=open]:text-graphite-950 inline-flex h-10 items-center gap-1.5 rounded-lg px-3.5 text-sm font-semibold transition-colors",
                      isActive(item.href) ? "text-graphite-950" : "text-body",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                      aria-hidden
                    />
                  </NavigationMenu.Trigger>
                  <NavigationMenu.Content className="absolute top-0 left-0 w-[min(92vw,860px)] data-[motion=from-end]:animate-[fade-in_200ms_ease-out] data-[motion=from-start]:animate-[fade-in_200ms_ease-out]">
                    <MegaMenu />
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
              ) : (
                <NavigationMenu.Item key={item.href}>
                  <NavigationMenu.Link asChild active={isActive(item.href)}>
                    <Link
                      href={item.href}
                      className={cn(
                        "hover:bg-surface-alt hover:text-graphite-950 relative inline-flex h-10 items-center rounded-lg px-3.5 text-sm font-semibold transition-colors",
                        isActive(item.href) ? "text-graphite-950 bg-surface-alt" : "text-body",
                      )}
                    >
                      {item.label}
                      {isActive(item.href) && (
                        <span
                          aria-hidden
                          className="bg-lime-400 ring-forest-700/25 absolute right-3.5 bottom-1.5 left-3.5 h-0.5 rounded-full ring-1"
                        />
                      )}
                    </Link>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              ),
            )}
          </NavigationMenu.List>
          <div className="absolute top-full left-1/2 flex -translate-x-[36%] justify-center pt-2.5">
            <NavigationMenu.Viewport className="border-line relative h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] origin-top overflow-hidden rounded-2xl border bg-white shadow-[var(--shadow-float)] transition-[width,height] duration-300 data-[state=closed]:animate-[fade-in_150ms_ease-in_reverse] data-[state=open]:animate-[sheet-in_260ms_cubic-bezier(0.22,1,0.36,1)]" />
          </div>
        </NavigationMenu.Root>

        <div className="flex items-center gap-2">
          <Button asChild variant="accent" size="default" className="hidden sm:inline-flex">
            <Link href={ctas.nav.href}>
              {ctas.nav.label}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
          <MobileMenu />
        </div>
      </div>
    </motion.header>
  );
}

function MegaMenu() {
  return (
    <div className="grid grid-cols-[1fr_290px] gap-3 p-4">
      <div>
        <div className="mb-2 flex items-center justify-between px-3">
          <p className="eyebrow">Core Engineering Services</p>
          <NavigationMenu.Link asChild>
            <Link
              href="/services"
              className="text-graphite-950 inline-flex items-center gap-1 text-xs font-semibold hover:text-forest-700"
            >
              View all services <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </NavigationMenu.Link>
        </div>
        <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug}>
              <NavigationMenu.Link asChild>
                <Link
                  href={`/services/${s.slug}`}
                  className="group hover:bg-surface-alt flex gap-3 rounded-xl p-3 transition-colors"
                >
                  <span className="border-line text-graphite-950 grid size-9 shrink-0 place-items-center rounded-lg border bg-white shadow-[var(--shadow-soft)] transition-colors duration-200 group-hover:border-forest-700/40 group-hover:bg-lime-50 group-hover:text-forest-700">
                    <Icon name={s.icon} className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="text-ink block text-sm font-semibold">{s.title}</span>
                    <span className="text-muted-ink mt-0.5 line-clamp-1 text-xs leading-snug">
                      {s.short}
                    </span>
                  </span>
                </Link>
              </NavigationMenu.Link>
            </li>
          ))}
        </ul>
      </div>

      <NavigationMenu.Link asChild>
        <Link
          href={megaMenuFeature.href}
          className="group bg-dark-950 relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 p-6 text-white transition-colors hover:bg-graphite-950"
        >
          <div>
            <p className="eyebrow !text-lime-400">{megaMenuFeature.eyebrow}</p>
            <p className="font-display mt-3 text-lg leading-snug font-bold text-white">
              {megaMenuFeature.title}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-white/75">{megaMenuFeature.text}</p>
          </div>
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-lime-400">
            {megaMenuFeature.cta}
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </Link>
      </NavigationMenu.Link>
    </div>
  );
}

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border-line text-graphite-950 grid size-11 place-items-center rounded-xl border bg-white transition-colors hover:border-forest-700/50 hover:text-forest-700"
        aria-label="Open navigation menu"
        aria-expanded={open}
      >
        <Menu className="size-5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-dark-950/45 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col bg-white shadow-[var(--shadow-float)]"
            >
              <div className="border-line flex h-18 items-center justify-between border-b px-5">
                <span onClick={() => setOpen(false)}>
                  <Logo />
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-graphite-950 grid size-11 place-items-center rounded-xl transition-colors hover:bg-surface-alt hover:text-forest-700"
                  aria-label="Close navigation menu"
                >
                  <X className="size-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-5 py-4" data-lenis-prevent>
                <ul className="divide-line divide-y">
                  {mainNav.map((item) => (
                    <li key={item.href}>
                      {"mega" in item && item.mega ? (
                        <div>
                          <div className="flex items-center justify-between">
                            <Link
                              href={item.href}
                              onClick={() => setOpen(false)}
                              className={cn(
                                "font-display flex min-h-13 flex-1 items-center py-3 text-base font-semibold transition-colors",
                                isActive(item.href) ? "text-forest-700" : "text-graphite-950",
                              )}
                            >
                              {item.label}
                            </Link>
                            <button
                              type="button"
                              onClick={() => setServicesOpen((v) => !v)}
                              aria-expanded={servicesOpen}
                              aria-label="Toggle services submenu"
                              className="text-graphite-950 grid size-10 place-items-center rounded-lg hover:bg-surface-alt"
                            >
                              <ChevronDown
                                className={cn(
                                  "size-4 transition-transform duration-200",
                                  servicesOpen && "rotate-180",
                                )}
                              />
                            </button>
                          </div>
                          <AnimatePresence initial={false}>
                            {servicesOpen && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: EASE }}
                                className="overflow-hidden border-l-2 border-forest-700/40 pb-3 pl-4"
                              >
                                {services.map((s) => (
                                  <li key={s.slug}>
                                    <Link
                                      href={`/services/${s.slug}`}
                                      onClick={() => setOpen(false)}
                                      className="text-body flex min-h-10 items-center gap-2.5 py-1.5 text-sm transition-colors hover:text-forest-700"
                                    >
                                      <Icon name={s.icon} className="size-4 text-forest-700" />
                                      {s.title}
                                    </Link>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "font-display flex min-h-13 items-center justify-between py-3 text-base font-semibold transition-colors hover:text-forest-700",
                            isActive(item.href) ? "text-forest-700" : "text-graphite-950",
                          )}
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="size-4 opacity-50" aria-hidden />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Button asChild variant="accent" size="lg" className="w-full">
                    <Link href={ctas.nav.href} onClick={() => setOpen(false)}>
                      {ctas.nav.label}
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </Button>
                </div>

                {(siteConfig.contact.email || siteConfig.social.length > 0) && (
                  <div className="border-line text-muted-ink mt-8 flex items-center justify-between border-t pt-5 text-sm">
                    {siteConfig.contact.email && (
                      <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-graphite-950">
                        {siteConfig.contact.email}
                      </a>
                    )}
                    {siteConfig.social.length > 0 && (
                      <div className="flex gap-1">
                        {siteConfig.social.map((s) => (
                          <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={s.label}
                            className="text-graphite-950 hover:bg-surface-alt grid size-10 place-items-center rounded-lg"
                          >
                            <BrandIcon name={s.icon} className="size-4" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
