"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";

/**
 * Ink cursor — a droplet of ember ink that points where the hand travels,
 * stretches with speed like ink dragged across paper, and circles the
 * pointer with a breathing organic blob over interactive elements.
 * Clicking leaves a splashing ink blot behind. Rendered only on
 * fine-pointer devices with motion enabled.
 */

const GLOW = "0 0 14px rgba(255,92,60,0.5)";

interface WhiskerSpec {
  size: number;
  stiffness: number;
  damping: number;
  opacity: number;
}

/** Two small ink drops trailing the nib — a calligraphy flourish. */
const WHISKERS: WhiskerSpec[] = [
  { size: 6.5, stiffness: 200, damping: 26, opacity: 0.4 },
  { size: 4, stiffness: 110, damping: 19, opacity: 0.18 },
];

function InkWhisker({
  x,
  y,
  spec,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  spec: WhiskerSpec;
}) {
  const sx = useSpring(x, { stiffness: spec.stiffness, damping: spec.damping, mass: 0.35 });
  const sy = useSpring(y, { stiffness: spec.stiffness, damping: spec.damping, mass: 0.35 });
  return (
    <motion.div
      aria-hidden="true"
      className="pietra-cursor pointer-events-none fixed inset-0 z-[94]"
      style={{ x: sx, y: sy }}
    >
      <span
        className="absolute block rotate-[-45deg] rounded-[50%_50%_50%_0] bg-ember"
        style={{
          width: spec.size,
          height: spec.size,
          opacity: spec.opacity,
          transform: "translate(-50%, -50%) rotate(-45deg)",
        }}
      />
    </motion.div>
  );
}

interface Splash {
  id: number;
  x: number;
  y: number;
}

export function Cursor() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [splashes, setSplashes] = useState<Splash[]>([]);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  /* Halo trails with a soft spring; the nib is nearly glued to the pointer. */
  const ringX = useSpring(x, { stiffness: 300, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 300, damping: 26, mass: 0.6 });
  const coreX = useSpring(x, { stiffness: 1500, damping: 75, mass: 0.12 });
  const coreY = useSpring(y, { stiffness: 1500, damping: 75, mass: 0.12 });

  /* Velocity → ink stretch. The nib elongates along the direction of travel. */
  const vx = useVelocity(x);
  const vy = useVelocity(y);
  const rawStretch = useTransform(
    [vx, vy],
    ([ax, ay]: number[]) => Math.min(Math.hypot(ax, ay) / 1500, 0.55)
  );
  const stretch = useSpring(rawStretch, { stiffness: 240, damping: 30, mass: 0.4 });
  const squashX = useTransform(stretch, (s) => 1 + s);
  const squashY = useTransform(stretch, (s) => 1 - s * 0.42);

  /* Nib rotation — accumulated with shortest-path so it never spins back. */
  const angle = useMotionValue(0);
  const smoothAngle = useSpring(angle, { stiffness: 480, damping: 45, mass: 0.3 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const mx = e.movementX ?? 0;
      const my = e.movementY ?? 0;
      if (Math.hypot(mx, my) > 5) {
        /* The nib's sharp corner rests at 135° — rotate it to face travel. */
        const target = (Math.atan2(my, mx) * 180) / Math.PI - 135;
        const cur = angle.get();
        const delta = ((target - cur + 540) % 360) - 180;
        angle.set(cur + delta);
      }

      const t = e.target as Element | null;
      setHovering(
        Boolean(
          t?.closest?.(
            "a, button, [role='button'], input, textarea, select, label, summary, [data-cursor]"
          )
        )
      );
    };
    const onDown = (e: MouseEvent) => {
      setPressed(true);
      setSplashes((ss) => [
        ...ss.slice(-3),
        { id: Date.now() + Math.random(), x: e.clientX, y: e.clientY },
      ]);
    };
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [reduce, x, y, angle]);

  if (reduce) return null;

  return (
    <>
      {/* Trailing ink drops */}
      {WHISKERS.map((spec, i) => (
        <InkWhisker key={i} x={x} y={y} spec={spec} />
      ))}

      {/* The nib — an ember ink droplet pointing into the stroke */}
      <motion.div
        aria-hidden="true"
        className="pietra-cursor pointer-events-none fixed inset-0 z-[95]"
        style={{ x: coreX, y: coreY }}
      >
        <motion.span
          className="absolute block"
          style={{ rotate: smoothAngle }}
          animate={{ opacity: visible ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <motion.span
            className="block rounded-[50%_50%_50%_0] bg-ember"
            style={{
              scaleX: squashX,
              scaleY: squashY,
              boxShadow: GLOW,
              marginLeft: "-50%",
              marginTop: "-50%",
            }}
            animate={{
              width: pressed ? 18 : hovering ? 13 : 16,
              height: pressed ? 24 : hovering ? 17 : 21,
            }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
          />
          {/* Goldenrod ember — the highlight inside the ink */}
          <motion.span
            className="absolute left-[30%] top-[24%] block rounded-full bg-goldenrod/80"
            animate={{
              width: pressed ? 4 : 3,
              height: pressed ? 4 : 3,
              opacity: visible ? 0.9 : 0,
            }}
            transition={{ duration: 0.2 }}
          />
        </motion.span>
      </motion.div>

      {/* Halo — an organic blob that breathes around interactive elements */}
      <motion.div
        aria-hidden="true"
        className="pietra-cursor pointer-events-none fixed inset-0 z-[93]"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="animate-blob absolute border-2 border-ember/70"
          animate={{
            marginLeft: "-50%",
            marginTop: "-50%",
            width: hovering ? 54 : 30,
            height: hovering ? 54 : 30,
            backgroundColor: hovering ? "rgba(255,92,60,0.10)" : "rgba(255,92,60,0)",
            borderColor: hovering ? "rgba(255,92,60,0.85)" : "rgba(255,92,60,0.35)",
            opacity: visible ? (hovering ? 1 : 0.4) : 0,
            rotate: hovering ? 14 : 0,
          }}
          transition={{ type: "spring", stiffness: 250, damping: 20 }}
        />
      </motion.div>

      {/* Ink splashes — blobs bursting where the pen presses down */}
      {splashes.map((s) => (
        <span
          key={s.id}
          aria-hidden="true"
          className="pietra-cursor pointer-events-none fixed z-[94]"
        >
          <span
            className="animate-ink-splash absolute block h-14 w-14 border-2 border-ember"
            style={{
              left: s.x - 28,
              top: s.y - 28,
              borderRadius: "58% 42% 55% 45% / 55% 48% 52% 45%",
            }}
            onAnimationEnd={() =>
              setSplashes((ss) => ss.filter((x2) => x2.id !== s.id))
            }
          />
          <span
            className="animate-ink-splash absolute block h-6 w-6 bg-goldenrod/70"
            style={{
              left: s.x - 12,
              top: s.y - 12,
              borderRadius: "42% 58% 38% 62% / 60% 42% 58% 40%",
              animationDuration: "0.5s",
            }}
            onAnimationEnd={() =>
              setSplashes((ss) => ss.filter((x2) => x2.id !== s.id))
            }
          />
        </span>
      ))}
    </>
  );
}
