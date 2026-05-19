type HeroProps = {
  availability: string;
  titleLead: string;
  titleHighlight: string;
  titleTail: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  portrait: { src: string; alt: string; caption: string; indexLabel: string };
};

export default function Hero({
  availability,
  titleLead,
  titleHighlight,
  titleTail,
  subtitle,
  primaryCta,
  secondaryCta,
  portrait,
}: HeroProps) {
  return (
    <section id="top" className="relative px-6 pt-32 pb-24 md:px-10 md:pt-40 md:pb-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-7 md:pt-8">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">
            <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-accent-warm" />
            {availability}
          </p>
          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-balance md:text-7xl lg:text-8xl">
            {titleLead} <span className="italic">{titleHighlight}</span>
            {titleTail}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-muted text-pretty">
            {subtitle}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4 text-sm">
            <a
              href={primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-background transition-transform hover:-translate-y-0.5"
            >
              {primaryCta.label}
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a href={secondaryCta.href} className="text-ink-muted underline-offset-4 hover:underline">
              {secondaryCta.label}
            </a>
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="relative">
            <div className="absolute -inset-2 -z-10 rounded-[2rem] bg-accent/40 blur-2xl" />
            <div className="overflow-hidden rounded-[1.5rem] border border-border bg-surface">
              <img
                src={portrait.src}
                alt={portrait.alt}
                width={896}
                height={1088}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              <span>{portrait.caption}</span>
              <span>{portrait.indexLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
