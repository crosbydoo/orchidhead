import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function EditorialBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['14%', '-14%']);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <motion.div style={{ y }} className="pointer-events-none absolute inset-0 opacity-[0.09]">
        <img
          src="https://images.unsplash.com/photo-1487073240749-a5bf9a14d56b?q=80&w=2000&auto=format&fit=crop"
          alt=""
          className="h-full w-full object-cover grayscale"
          loading="lazy"
        />
      </motion.div>

      <div className="relative z-[1] mx-auto flex max-w-[1600px] flex-col gap-16 px-6 md:flex-row md:items-start md:justify-between md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <p className="font-display text-[10px] uppercase tracking-[0.52em] text-soft-gray">
            Manifesto — IV
          </p>
          <p className="mt-10 font-serif text-2xl italic leading-snug text-charcoal md:text-3xl">
            “Luxury is not decoration. It is the courage to reduce until the stem
            speaks.”
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 1.05, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="md:max-w-[52%]"
        >
          <p className="font-display text-[clamp(3rem,9vw,7rem)] font-light uppercase leading-[0.82] tracking-[var(--tracking-tight-display)] text-charcoal">
            Wear the
            <br />
            silence.
          </p>
          <div className="mt-12 flex flex-wrap gap-12 border-t border-charcoal/10 pt-10">
            <div>
              <p className="font-display text-[9px] uppercase tracking-[0.45em] text-soft-gray">
                Delivery
              </p>
              <p className="mt-3 font-serif text-base text-charcoal/75">
                Dawn courier — London zones 1–3
              </p>
            </div>
            <div>
              <p className="font-display text-[9px] uppercase tracking-[0.45em] text-soft-gray">
                Archive
              </p>
              <p className="mt-3 font-serif text-base text-charcoal/75">
                Invitation-only releases
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
