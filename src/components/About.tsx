import SkillBlock, { type SkillItem } from "./SkillBlock";

type AboutProps = {
  eyebrow: string;
  title: string;
  description: string;
  frontend: SkillItem[];
  backend: SkillItem[];
};

export default function About({ eyebrow, title, description, frontend, backend }: AboutProps) {
  return (
    <section id="about" className="border-t border-border/70 bg-surface/60 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex items-end justify-between gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">{eyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">
              {title}
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm text-ink-muted md:block">
            {description}
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <SkillBlock label="Frontend" number="F" items={frontend} />
          <SkillBlock label="Backend" number="B" items={backend} />
        </div>
      </div>
    </section>
  );
}
