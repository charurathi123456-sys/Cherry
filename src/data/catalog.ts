export type CategoryFilter = 'all' | 'lip' | 'cheek' | 'skin';
export type CatalogGroup = 'makeup' | 'skincare' | 'perfume';
export type AppPage = 'home' | 'products' | 'holiday' | 'blog' | 'about' | 'contact';

export interface Shade {
  id: string;
  code: string;
  name: string;
  label: string;
  hex: string;
  hasBorder?: boolean;
  undertone: string;
  finish: string;
  description: string;
}

export interface Product {
  id: string;
  category: Exclude<CategoryFilter, 'all'>;
  catalogGroup: CatalogGroup;
  featuredOnHome?: boolean;
  categoryLabel: string;
  bandKicker: string;
  name: string;
  price: number;
  saleDiscountPercent?: number;
  saleLabel?: string;
  size: string;
  cardSpec?: string;
  tagline: string;
  description: string;
  ingredients: string[];
  howToUse: string;
  image: string;
  imageAlt: string;
  shadeIds: string[];
  defaultShadeId: string;
  hideSwatchRowOnCatalog?: boolean;
  fragranceNotes?: {
    top: string;
    heart: string;
    base: string;
  };
}

export interface BagItem {
  key: string;
  productId: string;
  name: string;
  shadeLabel: string;
  shadeHex: string;
  image: string;
  unitPrice: number;
  originalPrice?: number;
  quantity: number;
  promoLabel?: string;
}

export interface SubmittedQuery {
  id: string;
  createdAt: string;
  customerName: string;
  contact: string;
  subject: string;
  message: string;
  itemsSummary?: string;
}

export const ASSETS = {
  lipGlaze: '/src/assets/images/product_lip_glaze_branded_1797882072458.jpg',
  packagingDuo: '/src/assets/images/packaging_story_duo_branded_1797882073539.jpg',
  skinDew: '/src/assets/images/product_skin_dew_branded_1797882075020.jpg',
  cheekBalm: '/src/assets/images/product_cheek_balm_branded_1797882073096.jpg',
  concealer: '/src/assets/images/product_concealer_branded_1797882318418.jpg',
  bbCream: '/src/assets/images/product_bb_cream_branded_1797882318596.jpg',
  foundation: '/src/assets/images/product_foundation_branded_1797882320822.jpg',
  vitcSerum: '/src/assets/images/product_vitc_serum_branded_1797882317950.jpg',
  nightCream: '/src/assets/images/product_night_cream_branded_1797882320807.jpg',
  perfume: '/src/assets/images/product_perfume_branded_1797882319912.jpg',
  editorialLipTint: '/src/assets/images/editorial_lip_tint_1797881719797.jpg',
  aboutAtelierHero: '/src/assets/images/about_atelier_hero_1797882803874.jpg',
  aboutCherriesFormulation: '/src/assets/images/about_cherries_formulation_1797882804695.jpg',
  campaignVideo: '/assets/aistudio/Woman_applying_lip_tint_fed96908_9e15729c.mp4',
} as const;

