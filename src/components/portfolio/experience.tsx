"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Sigma } from "lucide-react";
import { Parallax, Reveal } from "./primitives";
import { cn } from "@/lib/utils";

const MILESTONES = [
  {
    year: "2022",
    chapter: "Chapter One",
    title: "Opened Design Prose Studio",
    detail: "Founder & Creative Director",
    description:
      "The bedroom practice became a studio — brand identities, motion and social work for real clients, real deadlines.",
    image: "/logo-badge.png",
    imageAlt: "Design Prose Studio logo badge",
    imageContain: true,
    grad: "grad-sunrise",
    current: false,
  },
  {
    year: "2023",
    chapter: "Chapter Two",
    title: "G.C.E. Ordinary Level",
    detail: "O/L Examination — Sri Lanka",
    description:
      "Sat the O/Ls with a studio already running — past papers by day, artboards by night.",
    icon: "graduation",
    grad: "grad-royal",
    current: false,
  },
  {
    year: "2026",
    chapter: "Chapter Three",
    title: "G.C.E. Advanced Level",
    detail: "Combined Maths Stream",
    description:
      "Reading for the A/Ls in Combined Maths — the same logic that structures type, applied to problems.",
    icon: "sigma",
    grad: "grad-sky",
    current: false,
  },
  {
    year: "Now",
    chapter: "Current Chapter",
    title: "AI/ML Engineer Course",
    detail: "Sri Lanka Institute of Information Technology",
    description:
      "Studying AI/ML Engineering at SLIIT — teaching machines to see, so design can speak.",
    image: "/work/portrait.jpg",
    imageAlt: "Lakshitha Amarakoon — portrait",
    imageContain: false,
    grad: "grad-verdant",
    current: true,
  },
] as const;

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <section id="experience" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-grid">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-label text-ember">Journey</p>
            <Parallax amplitude={18}>
              <h2 className="text-heading-lg mt-6 text-ink">Chapters so far.</h2>
            </Parallax>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-body max-w-[520px] text-mid-gray lg:ml-auto">
              One studio, two national examinations and an engineering path
              underway — every chapter feeds the work.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16 md:mt-20">
          {/* Animated timeline spine */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-8 left-[7px] top-8 w-px origin-top bg-ash md:left-[11px]"
            initial={reduce ? { scaleY: 1 } : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="flex flex-col gap-6">
            {MILESTONES.map((m, i) => (
              <Reveal key={m.title} delay={0.1 + i * 0.08}>
                <div className="group relative pl-10 md:pl-14">
                  {/* Timeline dot — the current chapter pings */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center md:left-0.5"
                  >
                    {m.current ? (
                      <>
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-50" />
                        <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-ember bg-ember" />
                      </>
                    ) : (
                      <span className="block h-4 w-4 rounded-full border-2 border-ember bg-canvas transition-all duration-300 group-hover:scale-125 group-hover:bg-ember" />
                    )}
                  </span>

                  <div
                    className={cn(
                      "flex items-center gap-5 rounded-[20px] border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-float md:gap-6 md:p-6",
                      m.current
                        ? "border-ember/35 bg-butter"
                        : "border-ash bg-panel"
                    )}
                  >
                    {/* Milestone visual — photo or icon */}
                    <div className="hidden h-14 w-14 shrink-0 overflow-hidden rounded-xl sm:block md:h-16 md:w-16">
                      {"image" in m && m.image ? (
                        <div
                          className={cn(
                            "grid h-full w-full place-items-center",
                            m.imageContain && "bg-cream"
                          )}
                        >
                          <Image
                            src={m.image}
                            alt={m.imageAlt ?? ""}
                            width={128}
                            height={128}
                            className={cn(
                              "h-full w-full transition-transform duration-500 group-hover:scale-110",
                              m.imageContain
                                ? "object-contain p-1.5"
                                : "object-cover"
                            )}
                          />
                        </div>
                      ) : m.icon === "graduation" ? (
                        <div className="grid h-full w-full place-items-center bg-cream">
                          <GraduationCap className="h-6 w-6 text-ember" />
                        </div>
                      ) : (
                        <div className="grid h-full w-full place-items-center bg-cream">
                          <Sigma className="h-6 w-6 text-ember" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`text-tag inline-flex items-center rounded-full px-3 py-1.5 text-white ${m.grad}`}
                        >
                          {m.year}
                        </span>
                        <span className="text-label text-mid-gray">
                          {m.chapter}
                        </span>
                      </div>
                      <h3 className="text-heading-xs mt-3 text-ink transition-colors duration-300 group-hover:text-ember">
                        {m.title}
                      </h3>
                      <p className="text-nav-label mt-1 text-slate">{m.detail}</p>
                      <p className="text-body-sm mt-2.5 max-w-[560px] text-mid-gray">
                        {m.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
