import { AsteriskMark } from "./tool-data";

const MOTES = [
  { left: "6%", top: "18%", size: 14, cls: "text-ember/35", delay: "-3s", dur: "float 7s" },
  { left: "16%", top: "64%", size: 10, cls: "text-royal/30", delay: "-6s", dur: "float 9s" },
  { left: "86%", top: "30%", size: 12, cls: "text-magenta/30", delay: "-2s", dur: "float 8s" },
  { left: "92%", top: "72%", size: 9, cls: "text-goldenrod/50", delay: "-5s", dur: "float 10s" },
  { left: "45%", top: "88%", size: 11, cls: "text-verdant/30", delay: "-8s", dur: "float 11s" },
  { left: "70%", top: "8%", size: 9, cls: "text-sky/30", delay: "-4s", dur: "float 9s" },
];

/**
 * Decorative ambient layer — soft warm bokeh blobs and drifting asterisk
 * motes behind the whole page. Pure CSS, honours reduced motion.
 */
export function AmbientField() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="animate-drift absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-ember/10 blur-3xl"
      />
      <div
        className="animate-drift absolute -right-48 top-2/3 h-[28rem] w-[28rem] rounded-full bg-royal/10 blur-3xl"
        style={{ animationDelay: "-11s" }}
      />
      <div
        className="animate-drift absolute left-1/2 top-[6%] h-80 w-80 -translate-x-1/2 rounded-full bg-goldenrod/10 blur-3xl"
        style={{ animationDelay: "-6s" }}
      />
      {MOTES.map((m, i) => (
        <span
          key={i}
          className="animate-float absolute"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            animationDelay: m.delay,
            animationDuration: m.dur,
          }}
        >
          <AsteriskMark className={`h-full w-full ${m.cls}`} />
        </span>
      ))}
    </div>
  );
}
