type ProjectItem = {
  title: string;
  url: string;
  image: string;
};

type ProjectsProps = {
  eyebrow: string;
  title: string;
  projects: ProjectItem[];
};

export default function Projects({ eyebrow, title, projects }: ProjectsProps) {
  return (
    <section id="projects" className="border-t border-border/70 bg-surface/60 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex items-end justify-between gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">{eyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">{title}</h2>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          {projects.map((p, i) => (
            <a
              key={p.title}
              href={`https://${p.url}`}
              target="_blank"
              rel="noreferrer"
              className={[
                "group block",
                i % 2 === 1 ? "md:mt-24" : "",
              ].join(" ")}
            >
              <div className="overflow-hidden rounded-2xl border border-border bg-background">
                <img
                  src={p.image}
                  alt={p.title}
                  width={1024}
                  height={768}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-6">
                <h3 className="font-serif text-2xl tracking-tight md:text-3xl">
                  {p.title}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  0{i + 1} / {projects.length}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2 font-mono text-xs text-ink-muted">
                <span className="transition-colors group-hover:text-foreground">{p.url}</span>
                <span aria-hidden className="transition-transform group-hover:translate-x-1">↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
