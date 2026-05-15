import { motion } from 'framer-motion';
import { useState, type MouseEvent } from 'react';

const nav = [
  { id: 'collection', label: 'Collection' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'atelier', label: 'Atelier' },
];

type Props = {
  onOpenCart: () => void;
  cartCount: number;
};

export function FloatingNav({ onOpenCart, cartCount }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);

  const scrollTo = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] px-6 pt-8 md:px-12"
    >
      <div className="pointer-events-auto mx-auto flex max-w-[1600px] flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-0">
        <div className="flex items-start justify-between gap-6 md:contents">
          <a
            href="#hero"
            onClick={scrollTo('hero')}
            className="font-display text-[11px] font-medium uppercase tracking-[0.42em] text-cream mix-blend-difference md:text-xs"
          >
            Orchidhead
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="font-display text-[10px] font-normal uppercase tracking-[0.42em] text-cream transition-colors hover:text-ivory md:hidden"
          >
            Bag
            <span className="ml-2 inline-block tabular-nums text-soft-gray">
              {cartCount.toString().padStart(2, '0')}
            </span>
          </button>
        </div>

        <nav className="flex flex-wrap gap-x-10 gap-y-4 md:gap-14">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={scrollTo(item.id)}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              className="group relative font-display text-[10px] font-normal uppercase tracking-[0.38em] text-cream/75 transition-colors hover:text-cream"
            >
              <span>{item.label}</span>
              <motion.span
                className="pointer-events-none absolute -bottom-2 left-0 h-px origin-left bg-mist"
                initial={false}
                animate={{
                  scaleX: hovered === item.id ? 1 : 0,
                  opacity: hovered === item.id ? 1 : 0,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ width: '100%' }}
              />
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onOpenCart}
          className="hidden font-display text-[10px] font-normal uppercase tracking-[0.42em] text-cream transition-colors hover:text-ivory md:block"
        >
          Bag
          <span className="ml-2 inline-block tabular-nums text-soft-gray">
            {cartCount.toString().padStart(2, '0')}
          </span>
        </button>
      </div>
    </motion.header>
  );
}
