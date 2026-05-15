import { useState } from 'react';

import { CartDrawer } from '@/components/layout/CartDrawer';
import { FloatingNav } from '@/components/layout/FloatingNav';
import { LenisRoot } from '@/components/lenis/LenisRoot';
import { CollectionShowcase } from '@/components/sections/CollectionShowcase';
import { EditorialBanner } from '@/components/sections/EditorialBanner';
import { Footer } from '@/components/sections/Footer';
import { Hero } from '@/components/sections/Hero';
import { KineticStatement } from '@/components/sections/KineticStatement';
import { ProductGrid } from '@/components/sections/ProductGrid';
import { SplitStory } from '@/components/sections/SplitStory';
import { useCart } from '@/context/useCart';

function Shell() {
  const { lines, itemCount, subtotalCents, addProduct, removeProduct } =
    useCart();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="grain min-h-dvh bg-wash-black">
      <FloatingNav
        cartCount={itemCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero />
        <KineticStatement />
        <SplitStory />
        <CollectionShowcase />
        <ProductGrid onAddProduct={addProduct} />
        <EditorialBanner />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lines={lines}
        subtotalCents={subtotalCents}
        onRemove={removeProduct}
      />
    </div>
  );
}

export default function App() {
  return (
    <LenisRoot>
      <Shell />
    </LenisRoot>
  );
}
