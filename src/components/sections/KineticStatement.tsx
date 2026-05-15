import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useRef } from 'react';

const phrase = ['No', 'bouquet.', 'Only', 'composition.'];

export function KineticStatement() {
  const ref = useRef<HTMLElement>(null);
  const drift = useMotionValue(0);

  useAnimationFrame((t) => {
    drift.set(Math.sin(t / 4200) * 6);
  });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.35'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0.25]);
  const skew = useTransform(scrollYProgress, [0, 1], ['0deg', '-1.25deg']);

  const layerX = useMotionTemplate`${drift}px`;

  return (
    <section
      ref={ref}
      id="editorial"
      className="relative overflow-hidden bg-ivory py-32 md:py-44"
    >
      <div className="pointer-events-none absolute right-[-18%] top-1/4 h-[420px] w-[420px] rounded-full bg-mist/15 blur-[120px]" />

      <motion.div style={{ opacity }} className="relative z-[1] mx-auto max-w-[1600px] px-6 md:px-12">
        <p className="mb-14 font-display text-[10px] font-normal uppercase tracking-[0.55em] text-soft-gray">
          Editorial — 02
        </p>

        <div className="relative">
          <motion.div
            style={{ x: layerX }}
            className="pointer-events-none absolute -left-[4%] top-[16%] hidden font-serif text-[clamp(2rem,4vw,3.5rem)] italic leading-none text-charcoal/12 md:block"
            aria-hidden
          >
            fashion
          </motion.div>

          <motion.div
            style={{ x, skew }}
            className="flex flex-col gap-2 md:gap-4"
          >
            {phrase.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 48, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-12% 0px' }}
                transition={{
                  duration: 1.05,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-[clamp(2.75rem,12vw,9.5rem)] font-medium uppercase leading-[0.82] tracking-[var(--tracking-tight-display)] text-charcoal"
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
        </div>

        <motion.p
          style={{ opacity }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 max-w-lg font-serif text-lg leading-relaxed text-charcoal/70 md:text-xl"
        >
          We choreograph stems the way ateliers drape cloth: negative space first,
          tension second, bloom last.
        </motion.p>
      </motion.div>
    </section>
  );
}
