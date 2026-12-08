"use client";

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/* ————— Magnetic hover wrapper: element gently follows the cursor ————— */

export function Magnetic({
  children,
  className,
  strength = 0.25,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className={cn("inline-block", className)}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

/* ————— Shared button shell ————— */

interface ButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}

function Shell({
  href,
  children,
  className,
  external,
  inner,
}: ButtonProps & { inner: ReactNode }) {
  const cls = cn("group relative inline-flex items-center justify-center", className);

  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/**
 * The sole filled CTA — Ember Coral, 8px radius, 12px 20px padding.
 * One primary action per view.
 */
export function CoralButton({ href, children, className, external }: ButtonProps) {
  return (
    <Shell
      href={href}
      external={external}
      className={className}
      inner={
        <motion.span
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-ember px-6 py-3 text-nav-label text-white shadow-pressed transition-colors duration-300 hover:bg-ember-deep"
        >
          {children}
        </motion.span>
      }
    />
  );
}

/**
 * Secondary action — outlined ghost, 1px charcoal border.
 */
export function GhostButton({ href, children, className, external }: ButtonProps) {
  return (
    <Shell
      href={href}
      external={external}
      className={className}
      inner={
        <motion.span
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-charcoal bg-transparent px-6 py-3 text-nav-label text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-white"
        >
          {children}
        </motion.span>
      }
    />
  );
}

/**
 * Coral text link with sliding arrow.
 */
export function ArrowLink({
  href,
  children,
  className,
  external,
}: ButtonProps) {
  const inner = (
    <span
      className={cn(
        "group inline-flex items-center gap-1.5 text-nav-label font-semibold text-ember",
        className
      )}
    >
      <span className="underline-offset-4 group-hover:underline">{children}</span>
      <span
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-1.5"
      >
        &rarr;
      </span>
    </span>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="inline-flex">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className="inline-flex">
      {inner}
    </Link>
  );
}

/* ————— Reveal — scroll-triggered entrance ————— */

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
  once?: boolean;
  style?: CSSProperties;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
  scale = 1,
  once = true,
  style,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={style}
      initial={
        reduce
          ? { opacity: 0, y: 0, scale: 1 }
          : { opacity: 0, y, scale, filter: "blur(8px)" }
      }
      whileInView={
        reduce
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
      }
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ————— Animated words — headline word-by-word entrance ————— */

export function AnimatedWords({
  text,
  className,
  wordClassName,
  highlightIndex,
  highlightClassName,
  delay = 0,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  /** index of the word rendered in the accent color */
  highlightIndex?: number;
  highlightClassName?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <span className={cn("inline", className)}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={cn(
              "inline-block",
              wordClassName,
              i === highlightIndex && highlightClassName
            )}
            initial={reduce ? undefined : { y: "110%", rotate: 4 }}
            animate={reduce ? undefined : { y: 0, rotate: 0 }}
            transition={{
              duration: 0.85,
              delay: delay + i * 0.075,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ————— Parallax — scroll-linked drift that eases with the page ————— */

/**
 * Content drifts vertically as the visitor scrolls through it — a soft,
 * spring-smoothed counter-motion that makes long sections feel layered
 * and alive without ever detaching from the flow.
 */
export function Parallax({
  children,
  className,
  amplitude = 24,
  style,
}: {
  children: ReactNode;
  className?: string;
  /** px travelled across the section's pass through the viewport */
  amplitude?: number;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.5,
  });
  const y = useTransform(smooth, [0, 1], [amplitude, -amplitude]);

  if (reduce) {
    return (
      <div ref={ref} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div ref={ref} className={className} style={{ ...style, y }}>
      {children}
    </motion.div>
  );
}
