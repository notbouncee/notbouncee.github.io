type NavLink = { label: string; href: string };

type NavProps = {
  brand: string;
  links: NavLink[];
  cta: { label: string; href: string };
};

export default function Nav({ brand, links, cta }: NavProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="font-serif text-lg italic">{brand}</a>
        <div className="hidden gap-8 text-sm text-ink-muted md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </div>
        <a
          href={cta.href}
          className="rounded-full border border-foreground/80 px-4 py-1.5 text-xs uppercase tracking-widest transition-colors hover:bg-foreground hover:text-background"
        >
          {cta.label}
        </a>
      </div>
    </nav>
  );
}
