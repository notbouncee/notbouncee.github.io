type ContactLink = { label: string; href: string };

type ContactProps = {
  eyebrow: string;
  title: string;
  email: string;
  links: ContactLink[];
  location: string;
  locationSubtitle: string;
  footerLeft: string;
  footerRight: string;
};

export default function Contact({
  eyebrow,
  title,
  email,
  links,
  location,
  locationSubtitle,
  footerLeft,
  footerRight,
}: ContactProps) {
  return (
    <footer id="contact" className="border-t border-border/70 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink-muted">{eyebrow}</p>
        <h2 className="mt-6 font-serif text-5xl leading-[1.05] tracking-tight text-balance md:text-7xl lg:text-8xl">
          {title}
        </h2>

        <div className="mt-12 grid gap-10 border-t border-foreground/80 pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">Email</p>
            <a
              href={`mailto:${email}`}
              className="mt-2 block font-serif text-2xl underline-offset-4 hover:underline md:text-3xl"
            >
              {email}
            </a>
          </div>
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">Elsewhere</p>
            <ul className="mt-2 space-y-1 text-lg">
              {links.map((link) => (
                <li key={link.href}><a href={link.href} className="hover:underline">{link.label} ↗</a></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-muted">Based in</p>
            <p className="mt-2 text-lg">{location}</p>
            <p className="text-sm text-ink-muted">{locationSubtitle}</p>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-6 font-mono text-[11px] uppercase tracking-widest text-ink-muted md:flex-row md:items-center">
          <span>{footerLeft}</span>
          <span>{footerRight}</span>
        </div>
      </div>
    </footer>
  );
}
