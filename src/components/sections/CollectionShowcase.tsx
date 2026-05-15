import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

import { products } from '@/data/products';

export function CollectionShowcase() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['6%', '-10%']);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-ivory py-24 md:py-32"
      aria-labelledby="collection-showcase-heading"
    >
      <div className="mx-auto mb-14 max-w-[1600px] px-6 md:px-12">
        <p
          id="collection-showcase-heading"
          className="font-display text-[10px] uppercase tracking-[0.5em] text-soft-gray"
        >
          Cinematic — capsule
        </p>
        <h2 className="mt-6 max-w-2xl font-display text-4xl font-light uppercase leading-[1.02] tracking-[var(--tracking-tight-display)] text-charcoal md:text-6xl">
          Four objects. One mood.
        </h2>
      </div>

      <div className="relative">
        <motion.div style={{ x }} className="flex w-max gap-5 pr-6 pl-6 md:gap-8 md:pl-12">
          {products.map((p, i) => (
            <article
              key={p.id}
              className="relative h-[min(62vh,640px)] w-[min(78vw,420px)] shrink-0 overflow-hidden bg-charcoal"
            >
              <motion.img
                src={p.image}
                alt={p.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
                whileHover={{
                  scale: 1.04,
                  rotate: i % 2 === 0 ? 0.35 : -0.35,
                  transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-wash-black/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="font-display text-[9px] uppercase tracking-[0.48em] text-ivory/70">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <p className="mt-3 font-display text-xl font-medium uppercase tracking-[0.14em] text-cream">
                  {p.name}
                </p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      <p className="mx-auto mt-12 max-w-[1600px] px-6 font-serif text-sm italic text-charcoal/55 md:px-12">
        Drag the horizon with your scroll — pace is part of the garment.
      </p>
    </section>
  );
}
