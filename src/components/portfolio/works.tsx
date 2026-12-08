"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
} from "framer-motion";
import {
  ArrowUpRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { whatsappMessage, YOUTUBE_URL } from "./links";
import { ArrowLink, Parallax, Reveal } from "./primitives";
import { cn } from "@/lib/utils";

/* ————————————————— 01 · Motion Graphic Video ————————————————— */

/** Vertical motion reel — autoplays muted on scroll, custom Pietra chrome. */
function MotionVideo({ src, title }: { src: string; title: string }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const inView = useInView(wrapRef, { margin: "-40px" });
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView && playing) {
      v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  }, [inView, playing]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    v.currentTime = Math.min(
      Math.max(((e.clientX - rect.left) / rect.width) * v.duration, 0),
      v.duration
    );
  };

  return (
    <div ref={wrapRef} className="group relative mx-auto w-full max-w-[400px]">
      <div className="relative overflow-hidden rounded-[20px] bg-panel shadow-float ring-1 ring-white/5">
        <video
          ref={videoRef}
          src={src}
          className="block aspect-[9/16] w-full cursor-pointer object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          onClick={togglePlay}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress(v.currentTime / v.duration);
          }}
          aria-label={`${title} — motion graphic reel`}
        />

        {/* Center play button when paused */}
        <AnimatePresence>
          {!playing && (
            <motion.button
              type="button"
              onClick={togglePlay}
              className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-charcoal shadow-float backdrop-blur"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              aria-label="Play video"
            >
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Bottom chrome — scrub bar + controls */}
        <div
          className="absolute inset-x-0 bottom-0 cursor-pointer bg-gradient-to-t from-black/45 to-transparent px-4 pb-3.5 pt-10 opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100"
          onClick={seek}
        >
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/30">
            <div
              className="h-full rounded-full bg-ember"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-charcoal transition-transform duration-200 hover:scale-110"
              aria-label={playing ? "Pause video" : "Play video"}
            >
              {playing ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleMute();
              }}
              className={cn(
                "grid h-9 w-9 place-items-center rounded-full text-charcoal transition-all duration-200 hover:scale-110",
                muted ? "bg-ember text-white" : "bg-white/90"
              )}
              aria-label={muted ? "Unmute video" : "Mute video"}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Sound hint chip */}
      <AnimatePresence>
        {muted && playing && (
          <motion.button
            type="button"
            onClick={toggleMute}
            className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-caption font-semibold text-charcoal shadow-float backdrop-blur"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ delay: 0.6 }}
          >
            <Volume2 className="h-3.5 w-3.5 text-ember" />
            Sound on
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ————————————————— 02 · Graphic Designer ————————————————— */

interface Poster {
  src: string;
  title: string;
  note: string;
  alt: string;
  w: number;
  h: number;
}

const POSTERS: Poster[] = [
  {
    src: "/work/poster-avurudu.jpg",
    title: "Aluth Avurudda 2025",
    note: "Sinhala & Tamil New Year celebration",
    alt: "Aluth Avurudda 2025 poster — warm orange and gold gradient with a koel bird on an erabadu branch, a girl on a swing and flowing Sinhala script",
    w: 1200,
    h: 1697,
  },
  {
    src: "/work/poster-diwali.jpg",
    title: "Diwali Greetings",
    note: "Festival of Lights card",
    alt: "Happy Diwali greeting poster — glowing oil lamps on a warm brown mandala background with elegant serif typography",
    w: 1200,
    h: 1200,
  },
  {
    src: "/work/poster-maths.jpg",
    title: "O/L Maths Theory",
    note: "Tuition class campaign · Grades 6–11",
    alt: "O/L Mathematics theory class poster — bold pink and blue English typography with green Sinhala script and an alarm clock centre visual",
    w: 1200,
    h: 1553,
  },
  {
    src: "/work/poster-history-cine.jpg",
    title: "History Seminar",
    note: "Cinematic cut · O/L seminar campaign",
    alt: "O/L History seminar poster — moody photograph of a historic building under stormy skies with condensed HISTORY typography and 2025 blocks",
    w: 1200,
    h: 1553,
  },
  {
    src: "/work/poster-sinhala.jpg",
    title: "Sinhala Class 2025",
    note: "Table-calendar promo",
    alt: "Sinhala class 2025 promo poster — playful oversized Sinhala type layered over a classical statue in brown, white and yellow",
    w: 800,
    h: 1034,
  },
  {
    src: "/work/poster-history-typo.jpg",
    title: "History Seminar — Typographic",
    note: "Alternative art direction",
    alt: "History seminar poster — magenta and purple duotone David statue with orbiting text rings and oversized HISTORY typography",
    w: 1200,
    h: 1553,
  },
];

/** Masonry wall of poster samples with a full-screen lightbox viewer. */
function PosterGallery() {
  const [open, setOpen] = useState<number | null>(null);

  /* Keyboard navigation + scroll lock while the lightbox is open */
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight")
        setOpen((o) => (o === null ? o : (o + 1) % POSTERS.length));
      if (e.key === "ArrowLeft")
        setOpen((o) =>
          o === null ? o : (o - 1 + POSTERS.length) % POSTERS.length
        );
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const poster = open === null ? null : POSTERS[open];

  return (
    <>
      <div className="columns-2 gap-4 md:columns-3 md:gap-5">
        {POSTERS.map((p, i) => (
          <Reveal
            key={p.src}
            delay={0.06 * (i % 3)}
            className="mb-4 break-inside-avoid md:mb-5"
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded-[16px] shadow-float transition-all duration-300 hover:-translate-y-1.5"
              aria-label={`Open ${p.title} poster full size`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              {/* Hover caption */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <span className="text-left">
                  <span className="text-nav-label block font-semibold text-white">
                    {p.title}
                  </span>
                  <span className="text-caption block text-white/80">
                    {p.note}
                  </span>
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/90 text-charcoal">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {poster && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${poster.title} poster viewer`}
          >
            <motion.button
              type="button"
              className="absolute inset-0 cursor-zoom-out bg-black/75 backdrop-blur-sm"
              onClick={() => setOpen(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-label="Close poster viewer"
            />

            <motion.figure
              key={poster.src}
              className="relative z-10 flex max-h-full flex-col items-center"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
            >
              <Image
                src={poster.src}
                alt={poster.alt}
                width={poster.w}
                height={poster.h}
                className="h-auto max-h-[78vh] w-auto rounded-xl shadow-2xl"
                priority
              />
              <figcaption className="mt-4 flex items-center gap-3 text-center">
                <span className="text-nav-label font-semibold text-white">
                  {poster.title}
                </span>
                <span className="h-1 w-1 rounded-full bg-white/50" />
                <span className="text-caption text-white/75">{poster.note}</span>
              </figcaption>
            </motion.figure>

            {/* Counter */}
            <p className="absolute left-1/2 top-5 z-10 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-caption font-semibold tracking-[0.14em] text-white backdrop-blur">
              {String((open ?? 0) + 1).padStart(2, "0")} /{" "}
              {String(POSTERS.length).padStart(2, "0")}
            </p>

            {/* Close */}
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-all duration-200 hover:scale-110 hover:bg-white/20"
              aria-label="Close poster viewer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Prev / Next */}
            <button
              type="button"
              onClick={() =>
                setOpen((o) =>
                  o === null ? o : (o - 1 + POSTERS.length) % POSTERS.length
                )
              }
              className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-all duration-200 hover:scale-110 hover:bg-white/20 md:left-6"
              aria-label="Previous poster"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setOpen((o) => (o === null ? o : (o + 1) % POSTERS.length))
              }
              className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-all duration-200 hover:scale-110 hover:bg-white/20 md:right-6"
              aria-label="Next poster"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ————————————————— 04 · YouTube channel preview ————————————————— */

const FEATURED_VIDEO_ID = "yC8Ag1q8LvQ";
const FEATURED_WATCH_URL = "https://www.youtube.com/watch?v=yC8Ag1q8LvQ&t=26s";

/** The real thing — the channel's featured video embedded in place: a poster
    facade on first paint, the genuine YouTube player once it is pressed. */
function YouTubePreview() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Ember halo breathing behind the card */}
      <div
        aria-hidden="true"
        className="absolute -inset-5 -z-10 rounded-[32px] opacity-70 blur-2xl"
        style={{
          background:
            "radial-gradient(60% 60% at 70% 20%, rgba(255,92,60,0.16) 0%, rgba(200,58,214,0.08) 55%, rgba(255,92,60,0) 75%)",
        }}
      />

      <div className="overflow-hidden rounded-[24px] border border-ash bg-panel shadow-float">
        {/* Channel row — avatar, name, subscribe */}
        <div className="flex items-center gap-4 px-5 pb-4 pt-5">
          <Image
            src="/logo-badge.png"
            alt="Design Prose Studio channel avatar"
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 rounded-full ring-2 ring-ember/50"
          />
          <div className="min-w-0 flex-1">
            <p className="text-nav-label truncate font-semibold text-ink">
              Design Prose Studio
            </p>
            <p className="text-caption mt-0.5 text-mid-gray">
              @DesignProseStudio · Sinhala &amp; English
            </p>
          </div>
          <motion.a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#ff1d1d] px-4 py-2 text-caption font-bold text-white shadow-pressed transition-colors duration-300 hover:bg-[#ff3535]"
          >
            <Bell className="h-3.5 w-3.5" aria-hidden="true" />
            Subscribe
          </motion.a>
        </div>

        {/* Featured film — the real video, playing right here */}
        <div className="px-5 pb-5">
          <div className="relative overflow-hidden rounded-[16px] border border-ash/70 bg-canvas">
            <AnimatePresence initial={false} mode="wait">
              {playing ? (
                <motion.div
                  key="player"
                  className="relative aspect-[16/9]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${FEATURED_VIDEO_ID}?autoplay=1&start=26&rel=0`}
                    title="Online Typing Jobs වලින් ඇත්තටම සල්ලි හොයන්න පුළුවන්ද? — Design Prose Studio"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </motion.div>
              ) : (
                <motion.button
                  key="facade"
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="group relative block aspect-[16/9] w-full cursor-pointer text-left"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  aria-label="Play the featured video — Online Typing Jobs, from the Design Prose Studio channel"
                >
                  <Image
                    src="/work/yt-featured.jpg"
                    alt="Featured video still — Online Typing Jobs, from the Design Prose Studio channel"
                    fill
                    sizes="(max-width: 640px) 100vw, 560px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-black/15"
                  />
                  {/* Play — YouTube red with a breathing ring */}
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 -m-3 rounded-full bg-[#ff1d1d]/35"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <span className="relative grid h-16 w-16 place-items-center rounded-full bg-[#ff1d1d] text-white shadow-float transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                  {/* Featured chip */}
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-caption font-semibold text-white backdrop-blur-sm">
                    <motion.span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#ff4a4a]"
                      animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    Featured on the channel
                  </span>
                  <span className="text-caption absolute bottom-3 right-4 font-medium text-white/85">
                    Press play — starts at 00:26
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Real title, linking to the exact moment */}
          <a
            href={FEATURED_WATCH_URL}
            target="_blank"
            rel="noreferrer"
            className="group mt-4 flex items-start justify-between gap-3"
          >
            <span className="min-w-0">
              <span className="text-nav-label block font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-ember">
                Online Typing Jobs වලින් ඇත්තටම සල්ලි හොයන්න පුළුවන්ද?
              </span>
              <span className="text-caption mt-1 block text-mid-gray">
                Ikman.lk Jobs &amp; Real Platforms — the latest upload, straight
                from the channel
              </span>
            </span>
            <ArrowUpRight
              className="mt-1 h-4 w-4 shrink-0 text-ember transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ————— Ghost chapter numeral — drifts behind each work block ————— */

function GhostIndex({ n, side }: { n: string; side: "left" | "right" }) {
  return (
    <Parallax
      amplitude={44}
      className={`pointer-events-none absolute -top-16 hidden select-none md:block ${
        side === "left" ? "-left-8" : "-right-6"
      }`}
    >
      <span
        aria-hidden="true"
        className="font-display block text-[clamp(7rem,16vw,12rem)] font-bold leading-none tracking-[-0.05em] text-ink/[0.05]"
      >
        {n}
      </span>
    </Parallax>
  );
}

/* ————————————————— Section ————————————————— */

export function Works() {
  return (
    <section id="work" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-grid">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-label text-ember">Selected Work</p>
            <Parallax amplitude={22}>
              <h2 className="text-heading-xl mt-6 text-ink">
                Stories worth
                <br />
                showing.
              </h2>
            </Parallax>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-body max-w-[520px] text-mid-gray lg:ml-auto">
              Four crafts, one signature — a motion reel that moves people, a
              poster wall that stops the scroll, an app concept that feels
              alive under the thumb, and a YouTube channel where every story
              is told out loud. Real work for real audiences, sketched,
              designed and shipped from Colombo.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col gap-24 md:mt-28 md:gap-32">
          {/* ——— 01 · Motion Graphic Video ——— */}
          <Reveal>
            <article className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <GhostIndex n="01" side="left" />

              <Parallax amplitude={16} className="lg:col-span-5">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                >
                  <MotionVideo
                    src="/work/motion-graphic.mp4"
                    title="Motion Graphic Video"
                  />
                </motion.div>
              </Parallax>

              <div className="lg:col-span-7">
                <div className="flex items-center gap-4">
                  <span className="text-tag grad-verdant inline-flex items-center rounded-full px-3.5 py-2 text-white">
                    Motion Design
                  </span>
                  <span className="text-caption text-mid-gray">
                    01 · 2025
                  </span>
                </div>
                <h3 className="text-heading-sm mt-6 text-ink">
                  Motion Graphic Video
                </h3>
                <p className="text-body mt-5 max-w-[520px] text-mid-gray">
                  Thirty-six seconds in a vertical frame — kinetic type, cuts
                  locked to the beat and a story that lands before the thumb
                  moves on. Every frame is written, animated, edited and
                  colour-treated end to end. Press play — sound on.
                </p>
                <p className="text-caption mt-6 text-slate/70">
                  After Effects&nbsp;&nbsp;·&nbsp;&nbsp;Premiere
                  Pro&nbsp;&nbsp;·&nbsp;&nbsp;CapCut
                </p>
                <div className="mt-9">
                  <ArrowLink
                    href={whatsappMessage(
                      "Hi Lakshitha! I saw your motion graphic reel — I'd love a video like this for my brand."
                    )}
                    external
                  >
                    Ask about this project
                  </ArrowLink>
                </div>
              </div>
            </article>
          </Reveal>

          {/* ——— 02 · Graphic Designer ——— */}
          <Reveal>
            <article className="relative">
              <GhostIndex n="02" side="right" />

              <div className="grid items-end gap-10 lg:grid-cols-2">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="text-tag grad-sunrise inline-flex items-center rounded-full px-3.5 py-2 text-white">
                      Graphic Design
                    </span>
                    <span className="text-caption text-mid-gray">
                      02 · 2024–25
                    </span>
                  </div>
                  <h3 className="text-heading-sm mt-6 text-ink">
                    Graphic Designer
                  </h3>
                </div>
                <div>
                  <p className="text-body max-w-[520px] text-mid-gray lg:ml-auto">
                    A wall of recent posters — Aluth Avurudda celebrations, O/L
                    seminar campaigns, festival greetings and class promos.
                    Sinhala and English sharing one layout, every piece built to
                    stop a scrolling thumb and survive the printer. Tap any
                    sample to view it full size.
                  </p>
                  <p className="text-caption mt-6 text-slate/70 lg:text-right">
                    Poster Design&nbsp;&nbsp;·&nbsp;&nbsp;Typography&nbsp;&nbsp;·&nbsp;&nbsp;Print
                    &amp; Social
                  </p>
                  <div className="mt-9 lg:text-right">
                    <ArrowLink
                      href={whatsappMessage(
                        "Hi Lakshitha! I saw your poster designs — I'd love one for my class/event."
                      )}
                      external
                    >
                      Commission a poster
                    </ArrowLink>
                  </div>
                </div>
              </div>

              <div className="mt-14 md:mt-16">
                <Parallax amplitude={12}>
                  <PosterGallery />
                </Parallax>
              </div>
            </article>
          </Reveal>

          {/* ——— 03 · UI/UX Designer ——— */}
          <Reveal>
            <article className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <GhostIndex n="03" side="right" />

              <div className="order-2 lg:order-1 lg:col-span-7">
                <div className="flex items-center gap-4">
                  <span className="text-tag grad-royal inline-flex items-center rounded-full px-3.5 py-2 text-white">
                    UI/UX Design
                  </span>
                  <span className="text-caption text-mid-gray">
                    03 · 2025
                  </span>
                </div>
                <h3 className="text-heading-sm mt-6 text-ink">
                  Food Delivery App — UI/UX Concept
                </h3>
                <p className="text-body mt-5 max-w-[520px] text-mid-gray">
                  Ten seconds inside a food-ordering concept, dressed in soft
                  pink and set on an iPhone mockup — the home screen scrolls
                  past a location bar, category chips for ramen, sushi and
                  rolls, a 50%-off promo banner and a two-column menu with
                  prices and star ratings. Designed screen-by-screen in Figma,
                  then animated so the concept feels like a working app in
                  your hand — every radius, spacing and tap target tuned for
                  thumbs.
                </p>
                <p className="text-caption mt-6 text-slate/70">
                  Figma&nbsp;&nbsp;·&nbsp;&nbsp;UI Design&nbsp;&nbsp;·&nbsp;&nbsp;Prototyping
                </p>
                <div className="mt-9">
                  <ArrowLink
                    href={whatsappMessage(
                      "Hi Lakshitha! I saw your food delivery app UI concept — I'd love a UI/UX design for my app."
                    )}
                    external
                  >
                    Ask about this project
                  </ArrowLink>
                </div>
              </div>

              <Parallax amplitude={-16} className="order-1 lg:order-2 lg:col-span-5">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                >
                  <MotionVideo
                    src="/work/uiux-showcase.mp4"
                    title="Food Delivery App UI"
                  />
                </motion.div>
              </Parallax>
            </article>
          </Reveal>

          {/* ——— 04 · Content Creator — YouTube ——— */}
          <Reveal>
            <article className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <GhostIndex n="04" side="left" />

              <Parallax amplitude={-20} className="lg:col-span-6">
                <YouTubePreview />
              </Parallax>

              <div className="lg:col-span-6">
                <div className="flex items-center gap-4">
                  <span className="text-tag grad-magenta inline-flex items-center rounded-full px-3.5 py-2 text-white">
                    Content Creation · YouTube
                  </span>
                  <span className="text-caption text-mid-gray">
                    04 · Now
                  </span>
                </div>
                <h3 className="text-heading-sm mt-6 text-ink">
                  Content Creator — the story, told out loud
                </h3>
                <p className="text-body mt-5 max-w-[560px] text-mid-gray">
                  The studio&apos;s open notebook. On the Design Prose Studio
                  channel, every project is retold the way it happened —
                  Avurudda posters built from the first brush stroke, seminar
                  campaigns broken down cut by cut, and editing workflows in
                  Premiere Pro and After Effects explained the way I wish
                  someone had shown me. Scripted, shot and edited in-house,
                  so the story stays as sharp as the design.
                </p>
                <p className="text-body mt-4 max-w-[560px] text-slate">
                  Press play, stay a while — and subscribe to read the next
                  chapter before it lands anywhere else.
                </p>
                <p className="text-caption mt-6 text-slate/70">
                  Video Editing&nbsp;&nbsp;·&nbsp;&nbsp;Storytelling&nbsp;&nbsp;·&nbsp;&nbsp;Community
                </p>
                <div className="mt-9">
                  <ArrowLink href={YOUTUBE_URL} external>
                    Watch on YouTube
                  </ArrowLink>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