export const SHADES: Record<string, Shade> = {
  bing: {
    id: 'bing',
    code: '01',
    name: 'Bing Cherry',
    label: '01 · Bing Cherry',
    hex: '#7D111B',
    undertone: 'Neutral cool red',
    finish: 'Sheer glass stain',
    description:
      'Our signature crushed-cherry tint. One swipe gives a quiet bitten flush; two build into rich lacquer.',
  },
  cashmere: {
    id: 'cashmere',
    code: '02',
    name: 'Cashmere Beige',
    label: '02 · Cashmere Beige',
    hex: '#D5C4B2',
    undertone: 'Warm toasted neutral',
    finish: 'Soft satin balm',
    description:
      'A sheer veil of warm sand and honey beige that softens natural lip tone without looking washed out.',
  },
  amarena: {
    id: 'amarena',
    code: '03',
    name: 'Amarena',
    label: '03 · Crushed Amarena',
    hex: '#59000C',
    undertone: 'Deep burgundy berry',
    finish: 'Buildable plum glaze',
    description:
      'Inspired by dark syrup-steeped cherries. Rich depth that melts seamlessly into bare skin.',
  },
  blossom: {
    id: 'blossom',
    code: '04',
    name: 'Blossom',
    label: '04 · Cherry Blossom',
    hex: '#FFDAD8',
    hasBorder: true,
    undertone: 'Cool petal pink',
    finish: 'Dewy luminous wash',
    description:
      'A whisper-soft translucent blush pink that wakes up tired skin for an effortless morning glow.',
  },
  softBeige: {
    id: 'softBeige',
    code: '00',
    name: 'Soft Pearl',
    label: '00 · Soft Pearl',
    hex: '#F2E0CD',
    hasBorder: true,
    undertone: 'Universal champagne',
    finish: 'Transparent glass dew',
    description:
      'Sheer skincare luminosity with zero visible glitter—designed to layer under or over tint.',
  },
  ivory: {
    id: 'ivory',
    code: 'N1',
    name: 'Soft Ivory',
    label: 'N1 · Soft Ivory',
    hex: '#F2E0CD',
    hasBorder: true,
    undertone: 'Light neutral peach',
    finish: 'Second-skin satin',
    description: 'Flexible light shade that adapts seamlessly across fair to light-medium skin.',
  },
  warmSand: {
    id: 'warmSand',
    code: 'N2',
    name: 'Warm Sand',
    label: 'N2 · Warm Sand',
    hex: '#D5C4B2',
    undertone: 'Medium golden neutral',
    finish: 'Second-skin satin',
    description: 'Balanced warm-beige pigment for medium and wheatish undertones with zero cast.',
  },
  deepEspresso: {
    id: 'deepEspresso',
    code: 'N3',
    name: 'Rich Espresso',
    label: 'N3 · Rich Espresso',
    hex: '#5C3D2E',
    undertone: 'Deep warm bronze',
    finish: 'Second-skin satin',
    description: 'Velvety rich brown tone formulated for deep complexions without ashiness.',
  },
  goldenC: {
    id: 'goldenC',
    code: '30ml',
    name: 'Amber Elixir',
    label: '30 ml · 15% Vitamin C',
    hex: '#C47B2B',
    undertone: 'All skin tones',
    finish: 'Fast-absorbing glow',
    description: 'Stabilized 15% ethyl ascorbic acid paired with sour cherry antioxidants.',
  },
  ceramide: {
    id: 'ceramide',
    code: '50ml',
    name: 'Whipped Cream',
    label: '50 ml · Ceramide Rich',
    hex: '#F4F0E8',
    hasBorder: true,
    undertone: 'All skin types',
    finish: 'Plush barrier veil',
    description: 'Rich yet breathable overnight balm cream with triple ceramides.',
  },
  edp50: {
    id: 'edp50',
    code: '50ml',
    name: 'Eau de Parfum',
    label: '50 ml · Black Cherry & Amber',
    hex: '#59000C',
    undertone: 'Warm gourmand woody',
    finish: 'Long-wearing EDP',
    description: 'Dark stewed black cherry lifted by almond blossom and grounded in amber resin.',
  },
};

