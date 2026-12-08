import Link from "next/link";
import Image from "next/image";
import { Logo } from "./logo";
import { NAV_LINKS, SOCIALS } from "./links";

export function Footer() {
  return (
    <footer className="relative z-10 mt-auto border-t border-ash bg-canvas">
      <div className="container-grid pb-[max(2rem,env(safe-area-inset-bottom))] pt-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <Logo />

          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-nav-label text-mid-gray transition-colors duration-300 hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="text-caption text-mid-gray transition-colors duration-300 hover:text-ink"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-caption order-2 text-mid-gray sm:order-1">
            &copy; {new Date().getFullYear()} Lakshitha Amarakoon — Design Prose
            Studio. All rights reserved.
          </p>
          <Image
            src="/logo-badge.png"
            alt="Design Prose Studio badge — visual stories crafted with purpose"
            width={56}
            height={56}
            className="animate-rotate-slow order-1 h-14 w-14 opacity-90 [filter:drop-shadow(0_0_18px_rgba(255,92,60,0.25))] sm:order-2"
          />
          <p className="text-caption order-3 text-mid-gray">
            Designed &amp; built in warm light — Colombo, Sri Lanka.
          </p>
        </div>
      </div>
    </footer>
  );
}
