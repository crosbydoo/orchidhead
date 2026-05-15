import { motion, useMotionValue } from 'framer-motion';

import type { Product } from '@/data/products';

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export function ProductCard({ product, onAdd }: Props) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px * 14);
    my.set(py * 14);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      layout
      className="group relative flex flex-col border border-white/[0.07] bg-charcoal/40"
    >
      <div
        className="relative aspect-[3/4] overflow-hidden bg-wash-black"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <motion.div style={{ x: mx, y: my }} className="h-full w-[106%] max-w-none -translate-x-[3%]">
          <motion.img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover opacity-[0.88] transition-opacity duration-700 group-hover:opacity-100"
            initial={false}
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-wash-black/80" />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-8 p-8">
        <div>
          <p className="font-display text-[9px] uppercase tracking-[0.45em] text-soft-gray">
            Object
          </p>
          <h3 className="mt-4 font-display text-lg font-medium uppercase tracking-[0.16em] text-cream">
            {product.name}
          </h3>
          <p className="mt-3 font-serif text-base text-ivory/70">{product.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <p className="font-display text-sm uppercase tracking-[0.22em] text-ivory">
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: product.currency,
              minimumFractionDigits: 0,
            }).format(product.priceCents / 100)}
          </p>
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="font-display text-[9px] uppercase tracking-[0.42em] text-cream underline decoration-white/15 underline-offset-[10px] transition-colors hover:decoration-mist/70"
          >
            Reserve
          </button>
        </div>
      </div>
    </motion.article>
  );
}
