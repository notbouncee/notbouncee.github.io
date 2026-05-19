import type { ComponentType } from "react";

export type SkillItem = { name: string; icon: ComponentType<{ className?: string }> };

type SkillBlockProps = {
  label: string;
  number: string;
  items: SkillItem[];
};

export default function SkillBlock({ label, number, items }: SkillBlockProps) {
  return (
    <div className="border-t border-foreground/80 pt-6">
      <div className="mb-8 flex items-baseline justify-between">
        <h3 className="font-serif text-2xl">
          <span className="italic">{label}</span>
        </h3>
        <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">— {number}</span>
      </div>
      <ul className="space-y-3">
        {items.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.name} className="flex items-center justify-between border-b border-border/70 pb-3 text-lg">
              <span className="flex items-center gap-3">
                <Icon className="h-[1.1em] w-[1.1em] shrink-0 text-ink-muted" />
                {s.name}
              </span>
              <span className="font-mono text-xs text-ink-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
