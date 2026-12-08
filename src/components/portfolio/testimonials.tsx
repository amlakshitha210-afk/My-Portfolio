"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  LockKeyhole,
  Send,
  Star,
  Trash2,
  User,
  UserPlus,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Parallax, Reveal } from "./primitives";
import { TOOLS } from "./tool-data";
import { AuthModal } from "./auth-modal";
import { useAuth } from "@/lib/auth-store";
import { cn } from "@/lib/utils";

/* ————————————————— Review shape ————————————————— */

interface Review {
  id: string;
  name: string;
  role: string | null;
  rating: number;
  text: string;
  tools: string | null;
  featured: boolean;
  createdAt: string;
}

/** Bundled mirror of the database seed — the wall never flashes empty. */
const SEED: Review[] = [
  {
    id: "seed-eranga",
    name: "Eranga De Silva",
    role: "Sinhala Teacher",
    rating: 4.6,
    text: "My Sinhala class posters finally look the way our language deserves — clean, proud and impossible to ignore. Parents screenshot them and ask who designed them.",
    tools: "adobephotoshop,adobeillustrator,adobepremierepro,capcut",
    featured: true,
    createdAt: new Date(Date.now() - 26 * 86_400_000).toISOString(),
  },
  {
    id: "seed-dhanushka",
    name: "Dhanushka Herath",
    role: "Com.Maths Teacher & Lecturer",
    rating: 4.8,
    text: "The seminar campaign he built for my Combined Maths class filled every seat. The motion intro alone makes students sit up before I say a single word.",
    tools: "adobeaftereffects,adobepremierepro,adobephotoshop,adobeillustrator",
    featured: true,
    createdAt: new Date(Date.now() - 18 * 86_400_000).toISOString(),
  },
  {
    id: "seed-disna",
    name: "Disna Karunarathna",
    role: "Maths Teacher",
    rating: 4.7,
    text: "I send him one rough idea on WhatsApp and get back a poster that looks like it belongs on a billboard. Fast, tidy, and always on deadline.",
    tools: "adobephotoshop,adobeillustrator,adobeaftereffects,figma",
    featured: true,
    createdAt: new Date(Date.now() - 9 * 86_400_000).toISOString(),
  },
];

/** Featured teachers first, then visitor notes newest-first. */
function sortReviews(list: Review[]): Review[] {
  return [...list].sort((a, b) =>
    a.featured !== b.featured
      ? a.featured
        ? -1
        : 1
      : +new Date(b.createdAt) - +new Date(a.createdAt)
  );
}

/** Merges the server wall with any optimistic notes still in flight. */
function reconcile(prev: Review[], server: Review[]): Review[] {
  const seen = new Set(server.map((r) => `${r.name}|${r.text}`));
  const temps = prev.filter(
    (r) => r.id.startsWith("tmp-") && !seen.has(`${r.name}|${r.text}`)
  );
  return sortReviews([...temps, ...server]);
}

/* ————————————————— Stars ————————————————— */

/** Read-only star row with partial fill for decimal ratings. */
function StarRow({ rating, size = "h-3.5 w-3.5" }: { rating: number; size?: string }) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  const row = (filled: boolean) => (
    <span className="inline-flex gap-[3px]" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            size,
            filled ? "fill-goldenrod text-goldenrod" : "fill-transparent text-silver"
          )}
          strokeWidth={1.6}
        />
      ))}
    </span>
  );
  return (
    <span
      className="relative inline-block align-middle"
      role="img"
      aria-label={`Rated ${rating.toFixed(1)} out of 5 stars`}
    >
      {row(false)}
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${pct}%` }}>
        {row(true)}
      </span>
    </span>
  );
}

/** Interactive five-star picker — hover preview, springy pop, keyboard-friendly. */
function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div
      className="flex items-center gap-1.5"
      role="radiogroup"
      aria-label="Rate my work out of five stars"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <motion.button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} of 5 stars`}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          onFocus={() => setHover(n)}
          onBlur={() => setHover(0)}
          onClick={() => onChange(n)}
          whileHover={{ scale: 1.24, rotate: -10, y: -3 }}
          whileTap={{ scale: 0.72, rotate: 8 }}
          transition={{ type: "spring", stiffness: 420, damping: 12 }}
          className="grid h-11 w-11 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ember/60"
        >
          <Star
            className={cn(
              "h-7 w-7 transition-colors duration-150",
              n <= shown
                ? "fill-goldenrod text-goldenrod"
                : "fill-transparent text-silver"
            )}
            strokeWidth={1.5}
          />
        </motion.button>
      ))}
    </div>
  );
}

/* ————————————————— Tool chips (the software behind each project) ————————————————— */

