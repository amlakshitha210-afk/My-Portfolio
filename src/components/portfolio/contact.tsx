import { Mail, MessageCircle, Youtube } from "lucide-react";
import { EMAIL_URL, PHONE_DISPLAY, YOUTUBE_URL, whatsappMessage } from "./links";
import { AnimatedWords, CoralButton, GhostButton, Magnetic, Parallax, Reveal } from "./primitives";

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-28 md:py-40">
      {/* Sunset wash bookend */}
      <div aria-hidden="true" className="absolute inset-0 bg-sunset-wash wash-animated" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-canvas to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas to-transparent"
      />
      <div
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-goldenrod/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute -left-20 bottom-24 h-72 w-72 rounded-full bg-ember/12 blur-3xl"
        style={{ animationDelay: "-9s" }}
      />

      <div className="container-grid relative flex flex-col items-center text-center">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-ash bg-panel px-4 py-2 text-nav-label text-charcoal shadow-pressed">
            <span
              aria-hidden="true"
              className="relative inline-flex h-2 w-2"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
            </span>
            Currently booking — new projects open
          </p>
        </Reveal>

        <Parallax amplitude={22}>
          <h2 className="text-heading-lg mt-9 max-w-[860px] text-ink">
            <AnimatedWords
              text="Let's write your next"
              delay={0.1}
            />{" "}
            <AnimatedWords
              text="chapter."
              delay={0.55}
              className="text-shine"
            />
          </h2>
        </Parallax>

        <Reveal delay={0.15}>
          <p className="text-body mt-7 max-w-[500px] text-mid-gray">
            WhatsApp is the fastest way to reach me. Bring a problem worth solving —
            I&apos;ll bring the light.
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <CoralButton href={whatsappMessage("Hi Lakshitha! I found your portfolio and I'd love to talk about a project.")} external>
                WhatsApp me
              </CoralButton>
            </Magnetic>
            <Magnetic strength={0.18}>
              <GhostButton href={EMAIL_URL} external>
                Email me
              </GhostButton>
            </Magnetic>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappMessage("Hi Lakshitha!")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-ash bg-panel px-5 py-2.5 text-body-sm text-charcoal shadow-pressed transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
            >
              <MessageCircle className="h-4 w-4 text-ember" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={EMAIL_URL}
              className="inline-flex items-center gap-2.5 rounded-full border border-ash bg-panel px-5 py-2.5 text-body-sm text-charcoal shadow-pressed transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
            >
              <Mail className="h-4 w-4 text-ember" aria-hidden="true" />
              amlakshitha210@gmail.com
            </a>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-ash bg-panel px-5 py-2.5 text-body-sm text-charcoal shadow-pressed transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
            >
              <Youtube className="h-4 w-4 text-ember" aria-hidden="true" />
              YouTube — Design Prose Studio
            </a>
          </div>
          <p className="text-caption mt-6 text-mid-gray">
            Replies within a day — usually much sooner.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
