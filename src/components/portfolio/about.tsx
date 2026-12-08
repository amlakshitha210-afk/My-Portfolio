"use client";

import Image from "next/image";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { AsteriskMark } from "./tool-data";
import { Parallax, Reveal } from "./primitives";

const STATS = [
  { value: 4, label: "Years practicing" },
  { value: 64, label: "Projects shipped" },
  { value: 12, label: "Awards & features" },
];

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return <span ref={ref}>{String(reduce ? value : display).padStart(2, "0")}</span>;
}

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-grid grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <Parallax amplitude={24} className="relative mx-auto w-full max-w-[420px]">
            {/* Paper-on-paper offset backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rotate-2 rounded-[20px] border border-ember/15 bg-butter"
            />
            <div className="relative">
              <Image
                src="/work/portrait.jpg"
                alt="Black-and-white portrait of Lakshitha Amarakoon wearing glasses"
                width={1079}
                height={1357}
                loading="eager"
                className="h-auto w-full rounded-[20px] shadow-float"
              />
              {/* Floating studio badge */}
              <div className="animate-float absolute -bottom-7 -right-4 flex items-center gap-2.5 rounded-xl border border-ash bg-panel px-4 py-3 shadow-float sm:-right-8">
                <AsteriskMark className="h-4 w-4 text-ember" />
                <span className="text-caption font-semibold text-charcoal">
                  Founder &amp; Creative Director
                </span>
              </div>
            </div>
          </Parallax>
          <p className="text-caption relative mx-auto mt-14 max-w-[420px] text-mid-gray">
            Lakshitha Amarakoon — founder of Design Prose Studio.
          </p>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-label text-ember">About</p>
            <Parallax amplitude={18}>
              <h2 className="text-heading-xl mt-6 text-ink">Less, but louder.</h2>
            </Parallax>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-body mt-8 max-w-[560px] text-mid-gray">
              I&apos;m a creative designer and visual storyteller with a strong
              academic foundation — backed by solid O/L results, completing
              A/Ls in the ICT stream, and pursuing AI Mechanical Engineering at
              SLIIT. That mix of structured engineering precision and sharp
              creative instinct shapes everything I build: from clean graphic
              design to high-impact motion editing and video editing.
            </p>
            <p className="text-body mt-5 max-w-[560px] text-mid-gray">
              Working with industry-favourite tools like Premiere Pro, After
              Effects, CapCut and Figma, I turn raw concepts into polished
              visuals that grab attention fast, hold it effortlessly, and leave
              clients knowing their project is in serious, capable hands.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-14 grid grid-cols-3 gap-x-8 gap-y-10">
              {STATS.map((s) => (
                <div key={s.label} className="group">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <p className="text-heading text-ink transition-colors duration-300 group-hover:text-ember">
                      <CountUp value={s.value} />
                    </p>
                    <p className="text-label mt-3 text-mid-gray">{s.label}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
