"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, Loader2, LockKeyhole, UserPlus, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useAuth, type AuthUser } from "@/lib/auth-store";
import { cn } from "@/lib/utils";

/* ————— Auth dialog — sign in / create account, Pietra style ————— */

const inputCls =
  "mt-1.5 w-full rounded-xl border border-ash bg-canvas/60 px-4 py-3 text-body-sm text-ink transition placeholder:text-mid-gray focus:border-ember/50 focus:outline-none focus:ring-2 focus:ring-ember/20";

export function AuthModal() {
  const modal = useAuth((s) => s.modal);
  const closeModal = useAuth((s) => s.closeModal);
  const setUser = useAuth((s) => s.setUser);

  const mode = modal ?? "signin";
  const open = modal !== null;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    const t = window.setTimeout(
      () => (mode === "signup" ? nameRef.current : emailRef.current)?.focus(),
      250
    );
    return () => window.clearTimeout(t);
  }, [open, mode]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeModal]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`/api/auth/${mode === "signup" ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "signup" ? { name, email, password } : { email, password }
        ),
      });
      const data = (await res.json().catch(() => ({}))) as {
        user?: AuthUser;
        error?: string;
      };
      if (!res.ok || !data.user) {
        throw new Error(data.error ?? "Something went wrong — try again.");
      }
      setUser(data.user);
      closeModal();
      setName("");
      setPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong — try again.");
    } finally {
      setBusy(false);
    }
  }

  function switchMode(next: "signin" | "signup") {
    setError(null);
    useAuth.getState().openModal(next);
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close dialog"
            onClick={closeModal}
            className="absolute inset-0 cursor-default bg-ink/55 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={mode === "signup" ? "Create your account" : "Sign in"}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="relative w-full max-w-[420px] rounded-[24px] border border-ash bg-panel p-7 shadow-float"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-ash bg-canvas/50 text-mid-gray transition-colors duration-300 hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="grid h-11 w-11 place-items-center rounded-full bg-ember/10 text-ember">
              <LockKeyhole className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="text-heading-xs mt-4 text-ink">
              {mode === "signup" ? "Create your account" : "Welcome back."}
            </h3>
            <p className="text-caption mt-1.5 text-mid-gray">
              {mode === "signup"
                ? "One quick account — then rate the work and post your note on the wall."
                : "Sign in to rate the work and post your note on the wall."}
            </p>

            {/* Tabs */}
            <div className="mt-5 grid grid-cols-2 rounded-full border border-ash bg-canvas/50 p-1" role="tablist" aria-label="Sign in or create account">
              {(["signin", "signup"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => switchMode(m)}
                  className={cn(
                    "relative min-h-9 rounded-full px-4 py-1.5 text-caption font-semibold transition-colors duration-300",
                    mode === m ? "text-white" : "text-mid-gray hover:text-ink"
                  )}
                >
                  {mode === m ? (
                    <motion.span
                      layoutId="auth-tab"
                      className="absolute inset-0 rounded-full bg-ember"
                      transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    />
                  ) : null}
                  <span className="relative">{m === "signin" ? "Sign in" : "New account"}</span>
                </button>
              ))}
            </div>

            <form onSubmit={submit} className="mt-5" noValidate>
              {mode === "signup" ? (
                <label className="block">
                  <span className="text-caption font-medium text-slate">Your name</span>
                  <input
                    ref={nameRef}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Nimal Perera"
                    maxLength={40}
                    autoComplete="name"
                    className={inputCls}
                  />
                </label>
              ) : null}

              <label className="mt-3 block">
                <span className="text-caption font-medium text-slate">Email</span>
                <input
                  ref={emailRef}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  maxLength={80}
                  autoComplete="email"
                  className={inputCls}
                />
              </label>

              <label className="mt-3 block">
                <span className="text-caption font-medium text-slate">Password</span>
                <span className="relative mt-1.5 block">
                  <input
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
                    maxLength={72}
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                    className={cn(inputCls, "pr-12")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-mid-gray transition-colors hover:text-ink"
                  >
                    {showPw ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </span>
              </label>

              {error ? (
                <p role="alert" className="mt-3 text-caption leading-relaxed text-ember">
                  {error}
                </p>
              ) : null}

              <motion.button
                type="submit"
                disabled={busy}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-ember px-6 py-3 text-nav-label text-white shadow-pressed transition-colors duration-300 hover:bg-ember-deep disabled:opacity-60"
              >
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : mode === "signup" ? (
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                )}
                {busy
                  ? mode === "signup"
                    ? "Creating…"
                    : "Signing in…"
                  : mode === "signup"
                    ? "Create account"
                    : "Sign in"}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
