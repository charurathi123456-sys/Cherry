import { ASSETS } from './catalog';

export type BlogTopic = 'all' | 'skincare' | 'makeup' | 'perfume' | 'rituals';

export interface ArticleSection {
  heading?: string;
  body: string;
  linkLabel?: string;
  linkPath?: string;
}

export interface BlogArticle {
  id: Exclude<BlogTopic, 'all'>;
  topicLabel: string;
  title: string;
  excerpt: string;
  author: string;
  readTime: string;
  publishedDate: string;
  image: string;
  imageAlt: string;
  keywords: string[];
  relatedProductId: string;
  relatedProductName: string;
  sections: ArticleSection[];
}

export const BLOG_TABS: { id: BlogTopic; label: string }[] = [
  { id: 'all', label: 'All (4)' },
  { id: 'skincare', label: 'Skincare' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'perfume', label: 'Perfume' },
  { id: 'rituals', label: 'Beauty Rituals' },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'skincare',
    topicLabel: 'Skincare & Actives',
    title: 'The Calm Skincare Routine: Vitamin C, Hyaluronic Acid & Barrier Truths',
    excerpt:
      'A focused skincare routine outperforms a crowded shelf. Here is how vitamin C and hyaluronic acid work together with cherry seed oil for lasting beauty.',
    author: 'Dr. Meera Nair',
    readTime: '4 min read',
    publishedDate: '12 Dec 2026',
    image: ASSETS.aboutCherriesFormulation,
    imageAlt: 'Fresh Bing cherries beside glowing botanical serum droplets on travertine stone',
    keywords: ['Skincare', 'Skincare routine', 'Vitamin C', 'Hyaluronic acid', 'Beauty'],
    relatedProductId: 'vit-c-cherry-elixir',
    relatedProductName: 'Vitamin C + Cherry Elixir',
    sections: [
      {
        heading: 'Why a simple skincare routine wins',
        body: 'In modern beauty, it is easy to confuse a ten-step shelf with healthy skin. Over-layering exfoliating acids strips protective lipids faster than your barrier can recover, causing tightness and irritation. A dependable skincare routine needs only four steady steps: a gentle cleanse, a targeted treatment serum, lasting hydration, and daily sun protection.',
        linkLabel: 'See our full skincare collection',
        linkPath: '/shop',
      },
      {
        heading: 'Morning radiance with vitamin C',
        body: 'Vitamin C is one of the most researched antioxidants in skincare. Applied each morning under sunscreen, stabilized vitamin C brightens dull tone, softens lingering spots, and helps defend skin against urban stress. Pairing ethyl ascorbic acid with acerola cherry extract delivers that luminosity gently, without stinging sensitive cheeks.',
        linkLabel: 'Explore Vitamin C + Cherry Elixir',
        linkPath: '/shop/vitamin-c',
      },
      {
        heading: 'Plump hydration from hyaluronic acid',
        body: 'Hyaluronic acid acts like a quiet moisture magnet, binding water close to the surface so fine dehydration lines soften immediately. Always press hyaluronic acid onto slightly damp skin, then seal it with a botanical oil or ceramide cream so hydration stays locked in throughout dry indoor days.',
        linkLabel: 'Try Cherry Skin Dew Serum',
        linkPath: '/shop/skin-dew',
      },
      {
        heading: 'Evening recovery',
        body: 'Keep nights calm. Wash away sunscreen and dust with lukewarm water, press in a hydrating serum, and finish with a lipid-rich night cream so your barrier resets smoothly while you sleep.',
        linkLabel: 'Shop Barrier Glow Cream or save 25% on the Glow Trio',
        linkPath: '/sale',
      },
    ],
  },
  {
    id: 'makeup',
    topicLabel: 'Makeup Guide',
    title: 'Makeup Based on Skin Tone: Undertones, Makeup Cons & Brush Tips',
    excerpt:
      'Choosing makeup based on skin tone saves guesswork—plus an honest look at common makeup cons and when to reach for a makeup brush instead of fingertips.',
    author: 'Rhea Kapoor',
    readTime: '5 min read',
    publishedDate: '08 Dec 2026',
    image: ASSETS.lipGlaze,
    imageAlt: 'Cherry Lip and Cheek Glaze tube with a glossy cherry swatch on stone',
    keywords: ['Makeup', 'Makeup based on skin tone', 'Makeup cons', 'Makeup brush', 'Beauty'],
    relatedProductId: 'lip-glaze',
    relatedProductName: 'Lip & Cheek Glaze',
    sections: [
      {
        heading: 'Choosing makeup based on skin tone',
        body: 'Natural beauty shines brightest when pigment harmonizes with undertone rather than fighting it. Fair and cool undertones come alive in soft petal pinks and sheer berry reds; medium golden and wheatish complexions glow in toasted cashmere beige and true Bing cherry; deep complexions look radiant in rich crushed amarena, plum, and warm bronze tones that never turn ashy.',
        linkLabel: 'Explore Lip & Cheek Glaze shades',
        linkPath: '/shop/lip-glaze',
      },
      {
        heading: 'Honest makeup cons worth knowing',
        body: 'Every formula involves trade-offs. Long-wear matte foundations control shine during long events, yet two common makeup cons are creasing around dry areas and feeling heavy by evening. On the flip side, sheer dewy tints feel weightless and look fresh in daylight, but may need one quick midday tap in humid weather. Knowing those makeup cons helps you prep with serum first and apply only where you need coverage.',
        linkLabel: 'Read how to build a hydrating skincare routine',
        linkPath: '/blog/skincare',
      },
      {
        heading: 'Fingertips vs. a makeup brush',
        body: 'Cream blush and lip glaze melt effortlessly with warm fingertips for a natural, second-skin flush. Reach for a densely packed makeup brush when you want crisp symmetry around the nose, even foundation blending across pores, or soft diffused edges around dark eye shadows. Cleaning each makeup brush weekly also keeps pigment pure and bristles soft.',
        linkLabel: 'Explore Velvet Skin Foundation',
        linkPath: '/shop/foundation',
      },
    ],
  },
  {
    id: 'perfume',
    topicLabel: 'Perfume & Scent',
    title: 'Perfume, Fragrance & Body Odour: How Cherry Notes Stay Fresh All Day',
    excerpt:
      'Understand how fine perfume and layered fragrance complement natural skin odour—and why black cherry and amber feel crisp from morning until night.',
    author: 'Kabir Sen',
    readTime: '4 min read',
    publishedDate: '02 Dec 2026',
    image: ASSETS.perfume,
    imageAlt: 'Cherry Eau de Parfum red glass flacon with rounded lacquer cap',
    keywords: ['Perfume', 'Fragrance', 'Odour', 'Beauty'],
    relatedProductId: 'cherry-eau-de-parfum',
    relatedProductName: 'Cherry Eau de Parfum',
    sections: [
      {
        heading: 'Modern cherry perfume vs. sugary sprays',
        body: 'Early fruit fragrance blends often smelled flat and candy-sweet. Today’s fine perfume balances tart Morello cherry skin with pink pepper, almond blossom, and warm sandalwood—creating an intimate scent trail that feels polished for daytime offices as well as late-evening dinners.',
        linkLabel: 'Shop Cherry Eau de Parfum',
        linkPath: '/shop/perfume',
      },
      {
        heading: 'How fragrance works with natural odour',
        body: 'Heavy perfume sprayed directly over sweat never masks body odour effectively; sharp synthetic notes can actually clash and feel overwhelming. The cleanest approach starts with breathable cotton layers, gentle cleansing, and an unscented deodorant or balm on pulse points before misting fragrance lightly onto cool, clean skin.',
        linkLabel: 'Read clean shelf and odour-care habits',
        linkPath: '/blog/rituals',
      },
      {
        heading: 'Making your fragrance linger gently',
        body: 'Dry skin absorbs aromatic oils quickly. Press an unscented hydrating moisturizer onto wrists and collarbones first, apply two light spritzes of perfume from six inches away, and avoid rubbing your wrists together so delicate top notes stay intact longer.',
        linkLabel: 'Save 25% on The Velvet Scent & Stain Edit',
        linkPath: '/sale',
      },
    ],
  },
  {
    id: 'rituals',
    topicLabel: 'Beauty Rituals',
    title: 'Clean Shelf Habits: Keeping Skincare, Makeup Brushes & Perfume Fresh',
    excerpt:
      'Simple storage and hygiene rituals protect active vitamin C, eliminate makeup brush odour, and keep refillable beauty vessels looking timeless.',
    author: 'Ananya Rao',
    readTime: '3 min read',
    publishedDate: '25 Nov 2026',
    image: ASSETS.packagingDuo,
    imageAlt: 'Refillable Cherry beauty compacts, refill pods, and lip tint on stone',
    keywords: ['Beauty', 'Skincare routine', 'Makeup', 'Makeup brush', 'Perfume', 'Odour'],
    relatedProductId: 'cheek-balm',
    relatedProductName: 'Cheek Balm Compact',
    sections: [
      {
        heading: 'Wash every makeup brush to prevent odour and breakouts',
        body: 'Residue from foundation, facial oils, and humidity collects quietly inside dense bristles. A damp, unwashed makeup brush can develop an unpleasant odour and transfer bacteria straight onto freshly cleansed skin—one of the most overlooked makeup cons in everyday beauty routines. Swirl brushes in mild, fragrance-free soap once a week and dry them flat.',
        linkLabel: 'See our makeup & brush guide',
        linkPath: '/blog/makeup',
      },
      {
        heading: 'Protect vitamin C and hyaluronic acid from bathroom steam',
        body: 'Heat and direct sunlight accelerate oxidation in vitamin C serums and weaken fine fragrance oils over time. Store active bottles and your favorite perfume in a cool, shaded cabinet rather than beside a sunny windowsill or steaming shower so every drop keeps its original texture, scent, and potency.',
        linkLabel: 'Shop Vitamin C + Cherry Elixir',
        linkPath: '/shop/vitamin-c',
      },
      {
        heading: 'Refillable glass for a calmer skincare routine',
        body: 'Keeping fewer, multi-use staples in weighted refillable compacts cuts clutter and removes single-use plastic from your shelf. When a balm or glaze finishes, swap only the inner pod—making your daily skincare routine and makeup bag lighter, cleaner, and far easier to maintain.',
        linkLabel: 'Explore Cherry refillable compacts',
        linkPath: '/about',
      },
    ],
  },
];