function ToolChips({ slugs }: { slugs: string[] }) {
  return (
    <div className="flex items-center gap-2.5" aria-label="Tools used for this project">
      {slugs.map((slug, i) => {
        const tool = TOOLS.find((t) => t.slug === slug);
        if (!tool) return null;
        return (
          <motion.span
            key={slug}
            title={tool.name}
            initial={{ scale: 0, rotate: -18, opacity: 0 }}
            whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              type: "spring",
              stiffness: 340,
              damping: 13,
              delay: 0.25 + i * 0.12,
            }}
            whileHover={{ scale: 1.28, rotate: -9, y: -4 }}
            className="relative drop-shadow-sm"
          >
            <span
              aria-hidden="true"
              className="animate-glow-pulse absolute inset-0 -z-10 rounded-[8px] blur-md"
              style={{
                backgroundColor: tool.brand,
                animationDelay: `${-(i * 0.55)}s`,
              }}
            />
            <span
              className="animate-float-icon block"
              style={{
                animationDelay: `${-(i * 0.45)}s`,
                animationDuration: `${2.9 + i * 0.28}s`,
              }}
            >
              <tool.Tile className="h-7 w-7 rounded-[6px]" />
            </span>
          </motion.span>
        );
      })}
    </div>
  );
}

/* ————————————————— Review card ————————————————— */

function ReviewCard({
  review,
  index,
  fresh,
  span,
  canDelete,
  onDelete,
}: {
  review: Review;
  index: number;
  fresh: boolean;
  /** stretches the final note across two columns so the bento stays square */
  span?: boolean;
  /** admin-only: shows the remove control */
  canDelete?: boolean;
  onDelete?: (id: string) => Promise<void> | void;
}) {
  const slugs =
    review.tools
      ?.split(",")
      .map((s) => s.trim())
      .filter(Boolean) ?? [];
  const [confirming, setConfirming] = useState(false);
  const [removing, setRemoving] = useState(false);

  return (
    <motion.figure
      layout
      initial={fresh ? { opacity: 0, scale: 0.86, y: 26, rotate: -2 } : { opacity: 0, y: 30 }}
      {...(fresh
        ? { animate: { opacity: 1, scale: 1, y: 0, rotate: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: "-40px" },
          })}
      transition={
        fresh
          ? { type: "spring", stiffness: 240, damping: 19 }
          : { duration: 0.7, delay: 0.06 * (index % 3), ease: [0.22, 1, 0.36, 1] }
      }
      whileHover={{ y: -8, rotate: -0.5 }}
      className={cn(
        "flex h-full flex-col rounded-2xl border bg-panel p-7 shadow-card transition-shadow duration-500 hover:shadow-float",
        fresh ? "border-ember/40" : "border-ash",
        span && "md:col-span-2"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span aria-hidden="true" className="text-[40px] leading-none text-ember">
          &ldquo;
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-ash bg-cream px-3 py-1.5">
            <StarRow rating={review.rating} size="h-3 w-3" />
            <span className="text-caption font-bold tracking-[0.02em] text-ink">
              {review.rating.toFixed(1)}
            </span>
          </span>
          {canDelete ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={async () => {
                if (!confirming) {
                  setConfirming(true);
                  window.setTimeout(() => setConfirming(false), 3200);
                  return;
                }
                setRemoving(true);
                try {
                  await onDelete?.(review.id);
                } finally {
                  setRemoving(false);
                  setConfirming(false);
                }
              }}
              aria-label={
                confirming
                  ? `Tap again to permanently remove the note by ${review.name}`
                  : `Remove the note by ${review.name}`
              }
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 py-1.5 text-caption font-semibold transition-colors duration-300",
                confirming
                  ? "bg-ember text-white shadow-pressed"
                  : "border border-ash bg-cream text-mid-gray hover:text-ember"
              )}
            >
              {removing ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {confirming ? "Tap again" : "Remove"}
            </motion.button>
          ) : null}
        </span>
      </div>

      <blockquote className="mt-3 flex-1 text-[16px] leading-relaxed tracking-[-0.01em] text-slate">
        {review.text}
      </blockquote>

      {slugs.length > 0 ? (
        <div className="mt-6 border-t border-ash pt-5">
          <p className="text-caption mb-3 font-medium uppercase tracking-[0.14em] text-mid-gray">
            Crafted with
          </p>
          <ToolChips slugs={slugs} />
        </div>
      ) : null}

      <figcaption className="mt-6">
        <p className="text-nav-label font-semibold text-ink">{review.name}</p>
        <p className="text-caption mt-1.5 text-mid-gray">
          {review.role ?? "Site visitor"}
        </p>
      </figcaption>
    </motion.figure>
  );
}

/* ————————————————— The form — "Describe your next project" ————————————————— */

/**
 * Signed-in members only. The note always carries the account name from the
 * server session — there is no free-text name field, so nobody can post under
 * somebody else's name.
 */
