import { useState } from "react";

type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  image: string;
  description: string;
};

type ExperienceProps = {
  eyebrow: string;
  title: string;
  experiences: ExperienceItem[];
};

export default function Experience({ eyebrow, title, experiences }: ExperienceProps) {
  const [active, setActive] = useState(0);
  const exp = experiences[active];

  return (
    <section id="experience" className="border-t border-border/70 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">{eyebrow}</p>
          <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">{title}</h2>
        </div>

        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <div className="flex gap-2 overflow-x-auto md:flex-col md:gap-0">
              {experiences.map((e, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={e.company}
                    onClick={() => setActive(i)}
                    className={[
                      "group relative shrink-0 border-l-2 px-5 py-5 text-left transition-colors md:w-full",
                      isActive
                        ? "border-foreground bg-surface/80"
                        : "border-border/60 hover:border-foreground/50 hover:bg-surface/40",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-serif text-xl">{e.company}</span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="mt-1 text-sm text-ink-muted">{e.role}</div>
                    <div className="mt-2 font-mono text-[11px] uppercase tracking-widest text-ink-muted">
                      {e.period}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <img
                key={exp.image}
                src={exp.image}
                alt={`${exp.company} — ${exp.role}`}
                width={1280}
                height={800}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="mt-8">
              <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-muted">
                <span>{exp.period}</span>
                <span className="h-px w-8 bg-rule" />
                <span>{exp.role}</span>
              </div>
              <h3 className="font-serif text-3xl tracking-tight md:text-4xl">{exp.company}</h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted text-pretty">
                {exp.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
