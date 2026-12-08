import { AmbientField } from "@/components/portfolio/ambient-field";
import { Nav } from "@/components/portfolio/nav";
import { Hero } from "@/components/portfolio/hero";
import { Works } from "@/components/portfolio/works";
import { Capabilities } from "@/components/portfolio/capabilities";
import { Tools } from "@/components/portfolio/tools";
import { About } from "@/components/portfolio/about";
import { Experience } from "@/components/portfolio/experience";
import { Testimonials } from "@/components/portfolio/testimonials";
import { Contact } from "@/components/portfolio/contact";
import { Footer } from "@/components/portfolio/footer";
import { IntroProvider } from "@/components/portfolio/preloader";
import { Cursor } from "@/components/portfolio/cursor";

export default function Home() {
  return (
    <IntroProvider>
      <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-ember focus:px-5 focus:py-2.5 focus:text-nav-label focus:text-white"
        >
          Skip to content
        </a>

        <AmbientField />
        <Nav />
        <Cursor />

        <main id="main" className="relative z-10 flex-1">
          <Hero />
          <Works />
          <Capabilities />
          <Tools />
          <About />
          <Experience />
          <Testimonials />
          <Contact />
        </main>

        <Footer />
      </div>
    </IntroProvider>
  );
}
