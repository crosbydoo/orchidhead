import { motion } from 'framer-motion';

import { ProductCard } from '@/components/ui/ProductCard';
import { products, type Product } from '@/data/products';

type Props = {
  onAddProduct: (product: Product) => void;
};

export function ProductGrid({ onAddProduct }: Props) {
  return (
    <section
      id="collection"
      className="relative bg-wash-black py-28 md:py-36"
      aria-labelledby="collection-heading"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p
              id="collection-heading"
              className="font-display text-[10px] uppercase tracking-[0.5em] text-soft-gray"
            >
              Objects — SS26
            </p>
            <h2 className="mt-6 font-display text-4xl font-light uppercase leading-[1.05] tracking-[var(--tracking-tight-display)] text-cream md:text-6xl lg:text-7xl">
              The quiet
              <br />
              inventory
            </h2>
          </div>
          <p className="max-w-sm font-serif text-base leading-relaxed text-ivory/65 md:text-lg">
            Modular compositions shipped like garments: numbered, restrained,
            obsessively edited.
          </p>
        </div>

        <motion.div
          layout
          className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-8"
        >
          {products.map((product, index) => (
            <div
              key={product.id}
              className={
                index === 0
                  ? 'lg:col-span-7'
                  : index === 1
                    ? 'lg:col-span-5 lg:mt-24'
                    : index === 2
                      ? 'lg:col-span-5 lg:-mt-16'
                      : 'lg:col-span-7 lg:col-start-6'
              }
            >
              <ProductCard product={product} onAdd={onAddProduct} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
