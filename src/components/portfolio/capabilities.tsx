import { ArrowRight } from "lucide-react";
import { Parallax, Reveal } from "./primitives";
import Link from "next/link";

const CAPABILITIES = [
  {
    n: "01",
    title: "Motion Graphic & Professional Video Editor",
    grad: "grad-verdant",
    desc: "Stories cut to the beat — kinetic type, colour-graded frames and edits engineered to hold a thumb still from the first frame to the last.",
    items: ["Motion Graphics", "Video Editing", "Colour Grading", "Reels & Ads"],
  },
  {
    n: "02",
    title: "Graphic Designer",
    grad: "grad-sunrise",
    desc: "Posters, identities and campaigns in Sinhala and English — print-ready, feed-ready, and typeset to stop the scroll dead.",
    items: ["Poster Design", "Brand Identity", "Sinhala Typography", "Print & Social"],
  },
  {
    n: "03",
    title: "UI/UX Designer",
    grad: "grad-royal",
    desc: "Interfaces reduced to what matters — clear hierarchy, patient type and flows that feel effortless on every screen size.",
    items: ["Web & Mobile UI", "Design Systems", "Prototyping", "UX Flows"],
  },
  {
    n: "04",
    title: "Freelancer & Content Creator",
    grad: "grad-magenta",
    desc: "One partner from brief to publish — concepts, assets and content calendars delivered end-to-end, always on deadline.",
    items: ["Client Work", "Content Calendars", "Social Media", "Brand Collabs"],
  },
];

function CapabilityCard({ cap, index }: { cap: (typeof CAPABILITIES)[number]; index: number }) {
  return (
    <Reveal delay={index * 0.08} y={34}>
      <Link
        href="#contact"
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ash bg-panel p-6 shadow-card transition-all duration-500 hover:-translate-y-2 hover:border-ember/30 hover:shadow-float"
      >
        {/* Shimmer sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-ember/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:animate-shimmer group-hover:opacity-100"
        />

        <span
          className={`text-tag self-start rounded-full px-3.5 py-2 text-[13px] text-white ${cap.grad}`}
        >
          {cap.n}
        </span>

        <h3 className="mt-5 text-[21px] font-bold leading-snug tracking-[-0.01em] text-ink md:text-[23px]">
          {cap.title}
        </h3>
        <p className="mt-3 flex-1 text-[15px] font-light leading-relaxed text-mid-gray">
          {cap.desc}
        </p>
        <p className="text-caption mt-4 text-slate/60">{cap.items.join("  ·  ")}</p>

        <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-ember">
          Learn more
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </Link>
    </Reveal>
  );
}

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-24 bg-cream py-24 md:py-32">
      <div className="container-grid">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-label text-ember">Capabilities</p>
            <Parallax amplitude={20}>
              <h2 className="text-heading-xl mt-6 text-ink">What I do.</h2>
            </Parallax>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-body max-w-[520px] text-mid-gray lg:ml-auto">
              Four crafts, one signature — motion that moves, design that
              stops the eye, interfaces that flow and content that ships on
              time, every time.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 md:mt-20 xl:grid-cols-4">
          {CAPABILITIES.map((c, i) => (
            <CapabilityCard key={c.n} cap={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
