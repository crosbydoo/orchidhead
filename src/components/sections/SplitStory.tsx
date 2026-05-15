import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function SplitStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ['8%', '-6%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['-4%', '10%']);

  return (
    <section
      ref={ref}
      id="atelier"
      className="relative bg-wash-black py-28 md:py-36"
    >
      <div className="mx-auto grid max-w-[1600px] gap-10 px-6 md:grid-cols-12 md:gap-6 md:px-12">
        <div className="relative md:col-span-7 md:min-h-[min(78vh,820px)]">
          <motion.div style={{ y: y1 }} className="relative h-[68vh] w-full overflow-hidden md:absolute md:inset-0 md:h-auto">
            <img
              src="https://images.unsplash.com/photo-1508610497169-4f07e3f23ac8?q=80&w=1600&auto=format&fit=crop"
              alt="Dark botanical arrangement with sculptural shadows"
              className="h-full w-full object-cover contrast-[1.02]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-wash-black/45 via-transparent to-wash-black/25" />
          </motion.div>
        </div>

        <div className="flex flex-col justify-between gap-16 md:col-span-5 md:pl-8 lg:pl-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-12% 0px' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-display text-[10px] uppercase tracking-[0.48em] text-soft-gray">
              Atelier note — 09
            </p>
            <h2 className="mt-8 font-display text-5xl font-light uppercase leading-[0.9] tracking-[var(--tracking-tight-display)] text-cream md:text-6xl lg:text-7xl">
              Cut like
              <br />
              <span className="text-mist/85">a silhouette</span>
            </h2>
            <p className="mt-10 max-w-md font-serif text-lg leading-relaxed text-ivory/80">
              Flowers are staged as luxury objects — lit with the same discipline as
              a runway still. No ribbon. No sentiment. Only form.
            </p>
          </motion.div>

          <motion.div style={{ y: y2 }} className="relative h-64 w-full overflow-hidden md:h-72">
            <img
              src="https://images.unsplash.com/photo-1520412099551-62b6bafeb104?q=80&w=1400&auto=format&fit=crop"
              alt="Minimal rose close-up with soft directional light"
              className="h-full w-full object-cover opacity-90"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-wash-black/15" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
