"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AsteriskMark } from "./tool-data";

/**
 * Intro state — `true` once the preloader has finished.
 * Hero and Nav gate their entrance animations on this.
 */
const IntroContext = createContext(true);
export const useIntro = () => useContext(IntroContext);

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const reduce = useReducedMotion();

  return (
    <IntroContext.Provider value={introDone}>
      {/* Site entrance — the whole page surfaces from the dark once the
          curtain lifts. Opacity only, so `fixed` children stay honest. */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0 }}
        animate={introDone || reduce ? { opacity: 1 } : undefined}
        transition={{ duration: 1.0, ease: "easeOut" }}
      >
        {children}
      </motion.div>
      <Preloader onDone={setIntroDone} />
    </IntroContext.Provider>
  );
}

/* Act timeline (ms)
   Act I   — the studio badge takes the stage
   Act II  — the badge lifts away and the අ is written in light
   Exit    — curtain up, site revealed */
const T_LETTER = 1900;
const T_EXIT = 5000;
const T_GONE = 5720;

function Preloader({ onDone }: { onDone: (done: boolean) => void }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"logo" | "letter">("logo");
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    if (reduce) {
      onDone(true);
      const t = setTimeout(() => {
        setGone(true);
        document.body.style.overflow = "";
      }, 60);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = "";
      };
    }

    const t2 = setTimeout(() => setPhase("letter"), T_LETTER);
    const t3 = setTimeout(() => {
      setExiting(true);
      onDone(true);
    }, T_EXIT);
    const t4 = setTimeout(() => {
      setGone(true);
      document.body.style.overflow = "";
    }, T_GONE);

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      document.body.style.overflow = "";
    };
  }, [reduce, onDone]);

  if (gone) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-[80] overflow-hidden bg-canvas"
      initial={{ clipPath: "inset(0% 0 0% 0)" }}
      animate={exiting ? { clipPath: "inset(0% 0 100% 0)" } : { clipPath: "inset(0% 0 0% 0)" }}
      transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
    >
      <span className="sr-only">
        Loading — Design Prose Studio by Lakshitha Amarakoon
      </span>

      {/* Ember aurora blooming in */}
      <motion.div
        className="absolute inset-0 bg-sunset-wash"
        initial={{ opacity: 0 }}
        animate={{ opacity: exiting ? 0 : 0.75 }}
        transition={{ duration: exiting ? 0.4 : 1.2, ease: "easeOut" }}
      />

      {/* Centre stage */}
      <motion.div
        className="absolute inset-0 grid place-items-center"
        initial={{ y: 0, opacity: 1 }}
        animate={exiting ? { y: -70, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={
          exiting
            ? { duration: 0.55, delay: 0.08, ease: [0.5, 0, 0.75, 0] }
            : { duration: 0.3 }
        }
      >
        {/* ——— Act I · the studio badge ——— */}
        <AnimatePresence>
          {phase === "logo" ? <LogoStage key="logo" /> : null}
        </AnimatePresence>

        {/* ——— Act II · the අ, written in light ——— */}
        {phase === "letter" ? <AkuraStage key="akura" /> : null}
      </motion.div>

      {/* Coral asterisk accent */}
      <motion.div
        className="absolute right-8 top-8 md:right-12 md:top-12"
        initial={{ scale: 0, opacity: 0, rotate: -90 }}
        animate={exiting ? { opacity: 0 } : { scale: 1, opacity: 1, rotate: 0 }}
        transition={
          exiting
            ? { duration: 0.3 }
            : { type: "spring", stiffness: 200, damping: 15, delay: 0.35 }
        }
      >
        <AsteriskMark className="animate-rotate-slow h-5 w-5 text-ember md:h-6 md:w-6" />
      </motion.div>

      {/* Hairline progress — fills with the story */}
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-ember/10">
        <motion.div
          className="h-full origin-left bg-ember"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 4.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}

/* ————— Act I · the studio badge springs onto stage ————— */

function LogoStage() {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      exit={{ y: -58, scale: 1.28, opacity: 0, filter: "blur(12px)" }}
      transition={{ duration: 0.5, ease: [0.5, 0, 0.75, 0] }}
    >
      {/* Ember halo breathing behind the badge */}
      <motion.div
        aria-hidden="true"
        className="absolute h-44 w-44 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,92,60,0.28) 0%, rgba(255,92,60,0.08) 55%, rgba(255,92,60,0) 72%)",
        }}
        animate={{ scale: [0.85, 1.1, 0.85], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Expanding sonar ring — the badge announces itself */}
      <motion.span
        aria-hidden="true"
        className="absolute h-40 w-40 rounded-full border border-ember/45"
        initial={{ scale: 0.55, opacity: 0 }}
        animate={{ scale: [0.55, 1.55], opacity: [0.75, 0] }}
        transition={{ duration: 1.5, times: [0, 1], ease: "easeOut", repeat: Infinity, repeatDelay: 0.4 }}
      />

      {/* The badge — drops in with a settle */}
      <motion.div
        className="relative rounded-full"
        initial={{ y: -110, rotate: -24, scale: 0.5, opacity: 0 }}
        animate={{ y: 0, rotate: 0, scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 185, damping: 15, delay: 0.18 }}
      >
        <img
          src="/logo-badge.png"
          alt=""
          width={96}
          height={96}
          className="h-24 w-24 rounded-full [filter:drop-shadow(0_14px_34px_rgba(255,92,60,0.28))] md:h-24 md:w-24"
        />
      </motion.div>

      {/* Studio label — letters settling into place */}
      <motion.p
        className="text-label mt-8 whitespace-nowrap text-mid-gray"
        initial={{ opacity: 0, letterSpacing: "0.6em", y: 10 }}
        animate={{ opacity: 1, letterSpacing: "0.24em", y: 0 }}
        transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
      >
        DESIGN PROSE STUDIO
      </motion.p>
    </motion.div>
  );
}

