export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  priceCents: number;
  currency: string;
  image: string;
  imageAlt: string;
};

/** Editorial still-life imagery — florals as sculptural fashion objects */
export const products: Product[] = [
  {
    id: 'oh-strike-01',
    slug: 'strike-arrangement-noir',
    name: 'Strike I — Noir Stem',
    subtitle: 'Architectural orchid study',
    priceCents: 42000,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Close orchid blooms in shadow, editorial still life',
  },
  {
    id: 'oh-hush-02',
    slug: 'hush-bouquet-ivory',
    name: 'Hush — Ivory Silence',
    subtitle: 'Negative space bouquet',
    priceCents: 36000,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1455659817273-f96807779a8a?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Minimal white flowers against deep background',
  },
  {
    id: 'oh-raw-03',
    slug: 'raw-linen-wreath',
    name: 'Raw Linen Wreath',
    subtitle: 'Tactile wreath, matte finish',
    priceCents: 28000,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Moody botanical texture in low light',
  },
  {
    id: 'oh-velocity-04',
    slug: 'velocity-stem-kit',
    name: 'Velocity Stem Kit',
    subtitle: 'Single-stem capsule, three cuts',
    priceCents: 19500,
    currency: 'USD',
    image:
      'https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Dark rose macro, cinematic lighting',
  },
];
