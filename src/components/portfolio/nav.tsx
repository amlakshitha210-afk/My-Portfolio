"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { LogOut, ShieldCheck } from "lucide-react";
import { Logo } from "./logo";
import { CoralButton } from "./primitives";
import { useIntro } from "./preloader";
import { NAV_LINKS, SOCIALS, EMAIL_URL } from "./links";
import { useAuth } from "@/lib/auth-store";
import { cn } from "@/lib/utils";

/** Avatar disc + name (+ admin badge) — shared by the header and the menu. */
function UserChip() {
  const user = useAuth((s) => s.user);
  if (!user) return null;
  const admin = user.role === "ADMIN";
  return (
    <span className="inline-flex items-center gap-2.5" aria-label={`Signed in as ${user.name}${admin ? " (admin)" : ""}`}>
      <span
        aria-hidden="true"
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center rounded-full text-caption font-bold",
          admin ? "bg-ember text-white shadow-pressed" : "bg-ink text-canvas"
        )}
      >
        {user.name.trim().charAt(0).toUpperCase()}
      </span>
      <span className="min-w-0">
        <span className="block max-w-[150px] truncate text-nav-label font-semibold text-ink">
          {user.name}
        </span>
        {admin ? (
          <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-ember">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            Admin
          </span>
        ) : (
          <span className="mt-0.5 block text-[11px] uppercase tracking-[0.14em] text-mid-gray">
            Member
          </span>
        )}
      </span>
    </span>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const introDone = useIntro();

  const user = useAuth((s) => s.user);
  const ready = useAuth((s) => s.ready);
  const openModal = useAuth((s) => s.openModal);
  const signOut = useAuth((s) => s.signOut);
  const load = useAuth((s) => s.load);

  /* Ask the server who we are once, on mount — both header and wall share it. */
  useEffect(() => {
    load();
  }, [load]);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Coral scroll progress bar */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-ember"
        style={{ scaleX: reduce ? 0 : progress }}
      />

      <motion.header
        initial={reduce ? undefined : { y: -72, opacity: 0 }}
        animate={introDone ? (reduce ? undefined : { y: 0, opacity: 1 }) : undefined}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled
            ? "bg-canvas/80 shadow-[0_1px_0_0_rgba(44,40,34,1)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="container-grid flex h-16 items-center justify-between">
          <Logo />

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {NAV_LINKS.filter((l) => l.href !== "#contact").map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group relative text-nav-label text-charcoal transition-colors duration-300 hover:text-ink"
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-ember transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <a
              href={EMAIL_URL}
              className="hidden text-nav-label text-mid-gray transition-colors duration-300 hover:text-ink 2xl:inline-flex"
            >
              amlakshitha210@gmail.com
            </a>

            {/* Auth — members see their chip, visitors see the door. */}
            {!ready ? (
              <span
                aria-hidden="true"
                className="hidden h-10 w-[104px] animate-pulse rounded-full border border-ash bg-canvas/50 sm:block"
              />
            ) : user ? (
              <div className="hidden items-center gap-2 sm:flex">
                <UserChip />
                <button
                  type="button"
                  onClick={() => signOut()}
                  aria-label="Sign out"
                  title="Sign out"
                  className="grid h-10 w-10 place-items-center rounded-full border border-ash bg-canvas/50 text-mid-gray transition-colors duration-300 hover:border-ember/50 hover:text-ember"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openModal("signin")}
                className="hidden min-h-10 items-center gap-2 rounded-full border border-ash bg-canvas/50 px-5 text-nav-label font-semibold text-charcoal transition-colors duration-300 hover:border-ember/60 hover:text-ember sm:inline-flex"
              >
                Sign in
              </button>
            )}

            <CoralButton href="#contact" className="hidden whitespace-nowrap md:inline-flex">
              Let&apos;s talk
            </CoralButton>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-nav-label text-charcoal transition-colors duration-300 hover:text-ember md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              Menu
              <span aria-hidden="true" className="flex flex-col gap-[5px]">
                <span className="h-[2px] w-5 rounded-full bg-current" />
                <span className="h-[2px] w-5 rounded-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[60] flex flex-col bg-canvas"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="container-grid flex h-16 items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center rounded-lg px-2 text-nav-label text-charcoal transition-colors duration-300 hover:text-ember"
                aria-label="Close menu"
              >
                Close
              </button>
            </div>

            <div className="container-grid flex flex-1 flex-col justify-center gap-6" aria-label="Mobile">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="text-heading text-ink transition-colors duration-300 hover:text-ember"
                  >
                    <span className="text-label mr-5 align-middle text-ember">0{i + 1}</span>
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Auth row — the door travels with the menu. */}
            <div className="container-grid pb-6">
              {user ? (
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-ash bg-panel p-4">
                  <UserChip />
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      signOut();
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ash bg-canvas/50 px-4 text-nav-label font-semibold text-charcoal transition-colors duration-300 hover:border-ember/60 hover:text-ember"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Sign out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openModal("signin");
                  }}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-ember px-6 py-3 text-nav-label text-white shadow-pressed transition-colors duration-300 hover:bg-ember-deep"
                >
                  Sign in to comment
                </button>
              )}
            </div>

            <div className="container-grid flex flex-wrap items-center gap-x-8 gap-y-4 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="text-caption text-mid-gray transition-colors hover:text-ink"
                >
                  {s.label}
                </a>
              ))}
              <a
                href={EMAIL_URL}
                className="text-caption text-slate transition-colors hover:text-ink"
              >
                amlakshitha210@gmail.com
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