function ReviewForm({
  onOptimistic,
  onConfirm,
  onFail,
}: {
  onOptimistic: (r: Review) => void;
  onConfirm: (tempId: string, real: Review) => void;
  onFail: (tempId: string) => void;
}) {
  const user = useAuth((s) => s.user);
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  function fail(msg: string) {
    setError(msg);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (rating < 1) return fail("Pick a star rating first — it takes a second.");
    if (text.trim().length < 4) return fail("Write a few words — they matter here.");

    setStatus("sending");
    setError(null);

    const tempId = `tmp-${Date.now()}`;
    const optimistic: Review = {
      id: tempId,
      name: user?.name ?? "Guest",
      role: user?.role === "ADMIN" ? "Design Prose Studio" : null,
      rating,
      text: text.trim().slice(0, 300),
      tools: null,
      featured: false,
      createdAt: new Date().toISOString(),
    };
    onOptimistic(optimistic);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: optimistic.rating,
          text: optimistic.text,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Could not post your note.");
      }
      const data = (await res.json()) as { review: Review };
      onConfirm(tempId, data.review);
      setStatus("done");
      setText("");
      setRating(0);
      window.setTimeout(() => setStatus("idle"), 3600);
    } catch (err) {
      onFail(tempId);
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong — try again.");
    }
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      layout
      noValidate
      className="flex h-full flex-col rounded-2xl border border-ember/25 bg-butter p-7 shadow-card"
    >
      <p className="text-label text-ember">Describe your next project</p>
      <h3 className="text-heading-xs mt-3 text-ink">Rate the work. Sketch the idea.</h3>
      <p className="text-caption mt-2 leading-relaxed text-mid-gray">
        Five stars and a few words — your note joins this wall the moment you
        post it.
      </p>

      <div className="mt-4">
        <StarPicker
          value={rating}
          onChange={(v) => {
            setRating(v);
            if (error) setError(null);
          }}
        />
        <p className="text-caption mt-1.5 pl-1 text-mid-gray">
          {rating > 0 ? `${rating}.0 / 5 — thank you.` : "Tap the stars to rate"}
        </p>
      </div>

      <label htmlFor="rv-text" className="sr-only">
        Your review or project idea
      </label>
      <textarea
        id="rv-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        maxLength={300}
        placeholder='Describe your next project — or leave a kind word… e.g. "a brand that feels like sunrise"'
        className="mt-4 w-full resize-none rounded-xl border border-ash bg-canvas/60 px-4 py-3 text-body-sm text-ink transition placeholder:text-mid-gray focus:border-ember/50 focus:outline-none focus:ring-2 focus:ring-ember/20"
      />

      {error ? (
        <p role="alert" className="mt-3 text-caption leading-relaxed text-ember">
          {error}
        </p>
      ) : null}

      <div className="flex-1" aria-hidden="true" />

      <motion.button
        type="submit"
        disabled={status === "sending"}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
        className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-ember px-6 py-3 text-nav-label text-white shadow-pressed transition-colors duration-300 hover:bg-ember-deep disabled:opacity-60"
      >
        {status === "sending" ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        {status === "sending" ? "Posting…" : status === "done" ? "Posted" : "Post it"}
      </motion.button>

      <p className="text-caption mt-3 flex items-center justify-center gap-1.5 text-mid-gray">
        <User className="h-3.5 w-3.5" aria-hidden="true" />
        Posting as&nbsp;
        <span className="font-semibold text-ink">{user?.name ?? "Guest"}</span>
      </p>

      <AnimatePresence>
        {status === "done" ? (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex items-center gap-1.5 text-caption text-sage"
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Live on the wall — thank you!
          </motion.p>
        ) : null}
      </AnimatePresence>
    </motion.form>
  );
}

/* ————————————————— Signed-out gate — commenting needs an account ———————— */

function SignInGate() {
  const openModal = useAuth((s) => s.openModal);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-ember/25 bg-butter p-7 shadow-card">
      <p className="text-label text-ember">Describe your next project</p>
      <h3 className="text-heading-xs mt-3 text-ink">
        Kind words, from verified faces.
      </h3>
      <p className="text-caption mt-2 leading-relaxed text-mid-gray">
        Only signed-in visitors can rate the work and post notes here — that
        keeps this wall honest. One quick account and yours joins it too.
      </p>

      <div className="flex-1" aria-hidden="true" />

      <div className="mt-6 flex flex-wrap gap-3">
        <motion.button
          type="button"
          onClick={() => openModal("signin")}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-ember px-5 py-3 text-nav-label text-white shadow-pressed transition-colors duration-300 hover:bg-ember-deep"
        >
          <LockKeyhole className="h-4 w-4" aria-hidden="true" />
          Sign in
        </motion.button>
        <motion.button
          type="button"
          onClick={() => openModal("signup")}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-ink/20 bg-canvas/60 px-5 py-3 text-nav-label text-ink transition-colors duration-300 hover:border-ember/60 hover:text-ember"
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          Create account
        </motion.button>
      </div>

      <p className="text-caption mt-4 text-center text-mid-gray">
        Your note will carry your account name — no fakes on this wall.
      </p>
    </div>
  );
}

