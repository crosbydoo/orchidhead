import { AnimatePresence, motion } from 'framer-motion';

import type { CartLine } from '@/context/cart-context';

function formatMoney(cents: number, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(cents / 100);
}

type Props = {
  open: boolean;
  onClose: () => void;
  lines: CartLine[];
  subtotalCents: number;
  onRemove: (productId: string) => void;
};

export function CartDrawer({
  open,
  onClose,
  lines,
  subtotalCents,
  onRemove,
}: Props) {
  const currency = lines[0]?.product.currency ?? 'USD';

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close cart overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[90] bg-wash-black/55 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-heading"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-[95] flex w-full max-w-md flex-col border-l border-white/10 bg-charcoal/95 px-8 py-12 shadow-[0_0_0_1px_rgba(255,255,255,0.03)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-8">
              <h2
                id="cart-heading"
                className="font-display text-xs font-normal uppercase tracking-[0.42em] text-cream"
              >
                Selection
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="font-display text-[10px] uppercase tracking-[0.38em] text-soft-gray transition-colors hover:text-cream"
              >
                Close
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-10 overflow-y-auto py-10">
              {lines.length === 0 ? (
                <p className="font-serif text-lg italic leading-relaxed text-soft-gray">
                  Silence is inventory. Add a piece when you are ready.
                </p>
              ) : (
                lines.map((line) => (
                  <div
                    key={line.product.id}
                    className="flex gap-5 border-b border-white/5 pb-8 last:border-0"
                  >
                    <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-wash-black">
                      <img
                        src={line.product.image}
                        alt=""
                        className="h-full w-full object-cover opacity-90"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="font-display text-[11px] font-medium uppercase tracking-[0.22em] text-cream">
                          {line.product.name}
                        </p>
                        <p className="mt-1 font-serif text-sm text-soft-gray">
                          ×{line.quantity}
                        </p>
                      </div>
                      <div className="flex items-end justify-between">
                        <p className="font-display text-[11px] uppercase tracking-[0.2em] text-ivory">
                          {formatMoney(
                            line.product.priceCents * line.quantity,
                            line.product.currency,
                          )}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemove(line.product.id)}
                          className="font-display text-[9px] uppercase tracking-[0.32em] text-soft-gray underline decoration-white/15 underline-offset-4 hover:text-cream"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-white/10 pt-8">
              <div className="flex items-center justify-between">
                <span className="font-display text-[10px] uppercase tracking-[0.38em] text-soft-gray">
                  Subtotal
                </span>
                <span className="font-display text-sm uppercase tracking-[0.18em] text-cream">
                  {formatMoney(subtotalCents, currency)}
                </span>
              </div>
              <button
                type="button"
                disabled={lines.length === 0}
                className="mt-8 w-full border border-cream/25 bg-cream/5 py-4 font-display text-[10px] font-medium uppercase tracking-[0.42em] text-cream transition-all hover:border-cream/60 hover:bg-cream/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                Request Atelier Hold
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
