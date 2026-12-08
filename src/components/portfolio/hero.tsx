"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { CoralButton, GhostButton, Magnetic } from "./primitives";
import { useIntro } from "./preloader";

const WORDS = ["Design", "that", "reads", "like", "a", "story."];

interface FanCardData {
  src: string;
  label: string;
  x: number;
  y: number;
  rotate: number;
  z: number;
  float: number;
  parallax: number;
}

/** Five real project stills, fanned like printed polaroids on a warm desk. */
const FAN: FanCardData[] = [
  {
    src: "/work/poster-diwali.jpg",
    label: "Diwali Greeting",
    x: -232,
    y: 48,
    rotate: -11,
    z: 10,
    float: 4.6,
    parallax: 22,
  },
  {
    src: "/work/poster-avurudu.jpg",
    label: "Avurudda '25",
    x: -116,
    y: -12,
    rotate: -5,
    z: 20,
    float: 5.2,
    parallax: 34,
  },
  {
    src: "/work/hero-motion.jpg",
    label: "Motion Reel",
    x: 0,
    y: -46,
    rotate: 0,
    z: 30,
    float: 4.2,
    parallax: 44,
  },
  {
    src: "/work/poster-maths.jpg",
    label: "Maths Seminar",
    x: 116,
    y: -12,
    rotate: 5,
    z: 20,
    float: 5.6,
    parallax: 34,
  },
  {
    src: "/work/poster-history-typo.jpg",
    label: "History Seminar",
    x: 232,
    y: 48,
    rotate: 11,
    z: 10,
    float: 4.9,
    parallax: 22,
  },
];

