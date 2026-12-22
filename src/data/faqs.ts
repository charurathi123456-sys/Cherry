export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel?: string;
  linkPath?: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'what-is-skincare-infused',
    question: 'What makes Cherry makeup skincare-infused?',
    answer:
      'Every lip tint, cheek balm, concealer, and foundation is suspended in cold-pressed sour cherry seed oil, plant squalane, and hyaluronic acid instead of heavy waxes. Color melts into bare skin while supporting long-lasting hydration.',
    linkLabel: 'Explore all products',
    linkPath: '/shop',
  },
  {
    id: 'how-choose-shade',
    question: 'How do I pick the right makeup shade for my skin tone?',
    answer:
      'Cool undertones suit petal pink and sheer berry tones like Blossom; warm golden and wheatish skin glows in Bing Cherry and Cashmere Beige; deep complexions shine in Crushed Amarena and Rich Espresso.',
    linkLabel: 'Read our skin-tone makeup guide',
    linkPath: '/blog/makeup',
  },
  {
    id: 'refillable-compacts',
    question: 'Are Cherry compacts and serum vessels refillable?',
    answer:
      'Yes. Our Cheek Balm Compact and weighted glass vessels are engineered to stay on your shelf—once finished, simply swap the inner pod without replacing the outer shell.',
    linkLabel: 'Learn about our refillable craft',
    linkPath: '/about',
  },
  {
    id: 'christmas-sale-combos',
    question: 'Which combos are included in the 25% off Christmas Sale?',
    answer:
      'Three curated sets are 25% off: The Lip & Cheek Duo, The Glass-Skin Glow Trio (featuring Vitamin C + Cherry Elixir, Skin Dew, and Barrier Glow Cream), and The Velvet Scent & Stain Edit with Eau de Parfum.',
    linkLabel: 'View Christmas Sale combos',
    linkPath: '/sale',
  },
  {
    id: 'sensitive-skin-safety',
    question: 'Are Cherry skincare and makeup formulas safe for sensitive skin?',
    answer:
      'All Cherry skincare and color formulas are vegan, dermatologist-tested, and free from parabens and cyclic silicones. Our Barrier Glow Cream and Skin Dew Serum are also fragrance-free.',
    linkLabel: 'Read our calm skincare guide',
    linkPath: '/blog/skincare',
  },
];

export const BLOG_FAQS: FaqItem[] = [
  {
    id: 'vit-c-and-hyaluronic',
    question: 'Can I layer vitamin C and hyaluronic acid in the same skincare routine?',
    answer:
      'Yes. Apply stabilized vitamin C in the morning first to brighten dull tone, then press hyaluronic acid onto slightly damp skin to pull in hydration before sealing with moisturizer and daily sunscreen.',
    linkLabel: 'Shop Vitamin C + Cherry Elixir',
    linkPath: '/shop/vitamin-c',
  },
  {
    id: 'makeup-cons-avoid',
    question: 'What are the most common makeup cons and how do I prevent them?',
    answer:
      'Heavy caking, dry-patch creasing, and dull afternoon wear usually happen when thick pigment sits over dehydrated skin. Prep with a hydrating serum first, use sheer buildable layers, and clean your makeup brush weekly.',
    linkLabel: 'Shop Cherry Skin Dew Serum',
    linkPath: '/shop/skin-dew',
  },
  {
    id: 'brush-odour-care',
    question: 'How often should I wash my makeup brush to prevent odour?',
    answer:
      'Wash cream and foundation brushes once a week with a gentle fragrance-free cleanser, then dry them flat away from bathroom steam. Regular rinsing eliminates lingering odour and keeps pigment smooth.',
    linkLabel: 'Read clean shelf habits',
    linkPath: '/blog/rituals',
  },
  {
    id: 'perfume-vs-body-odour',
    question: 'Does perfume mask body odour or should I layer fragrance differently?',
    answer:
      'Fine perfume should never be sprayed over sweat, because sharp top notes clash with natural odour. Start with clean skin and an unscented moisturizer on pulse points, then apply two light spritzes of fragrance.',
    linkLabel: 'Shop Cherry Eau de Parfum',
    linkPath: '/shop/perfume',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    id: 'reply-time',
    question: 'How quickly does the Cherry Mumbai studio reply to inquiries?',
    answer:
      'Our specialists reply to shade-matching, order, and wholesale questions within one business day, Monday through Saturday from 10:00 AM to 7:00 PM IST.',
  },
  {
    id: 'shade-match-help',
    question: 'Can you help match my lip, cheek, or foundation shade remotely?',
    answer:
      'Yes. Share your undertone or a quick description of your usual foundation shade in the form above, and our studio will suggest your closest Lip & Cheek Glaze, Concealer, or BB Cream match.',
    linkLabel: 'Read makeup based on skin tone',
    linkPath: '/blog/makeup',
  },
  {
    id: 'visit-atelier',
    question: 'Can I test perfumes and pick up refill pods at the Mumbai atelier?',
    answer:
      'Yes. You can test the full lineup—including Cherry Eau de Parfum and all cheek balm refills—at 14, Kala Ghoda Lane, Fort, Mumbai 400001 during studio hours.',
    linkLabel: 'Browse products before visiting',
    linkPath: '/shop',
  },
  {
    id: 'holiday-gifting',
    question: 'Do the Christmas Sale combos come ready for gifting?',
    answer:
      'Every combo on our Christmas Sale page ships in keepsake refillable packaging with the 25% discount applied automatically—no promo code needed.',
    linkLabel: 'See all 3 Christmas combos',
    linkPath: '/sale',
  },
];
