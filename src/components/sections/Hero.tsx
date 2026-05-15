import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-[100dvh] items-end overflow-hidden bg-wash-black pb-16 pt-40 md:pb-24 md:pt-32"
    >
      <motion.div
        style={{ opacity }}
        className="pointer-events-none absolute inset-0 z-[1]"
      >
        <motion.div style={{ y: imageY, scale }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1468327768560-75b66cbb060e?q=80&w=2000&auto=format&fit=crop"
            alt="Monochrome stem study in shadow, editorial still life"
            className="h-full w-full object-cover opacity-[0.42] mask-linear-fade"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-wash-black via-wash-black/20 to-wash-black" />
        </motion.div>
      </motion.div>

      <div className="relative z-[2] mx-auto grid w-full max-w-[1600px] gap-12 px-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-16 md:px-12">
        <div className="flex flex-col justify-end">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[10px] font-normal uppercase tracking-[0.55em] text-soft-gray"
          >
            Season — SS26 Atelier
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 font-display text-[clamp(3.25rem,11vw,10rem)] font-light uppercase leading-[0.82] tracking-[var(--tracking-tight-display)] text-cream text-balance"
          >
            Velocity
            <br />
            <span className="text-mist/90">in Stillness</span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex max-w-md flex-col justify-end gap-10 md:ml-auto md:pb-4"
        >
          <p className="font-serif text-lg leading-[1.65] text-ivory/85 md:text-xl">
            A contemporary fashion house disguised as a floral atelier. Objects
            cut for silhouette, scent, and silence — nothing cute, only conviction.
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <a
              href="#collection"
              className="group inline-flex items-center gap-3 font-display text-[10px] uppercase tracking-[0.45em] text-cream"
            >
              Enter collection
              <span
                aria-hidden
                className="h-px w-14 bg-gradient-to-r from-mist to-transparent transition-all group-hover:w-20"
              />
            </a>
            <span className="hidden h-8 w-px bg-white/10 sm:block" aria-hidden />
            <p className="font-display text-[9px] uppercase tracking-[0.5em] text-soft-gray">
              London — Crafted weekly
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="pointer-events-none absolute bottom-8 left-1/2 z-[3] hidden -translate-x-1/2 md:block"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="font-display text-[9px] uppercase tracking-[0.55em] text-soft-gray">
            Scroll
          </span>
          <motion.span
            aria-hidden
            className="block h-10 w-px bg-gradient-to-b from-mist/60 to-transparent"
            animate={{ scaleY: [0.55, 1, 0.55] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
