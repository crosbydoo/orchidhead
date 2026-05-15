const footerLinks = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Contact', href: '#' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-wash-black px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-[10px] uppercase tracking-[0.55em] text-soft-gray">
            Orchidhead
          </p>
          <p className="mt-6 max-w-md font-serif text-lg leading-relaxed text-ivory/70">
            Editorial florals — conceived as garments for interior space.
          </p>
        </div>

        <div className="flex flex-col gap-10 md:items-end">
          <nav className="flex flex-wrap gap-x-10 gap-y-4">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-display text-[10px] uppercase tracking-[0.42em] text-soft-gray transition-colors hover:text-cream"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="font-display text-[9px] uppercase tracking-[0.48em] text-soft-gray">
            © {new Date().getFullYear()} Orchidhead Atelier
          </p>
        </div>
      </div>
    </footer>
  );
}