function FanCard({
  card,
  index,
  px,
  py,
  active,
}: {
  card: FanCardData;
  index: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
  active: boolean;
}) {
  const reduce = useReducedMotion();
  const x = useTransform(px, (v) => v * card.parallax);
  const y = useTransform(py, (v) => v * card.parallax * 0.7);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{ zIndex: card.z, x: reduce ? 0 : x, y: reduce ? 0 : y }}
      aria-hidden="true"
    >
      <motion.div
        initial={reduce ? undefined : { opacity: 0, x: card.x, y: card.y + 64, rotate: card.rotate * 2.4, scale: 0.82 }}
        animate={
          reduce
            ? { x: card.x, y: card.y, rotate: card.rotate }
            : active
              ? { opacity: 1, x: card.x, y: card.y, rotate: card.rotate, scale: 1 }
              : undefined
        }
        transition={{ type: "spring", stiffness: 78, damping: 15, delay: 0.45 + index * 0.1 }}
        className="-ml-[79px] -mt-[98px] md:-ml-[86px] md:-mt-[106px]"
      >
        <motion.div
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: card.float, repeat: Infinity, ease: "easeInOut", delay: -index * 0.9 }}
          className="flex h-[196px] w-[158px] flex-col rounded-[14px] bg-panel p-2 shadow-float ring-1 ring-white/10 md:h-[212px] md:w-[172px]"
        >
          <span className="relative flex-1 overflow-hidden rounded-[10px] bg-canvas">
            <Image
              src={card.src}
              alt=""
              fill
              sizes="172px"
              className="object-cover"
            />
          </span>
          <span className="shrink-0 pb-0.5 pt-2 text-center text-[10.5px] font-semibold uppercase tracking-[0.08em] text-charcoal">
            {card.label}
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Headline({ active }: { active: boolean }) {
  const reduce = useReducedMotion();

  return (
    <h1 className="text-display text-ink">
      {WORDS.map((word, i) => (
        <span key={word} className="inline-block overflow-hidden pb-[0.16em] align-bottom">
          <motion.span
            className={`inline-block ${i === WORDS.length - 1 ? "relative text-shine" : ""}`}
            initial={reduce ? undefined : { y: "112%", rotate: 5 }}
            animate={active ? { y: 0, rotate: 0 } : undefined}
            transition={{
              duration: 0.9,
              delay: 0.15 + i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < WORDS.length - 1 ? "\u00A0" : ""}
            {i === WORDS.length - 1 ? (
              <motion.svg
                viewBox="0 0 110 12"
                aria-hidden="true"
                className="absolute -bottom-[0.16em] left-[2%] h-[0.2em] w-[96%] overflow-visible"
              >
                <motion.path
                  d="M3 9 Q 20 3, 38 8 T 72 7 T 107 8"
                  fill="none"
                  stroke="#ff5c3c"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={active ? { pathLength: 1 } : undefined}
                  transition={{ delay: 1.05, duration: 0.7, ease: "easeOut" }}
                />
              </motion.svg>
            ) : null}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

function Asterisk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="4.2" y1="7.5" x2="19.8" y2="16.5" />
        <line x1="19.8" y1="7.5" x2="4.2" y2="16.5" />
      </g>
    </svg>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const introDone = useIntro();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 60, damping: 16, mass: 0.5 });
  const py = useSpring(rawY, { stiffness: 60, damping: 16, mass: 0.5 });

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (reduce) return;
    const { innerWidth, innerHeight } = window;
    rawX.set((e.clientX / innerWidth - 0.5) * 2);
    rawY.set((e.clientY / innerHeight - 0.5) * 2);
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden"
      onMouseMove={onMouseMove}
    >
      {/* Sunset ambient wash */}
      <div aria-hidden="true" className="absolute inset-0 bg-sunset-wash wash-animated" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(255,92,60,0.12)_0%,rgba(14,13,11,0)_55%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-canvas"
      />

      {/* Drifting warm blobs */}
      <div
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-goldenrod/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute -right-20 top-64 h-80 w-80 rounded-full bg-ember/15 blur-3xl"
        style={{ animationDelay: "-8s" }}
      />
      <div
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-royal/10 blur-3xl"
        style={{ animationDelay: "-14s" }}
      />

      {/* Entrance ink sweep — the pen crosses the stage once as the site lands */}
      {introDone && !reduce ? (
        <>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[44%] z-20 h-[2px] origin-left rounded-full bg-gradient-to-r from-transparent via-ember to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 1], opacity: [0, 0.85, 0] }}
            transition={{
              duration: 1.4,
              times: [0, 0.45, 1],
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[52%] z-20 h-px origin-right rounded-full bg-gradient-to-l from-transparent via-goldenrod/70 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 1], opacity: [0, 0.7, 0] }}
            transition={{
              duration: 1.5,
              times: [0, 0.45, 1],
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </>
      ) : null}

      <div className="container-grid relative pb-24 pt-32 md:pt-40">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            animate={introDone ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-ash bg-panel px-4 py-2 text-nav-label text-charcoal shadow-pressed"
          >
            <Asterisk className="animate-rotate-slow h-3.5 w-3.5 text-ember" />
            Design Prose Studio — Colombo, Sri Lanka
          </motion.p>

          <div className="mt-8">
            <Headline active={introDone} />
          </div>

          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={introDone ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-body mt-7 max-w-xl text-mid-gray"
          >
            I&apos;m Lakshitha Amarakoon, founder of Design Prose Studio — writing brand
            identities, interfaces and motion in warm light. Reduced to the essential,
            then made impossible to ignore.
          </motion.p>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={introDone ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Magnetic>
              <CoralButton href="#contact">Start a project</CoralButton>
            </Magnetic>
            <Magnetic strength={0.18}>
              <GhostButton href="#work">View selected work</GhostButton>
            </Magnetic>
          </motion.div>
        </div>

        {/* Fanned project polaroids — the signature visual */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0 }}
          animate={introDone ? { opacity: 1 } : undefined}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative mx-auto mt-6 h-[280px] w-full max-w-[640px] scale-[0.5] sm:scale-75 md:mt-2 md:scale-90 lg:scale-100"
        >
          {FAN.map((card, i) => (
            <FanCard key={card.label} card={card} index={i} px={px} py={py} active={introDone} />
          ))}

          {/* Floating decorative marks */}
          <Asterisk className="animate-float absolute -left-6 top-16 h-5 w-5 text-ember/50" />
          <Asterisk
            className="animate-float absolute right-2 top-6 h-4 w-4 text-royal/40"
          />
          <span
            aria-hidden="true"
            className="animate-float absolute -right-10 bottom-16 grid h-9 w-9 place-items-center rounded-full border border-ash bg-panel text-goldenrod shadow-pressed"
            style={{ animationDelay: "-2.4s" }}
          >
            <Asterisk className="h-4 w-4" />
          </span>
        </motion.div>

        <motion.p
          initial={reduce ? undefined : { opacity: 0, y: 14 }}
          animate={introDone ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-caption mt-8 text-center text-mid-gray"
        >
          Based in Sri Lanka — working with teams worldwide. The wall of kind
          words is one scroll away.
        </motion.p>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0 }}
        animate={introDone ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6, duration: 0.6 }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-mid-gray md:flex"
      >
        <span className="text-label">Scroll</span>
        <ChevronDown className="animate-nudge h-4 w-4" />
      </motion.div>
    </section>
  );
}