/* ————— Act II · the අ springs in, the pen circles it, the name lands ————— */

function AkuraStage() {
  return (
    <div className="absolute inset-0">
      {/* Warm sun blooming behind the letter */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[min(72vw,22rem)] w-[min(72vw,22rem)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,92,60,0.22) 0%, rgba(124,92,255,0.12) 45%, rgba(255,92,60,0) 70%)",
        }}
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <motion.div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,92,60,0.2) 0%, rgba(255,143,110,0.12) 45%, rgba(255,92,60,0) 70%)",
          }}
          animate={{ scale: [0.9, 1.08, 0.9], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </motion.div>

      {/* The අ — stamped to centre stage, then breathing */}
      <div className="absolute inset-0 grid place-items-center">
        <motion.div
          initial={{ scale: 0.22, rotate: -12, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 105, damping: 12.5, mass: 0.9 }}
        >
          <motion.div
            animate={{ scale: [1, 1.025, 1], rotate: [0, 1.1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 1.3 }}
            className="relative"
          >
            <span
              className="font-sinhala relative z-10 block whitespace-nowrap text-[clamp(6rem,22vw,12.5rem)] font-semibold leading-[1.12] text-ink [filter:drop-shadow(0_18px_44px_rgba(255,92,60,0.3))]"
            >
              අ
            </span>

            {/* Hand-drawn coral circle — the pen emphasises the letter */}
            <motion.svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute -left-[16%] -top-[10%] h-[120%] w-[132%] -rotate-3"
            >
              <motion.path
                d="M50,7 C75,8 93,26 92,50 C91,75 73,93 49,92 C25,91 7,73 8,49 C9,25 27,7 50,7"
                fill="none"
                stroke="#ff5c3c"
                strokeWidth={2.6}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{
                  pathLength: { duration: 0.75, delay: 0.5, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.15, delay: 0.5 },
                }}
              />
            </motion.svg>

            {/* Four-point spark that pops as the letter lands */}
            <motion.span
              aria-hidden="true"
              className="absolute -right-3 -top-2 h-2 w-2 rounded-full bg-goldenrod"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.6, 1], opacity: [0, 1, 0.85] }}
              transition={{ duration: 0.55, delay: 0.85, ease: "easeOut" }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Beneath the අ — underline, studio label, byline */}
      <motion.div
        className="absolute inset-x-0 flex flex-col items-center"
        style={{ top: "calc(50% + clamp(3.4rem, 12.5vw, 7rem))" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.4 }}
      >
        {/* Coral pen underline */}
        <svg viewBox="0 0 140 14" className="h-[14px] w-[190px] md:w-[210px]" fill="none">
          <motion.path
            d="M4 10 Q 28 3.5, 52 8.5 T 100 7.5 T 136 8.5"
            stroke="#ff5c3c"
            strokeWidth="5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.95, ease: "easeOut" }}
          />
        </svg>

        {/* Studio label — letters settling into place */}
        <motion.p
          className="text-label mt-6 whitespace-nowrap text-mid-gray"
          initial={{ opacity: 0, letterSpacing: "0.55em", y: 8 }}
          animate={{ opacity: 1, letterSpacing: "0.143em", y: 0 }}
          transition={{ duration: 0.75, delay: 1.1, ease: "easeOut" }}
        >
          Design Prose Studio
        </motion.p>

        {/* Author line — like the byline on a book cover */}
        <motion.div
          className="mt-4 flex items-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.35, ease: "easeOut" }}
        >
          <motion.span
            aria-hidden="true"
            className="h-px w-8 origin-right bg-silver"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 1.45, ease: "easeOut" }}
          />
          <p className="whitespace-nowrap text-[13px] leading-none tracking-[0.02em] text-mid-gray">
            By <span className="font-medium text-charcoal">Lakshitha Amarakoon</span>
          </p>
          <motion.span
            aria-hidden="true"
            className="h-px w-8 origin-left bg-silver"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 1.45, ease: "easeOut" }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
