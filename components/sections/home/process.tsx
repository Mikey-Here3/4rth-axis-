"use client";

import { useRef } from "react";
import { processSteps } from "@/config/site";
import { SectionHeading } from "@/components/shared/section-heading";
import { useGsapMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Section 8: 6-Stage Engineering Journey driven by GSAP ScrollTrigger scrubbed beam & node activation. */
export function Process({
  eyebrow = "Our Process",
  compact = false,
}: {
  eyebrow?: string;
  compact?: boolean;
}) {
  const scopeRef = useRef<HTMLElement>(null);

  useGsapMotion(scopeRef, ({ gsap }) => {
    gsap.fromTo(
      "[data-process-spine]",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-process-list]",
          start: "top 70%",
          end: "bottom 65%",
          scrub: 0.5,
        },
      },
    );

    gsap.utils.toArray<HTMLElement>("[data-process-item]").forEach((row) => {
      const card = row.querySelector("[data-process-card]");
      const node = row.querySelector("[data-process-node]");

      if (card) {
        gsap.from(card, {
          y: 26,
          opacity: 0,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            once: true,
          },
        });
      }

      if (node) {
        gsap.fromTo(
          node,
          { scale: 0.75, opacity: 0.5 },
          {
            scale: 1.2,
            opacity: 1,
            duration: 0.35,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: row,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
    });
  });

  return (
    <section
      ref={scopeRef}
      className="section-y bg-surface-alt border-line relative border-y"
      id="process"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow={eyebrow}
          title={
            <>
              A structured six-stage <em>engineering</em> journey.
            </>
          }
          subtitle="From understanding operational friction to launching and evolving production software, every stage keeps business goals and technical clarity aligned."
        />

        <div className={cn("relative mx-auto mt-14 max-w-5xl", compact && "mt-10")}>
          {/* GSAP scrubbed vertical progress spine */}
          <div
            aria-hidden
            className="bg-line absolute top-0 bottom-0 left-[19px] w-0.5 md:left-1/2 md:-translate-x-1/2"
          >
            <div
              data-process-spine
              className="bg-gradient-spine h-full w-full origin-top shadow-[0_0_10px_rgb(31_107_69/0.35)]"
            />
          </div>

          <ol data-process-list className="grid gap-8 md:gap-4">
            {processSteps.map((s, i) => {
              const right = i % 2 === 1;
              return (
                <li
                  key={s.step}
                  data-process-item
                  className={cn("relative grid md:grid-cols-2 md:gap-16", i > 0 && "md:-mt-14")}
                >
                  <span
                    aria-hidden
                    className="absolute top-6 left-[19px] z-10 grid size-3.5 -translate-x-1/2 place-items-center md:left-1/2"
                  >
                    <span
                      data-process-node
                      className="bg-lime-400 border-graphite-950 size-3.5 rounded-full border-2 shadow-[0_0_0_4px_rgb(183_243_74/0.25)]"
                    />
                  </span>

                  <div className={cn("pl-12 md:pl-0", right ? "md:col-start-2" : "md:text-right")}>
                    <div
                      data-process-card
                      className={cn(
                        "border-line hover:border-forest-700/40 rounded-2xl border bg-white p-6 shadow-[var(--shadow-soft)] transition-[box-shadow,border-color,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]",
                        !right && "md:ml-auto",
                      )}
                    >
                      <div
                        className={cn("flex items-center gap-3", !right && "md:flex-row-reverse")}
                      >
                        <span className="font-display text-forest-700 text-sm font-bold">
                          {s.step}
                        </span>
                        <span className="bg-line h-px w-8" />
                        <span className="text-muted-ink text-xs font-semibold tracking-wider uppercase">
                          {s.phase}
                        </span>
                      </div>
                      <h3 className="text-h3 text-graphite-950 mt-3 font-bold">{s.title}</h3>
                      <p className="text-body mt-2 text-sm leading-relaxed">{s.text}</p>
                      <div className={cn("mt-4 flex flex-wrap gap-1.5", !right && "md:justify-end")}>
                        {s.outputs.map((o) => (
                          <span
                            key={o}
                            className="border-line bg-surface-alt text-graphite-950 rounded-md border px-2.5 py-1 text-xs font-medium"
                          >
                            {o}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