/** Gentle placeholder while the session lookup is in flight. */
function SessionPending() {
  return (
    <div
      className="flex h-full flex-col rounded-2xl border border-ember/25 bg-butter p-7 shadow-card"
      aria-live="polite"
    >
      <p className="text-label text-ember">Describe your next project</p>
      <div className="mt-6 flex items-center gap-2.5 text-mid-gray">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        <p className="text-caption">Checking your session…</p>
      </div>
      <div className="flex-1" aria-hidden="true" />
    </div>
  );
}

/* ————————————————— Section ————————————————— */

export function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>(SEED);
  const [freshId, setFreshId] = useState<string | null>(null);

  const user = useAuth((s) => s.user);
  const ready = useAuth((s) => s.ready);
  const isAdmin = user?.role === "ADMIN";

  /* Admin-only moderation — pulls the note straight off the wall. */
  const removeReview = useCallback(async (id: string) => {
    try {
      const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
      if (!res.ok) return;
      setReviews((prev) => prev.filter((r) => r.id !== id));
    } catch {
      /* the note stays on the wall */
    }
  }, []);

  /* Pull the wall from the server, then keep it warm with a light poll. */
  const sync = useCallback(async () => {
    try {
      const res = await fetch("/api/reviews", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { reviews: Review[] };
      if (Array.isArray(data.reviews)) {
        setReviews((prev) =>
          reconcile(prev, data.reviews.length ? data.reviews : SEED)
        );
      }
    } catch {
      /* offline — the bundled wall keeps shining */
    }
  }, []);

  useEffect(() => {
    /* First sync is deferred a tick so the wall paints before the fetch. */
    const initial = window.setTimeout(sync, 0);
    const t = window.setInterval(sync, 45_000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(t);
    };
  }, [sync]);

  const sorted = useMemo(() => sortReviews(reviews), [reviews]);
  const avg = useMemo(
    () =>
      sorted.length
        ? sorted.reduce((s, r) => s + r.rating, 0) / sorted.length
        : 0,
    [sorted]
  );

  return (
    <section aria-label="Testimonials" className="bg-cream py-24 md:py-32">
      <div className="container-grid">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-label text-ember">Kind words</p>
            <Parallax amplitude={20}>
              <h2 className="text-heading-xl mt-6 text-ink">Clients, quoting.</h2>
            </Parallax>
            <p className="text-body mt-6 max-w-[560px] text-mid-gray">
              Teachers, lecturers and visitors I design for — in their own words,
              with the tools each project was crafted in. Sign in, rate the work,
              and your note joins the wall instantly.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <Parallax amplitude={-14} className="flex items-center gap-5 lg:justify-self-end">
              <p className="text-heading-lg text-ink" aria-hidden="true">
                {avg.toFixed(1)}
              </p>
              <div>
                <StarRow rating={avg} size="h-4 w-4" />
                <p className="text-caption mt-2 text-mid-gray">
                  Average of {sorted.length} kind word{sorted.length === 1 ? "" : "s"} —
                  rated by everyone
                </p>
              </div>
            </Parallax>
          </Reveal>
        </div>

        <div className="mt-14 grid items-stretch gap-8 md:grid-cols-3">
          {/* The form holds the tall left column — reviews wrap around it.
              Visitors see the sign-in gate until they have an account. */}
          <Reveal className="h-full md:row-span-2">
            {!ready ? (
              <SessionPending />
            ) : user ? (
              <ReviewForm
                onOptimistic={(r) => {
                  setFreshId(r.id);
                  setReviews((prev) => sortReviews([...prev, r]));
                }}
                onConfirm={(tempId, real) => {
                  setReviews((prev) =>
                    prev.map((r) => (r.id === tempId ? real : r))
                  );
                }}
                onFail={(tempId) => {
                  setReviews((prev) => prev.filter((r) => r.id !== tempId));
                  setFreshId(null);
                }}
              />
            ) : (
              <SignInGate />
            )}
          </Reveal>

          <AnimatePresence mode="popLayout" initial={false}>
            {sorted.map((r, i) => (
              <ReviewCard
                key={r.id}
                review={r}
                index={i}
                fresh={r.id === freshId}
                span={sorted.length === 3 && i === sorted.length - 1}
                canDelete={isAdmin}
                onDelete={removeReview}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AuthModal />
    </section>
  );
}
