const CLIENTS = [
  { name: "Lumen Labs", cls: "font-display text-xl font-bold tracking-tight" },
  { name: "Northwind", cls: "text-xl font-semibold uppercase tracking-[0.18em]" },
  { name: "Orbital", cls: "font-display text-2xl font-extrabold italic" },
  { name: "Kadu Studio", cls: "text-xl font-medium tracking-[-0.02em]" },
  { name: "Vertex AI", cls: "text-xl font-bold" },
  { name: "Mono&Co", cls: "font-display text-xl font-bold uppercase tracking-widest" },
  { name: "Halo Type", cls: "text-xl font-semibold italic" },
  { name: "Papertrail", cls: "text-xl font-medium" },
];

export function Clients() {
  return (
    <section aria-label="Selected clients and collaborations" className="bg-cream py-16 md:py-20">
      <div className="container-grid">
        <p className="text-label text-center text-mid-gray">
          Trusted by founders &amp; teams worldwide
        </p>
      </div>
      <div className="relative mt-10 overflow-hidden">
        {/* Edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-cream to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-cream to-transparent"
        />
        <div className="animate-marquee flex w-max">
          {[0, 1].map((half) => (
            <div
              key={half}
              className="flex items-center gap-16 pr-16 md:gap-24 md:pr-24"
              aria-hidden={half === 1}
            >
              {CLIENTS.map((c) => (
                <span
                  key={`${half}-${c.name}`}
                  className={`whitespace-nowrap text-slate opacity-60 transition-all duration-300 hover:opacity-100 hover:text-ink ${c.cls}`}
                >
                  {c.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
