"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AsteriskMark, TOOLS } from "./tool-data";
import { ArrowLink, Parallax, Reveal } from "./primitives";

function ToolTile({ tool, index }: { tool: (typeof TOOLS)[number]; index: number }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? undefined : { opacity: 0, scale: 0.4, y: 30, rotate: -10 }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", stiffness: 240, damping: 15, delay: index * 0.09 }}
      className="group flex flex-col items-center gap-3.5"
    >
      <motion.div
        whileHover={{
          y: -8,
          rotate: -5,
          scale: 1.1,
          transition: { type: "spring", stiffness: 300, damping: 12 },
        }}
        className="relative"
      >
        {/* Brand glow that blooms behind the tile on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 scale-90 rounded-[22%] opacity-0 blur-xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-40"
          style={{ backgroundColor: tool.brand }}
        />
        <div
          className="animate-float grid h-16 w-16 place-items-center rounded-[22%] shadow-card ring-1 ring-white/10 transition-[transform] duration-300 group-hover:ring-ember/30 md:h-20 md:w-20"
          style={{ backgroundColor: tool.tileBg, animationDelay: `${-index * 0.75}s`, animationDuration: `${4.4 + index * 0.35}s` }}
        >
          <tool.Tile className="h-9 w-9 md:h-11 md:w-11" />
        </div>
      </motion.div>
      <span className="text-caption font-medium text-mid-gray transition-colors duration-300 group-hover:text-ink">
        {tool.name}
      </span>
    </motion.div>
  );
}

export function Tools() {
  return (
    <section id="toolkit" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-grid">
        <Reveal>
          <div className="relative overflow-hidden rounded-[20px] bg-butter p-8 shadow-card md:p-12">
            <AsteriskMark className="animate-rotate-slow absolute -right-8 -top-8 h-32 w-32 text-goldenrod/50" />
            <div className="relative grid items-end gap-10 lg:grid-cols-2">
              <div>
                <p className="text-label text-ember">Toolkit</p>
                <Parallax amplitude={18}>
                  <h2 className="text-heading-xl mt-5 text-ink">
                    Fluent in every tool the craft demands.
                  </h2>
                </Parallax>
              </div>
              <p className="text-body max-w-[460px] text-mid-gray lg:ml-auto">
                From timeline to vector — the software behind the work, exactly
                as you&apos;d see it on my dock. Hover a tile and it glows in
                its true colours.
              </p>
            </div>

            <div className="relative mt-12 grid grid-cols-3 gap-y-10 sm:grid-cols-6">
              {TOOLS.map((tool, i) => (
                <ToolTile key={tool.slug} tool={tool} index={i} />
              ))}
            </div>

            <div className="relative mt-12">
              <ArrowLink href="#contact">Brief me a project</ArrowLink>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Full-width brand marquee */}
      <Reveal delay={0.1} className="mt-16 overflow-hidden md:mt-20">
        <div className="animate-marquee flex w-max">
          {[0, 1].map((half) => (
            <div
              key={half}
              className="flex items-center gap-14 pr-14"
              aria-hidden={half === 1}
            >
              {TOOLS.map((t) => (
                <span
                  key={`${half}-${t.slug}`}
                  className="flex items-center gap-3 whitespace-nowrap"
                >
                  <t.Tile className="h-6 w-6" />
                  <span className="text-nav-label text-slate/60">{t.name}</span>
                  <AsteriskMark className="h-3 w-3 text-silver" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export { TOOL_BRANDS };