export const SWATCH_BAR_SHADE_IDS = ['bing', 'cashmere', 'amarena', 'blossom'] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'lip-glaze',
    category: 'lip',
    catalogGroup: 'makeup',
    featuredOnHome: true,
    categoryLabel: 'Lip Tint',
    bandKicker: 'Makeup · Cheek Tint',
    name: 'Lip & Cheek Glaze',
    price: 1850,
    size: '6 ml / 0.2 fl oz',
    tagline: 'Juicy pigment, zero stickiness.',
    description:
      'A weightless skincare-first oil-tint suspended in cold-pressed sour cherry seed oil and plant squalane. Leaves a plump mirror finish that fades into a soft, natural stain.',
    ingredients: [
      'Sour Cherry Seed Oil',
      'Olive-Derived Squalane',
      'Hyaluronic Filling Spheres',
      'Vitamin E',
    ],
    howToUse:
      'Swipe directly across bare lips for sheer shine, or tap two dots high on the cheekbones and blend outward with fingertips.',
    image: ASSETS.lipGlaze,
    imageAlt: 'Cherry Lip and Cheek Glaze tube with logo on travertine stone',
    shadeIds: ['bing', 'cashmere', 'blossom'],
    defaultShadeId: 'bing',
  },
  {
    id: 'cheek-balm',
    category: 'cheek',
    catalogGroup: 'makeup',
    featuredOnHome: true,
    categoryLabel: 'Cheek Balm',
    bandKicker: 'Makeup · Cream Blush',
    name: 'Cheek Balm Compact',
    price: 2150,
    size: '7 g / 0.24 oz · Refillable',
    tagline: 'Melts on contact into bare skin.',
    description:
      'Housed in our signature refillable warm-beige shell, this cushiony balm-to-skin blush blends without brushes and keeps skin supple for up to eight hours.',
    ingredients: [
      'Camellia Japonica Oil',
      'Ceramide NP',
      'Shea Butter Esters',
      'Cherry Fruit Extract',
    ],
    howToUse:
      'Warm the surface gently with clean fingertips and press onto the apples of cheeks. Snap in a refill pod when finished.',
    image: ASSETS.cheekBalm,
    imageAlt: 'Open warm-beige Cherry Cheek Balm Compact with debossed logo',
    shadeIds: ['bing', 'cashmere', 'blossom'],
    defaultShadeId: 'bing',
  },
  {
    id: 'skin-silk-concealer',
    category: 'cheek',
    catalogGroup: 'makeup',
    categoryLabel: 'Concealer',
    bandKicker: 'Makeup · Concealer',
    name: 'Skin-Silk Concealer',
    price: 1650,
    size: '5.5 ml / 0.18 fl oz',
    tagline: 'Brightens quietly, never creases.',
    description:
      'A serum-elastic medium-coverage concealer blended with caffeine and hyaluronic acid to soften under-eye shadows and redness while moving like bare skin.',
    ingredients: [
      'Green Coffee Caffeine',
      'Sodium Hyaluronate',
      'Squalane',
      'Cherry Kernel Oil',
    ],
    howToUse:
      'Dot at the inner and outer corners of the eye or over blemishes, wait ten seconds, and tap smoothly with a ring finger.',
    image: ASSETS.concealer,
    imageAlt: 'Cherry Skin-Silk Concealer bottle on travertine stone',
    shadeIds: ['ivory', 'warmSand', 'deepEspresso'],
    defaultShadeId: 'warmSand',
  },
  {
    id: 'dewy-bb-cream',
    category: 'skin',
    catalogGroup: 'makeup',
    categoryLabel: 'BB Cream',
    bandKicker: 'Makeup · BB Cream',
    name: 'Dewy BB Cream',
    price: 2250,
    size: '35 ml / 1.18 fl oz',
    tagline: 'Breathable tone with skincare slip.',
    description:
      'Sheer-to-light skin tint that evens redness and adds quiet radiance without masking natural texture or freckles.',
    ingredients: [
      'Plant Squalane',
      'Niacinamide',
      'Centella Asiatica',
      'Mineral Iron Oxides',
    ],
    howToUse:
      'Smooth a pea-sized ribbon over moisturized skin using fingertips, building lightly across the center of the face.',
    image: ASSETS.bbCream,
    imageAlt: 'Cherry Dewy BB Cream squeeze tube with swatch on travertine',
    shadeIds: ['ivory', 'warmSand', 'deepEspresso'],
    defaultShadeId: 'warmSand',
  },
  {
    id: 'velvet-skin-foundation',
    category: 'cheek',
    catalogGroup: 'makeup',
    categoryLabel: 'Foundation',
    bandKicker: 'Makeup · Foundation',
    name: 'Velvet Skin Foundation',
    price: 3150,
    size: '30 ml / 1.0 fl oz',
    tagline: 'Soft-focus satin that lasts all day.',
    description:
      'Buildable medium coverage suspended in a hydrating botanical emulsion. Blurs pores softly with a natural skin-like satin finish—never flat, never heavy.',
    ingredients: [
      'Fermented Cherry Extract',
      'Polyglutamic Acid',
      'Bamboo Silica',
      'Vitamin E',
    ],
    howToUse:
      'Pump once onto the back of your hand and blend outward from the center of the face with a damp sponge or brush.',
    image: ASSETS.foundation,
    imageAlt: 'Cherry Velvet Skin Foundation frosted glass pump bottle',
    shadeIds: ['ivory', 'warmSand', 'deepEspresso'],
    defaultShadeId: 'warmSand',
  },
  {
    id: 'skin-dew',
    category: 'skin',
    catalogGroup: 'skincare',
    featuredOnHome: true,
    categoryLabel: 'Skin Dew',
    bandKicker: 'Skincare · Botanical Serum',
    name: 'Cherry Skin Dew Serum',
    price: 2450,
    saleDiscountPercent: 20,
    saleLabel: '20% Off Skincare Sale',
    size: '30 ml / 1.0 fl oz',
    cardSpec: '30 ml · Hydrating Elixir',
    tagline: 'Glass-skin radiance in two drops.',
    description:
      'An oil-serum hybrid formulated to sit quietly beneath lip and cheek color. Infused with niacinamide and pearl-free light diffusers for a rested, hydrated sheen.',
    ingredients: [
      '5% Niacinamide',
      'Fermented Cherry Blossom',
      'Glycerin + Betaine',
      'Jojoba Esters',
    ],
    howToUse:
      'Press 1–2 drops onto clean, moisturized skin as the final step of your skincare ritual or tap onto cheekbones over balm.',
    image: ASSETS.skinDew,
    imageAlt: 'Frosted glass dropper bottle of Cherry Skin Dew serum with logo',
    shadeIds: ['softBeige', 'blossom'],
    defaultShadeId: 'softBeige',
    hideSwatchRowOnCatalog: true,
  },
  {
    id: 'vit-c-cherry-elixir',
    category: 'skin',
    catalogGroup: 'skincare',
    categoryLabel: 'Brightening Serum',
    bandKicker: 'Skincare · Brightening Serum',
    name: 'Vitamin C + Cherry Elixir',
    price: 2650,
    size: '30 ml / 1.01 fl oz',
    cardSpec: '30 ml · 15% Vitamin C',
    tagline: 'Brighter, calmer morning tone.',
    description:
      'Gentle 15% stabilized Vitamin C combined with antioxidant-rich acerola cherry to visibly brighten dullness and soften post-blemish marks without stinging.',
    ingredients: [
      '15% Ethyl Ascorbic Acid',
      'Acerola Cherry Extract',
      'Ferulic Acid',
      'Panthenol B5',
    ],
    howToUse:
      'Apply 3–4 drops every morning to clean, slightly damp skin before moisturizer and daily sunscreen.',
    image: ASSETS.vitcSerum,
    imageAlt: 'Cherry Vitamin C Elixir amber glass dropper bottle on travertine stone',
    shadeIds: ['goldenC'],
    defaultShadeId: 'goldenC',
    hideSwatchRowOnCatalog: true,
  },
  {
    id: 'barrier-glow-cream',
    category: 'skin',
    catalogGroup: 'skincare',
    categoryLabel: 'Night Cream',
    bandKicker: 'Skincare · Night Cream',
    name: 'Barrier Glow Cream',
    price: 2750,
    size: '50 ml / 1.7 fl oz',
    cardSpec: '50 ml · Ceramide Rich',
    tagline: 'Overnight cushion for resilient skin.',
    description:
      'A plush, fragrance-free ceramic jar night moisturizer powered by three skin-identical ceramides, oat lipids, and cherry seed butter to seal in overnight hydration.',
    ingredients: [
      'Ceramide NP, AP & EOP',
      'Colloidal Oat Lipids',
      'Sour Cherry Seed Butter',
      'Madecassoside',
    ],
    howToUse:
      'Smooth a generous pearl over serum each evening across face and neck for calm, rested morning skin.',
    image: ASSETS.nightCream,
    imageAlt: 'Cherry Barrier Glow Cream ceramic jar with cherry-red lacquer lid',
    shadeIds: ['ceramide'],
    defaultShadeId: 'ceramide',
    hideSwatchRowOnCatalog: true,
  },
  {
    id: 'cherry-eau-de-parfum',
    category: 'skin',
    catalogGroup: 'perfume',
    categoryLabel: 'Eau de Parfum',
    bandKicker: 'Fragrance · Eau de Parfum',
    name: 'Cherry Eau de Parfum',
    price: 4850,
    size: '50 ml / 1.7 fl oz',
    cardSpec: '50 ml · Black Cherry & Amber',
    tagline: 'Dark fruit wrapped in warm skin amber.',
    description:
      'Our signature fine fragrance balances crushed black cherry and bitter almond against soft blossom petals, settling close to the skin on creamy sandalwood and amber resin.',
    ingredients: [
      'Black Cherry Accord',
      'Almond Blossom',
      'Sandalwood Heart',
      'Warm Amber Resin',
    ],
    howToUse:
      'Mist lightly onto warm pulse points—wrists, collarbone, and behind the ears—letting the drydown settle without rubbing.',
    image: ASSETS.perfume,
    imageAlt: 'Cherry Eau de Parfum heavy glass flacon with rounded lacquer cap',
    shadeIds: ['edp50'],
    defaultShadeId: 'edp50',
    hideSwatchRowOnCatalog: true,
    fragranceNotes: {
      top: 'Black Cherry · Pink Pepper',
      heart: 'Almond Blossom · Rosewater',
      base: 'Warm Amber · Sandalwood',
    },
  },
];

export const HOME_PRODUCTS = PRODUCTS.filter((p) => p.featuredOnHome);
export const MAKEUP_PRODUCTS = PRODUCTS.filter((p) => p.catalogGroup === 'makeup');
export const SKINCARE_PRODUCTS = PRODUCTS.filter((p) => p.catalogGroup === 'skincare');
export const PERFUME_PRODUCTS = PRODUCTS.filter((p) => p.catalogGroup === 'perfume');

export const HOLIDAY_DUO_REGULAR_PRICE = 4000;
export const HOLIDAY_DUO_DISCOUNT_PERCENT = 25;
export const HOLIDAY_DUO_PRICE = Math.round(
  HOLIDAY_DUO_REGULAR_PRICE * (1 - HOLIDAY_DUO_DISCOUNT_PERCENT / 100)
);

export const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Rituals' },
  { id: 'lip', label: 'Lip Tints' },
  { id: 'cheek', label: 'Cheek Balms' },
  { id: 'skin', label: 'Skin Dew' },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getEffectivePrice(product: Product): number {
  if (!product.saleDiscountPercent) return product.price;
  return Math.round(product.price * (1 - product.saleDiscountPercent / 100));
}
