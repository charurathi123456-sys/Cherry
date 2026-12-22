import { AppPage } from '../data/catalog';
import { BlogArticle } from '../data/blog';

export const PAGE_META_DESCRIPTIONS: Record<AppPage, string> = {
  home: 'Cherry skincare-infused makeup, vitamin C serums, refillable cheek balms & black cherry perfume. Vegan beauty crafted for daily glow.',
  products:
    'Shop Cherry makeup, skincare serums, ceramide night cream & Eau de Parfum—hydrating, vegan formulas in refillable glass vessels.',
  holiday:
    'Save 25% on 3 Cherry Christmas Sale gift combos: Lip & Cheek Duo, Glass-Skin Glow Trio & Eau de Parfum set in refillable packaging.',
  blog:
    'Cherry beauty blog: guides on skincare routine, vitamin C, hyaluronic acid, makeup based on skin tone, brushes, perfume & odour care.',
  about:
    'Why Cherry crafts refillable vegan makeup & skincare with cold-pressed cherry seed oil and squalane across Mumbai and Seoul.',
  contact:
    'Contact Cherry Mumbai Atelier for shade matching, refill pods, orders & gifting. 14 Kala Ghoda Lane, Fort—replies in one day.',
};

export const PRODUCT_META_DESCRIPTIONS: Record<string, string> = {
  'lip-glaze':
    'Cherry Lip & Cheek Glaze: weightless oil-tint with cherry seed oil, squalane & hyaluronic acid for juicy, non-sticky lip color.',
  'cheek-balm':
    'Cherry Cheek Balm Compact: refillable cream blush with ceramides & cherry extract that melts smoothly into skin for 8-hour glow.',
  'skin-silk-concealer':
    'Skin-Silk Concealer: hydrating makeup concealer with caffeine & hyaluronic acid that brightens under-eyes without creasing.',
  'dewy-bb-cream':
    'Cherry Dewy BB Cream: breathable sheer skin tint with niacinamide & squalane for smooth, radiant everyday makeup coverage.',
  'velvet-skin-foundation':
    'Velvet Skin Foundation: buildable satin makeup foundation with fermented cherry extract & polyglutamic acid for lasting comfort.',
  'skin-dew':
    'Cherry Skin Dew Serum: hydrating skincare oil-serum with 5% niacinamide & cherry blossom for glassy radiance under makeup.',
  'vit-c-cherry-elixir':
    'Vitamin C + Cherry Elixir: gentle 15% vitamin C skincare serum with acerola cherry & ferulic acid to brighten dull skin tone.',
  'barrier-glow-cream':
    'Barrier Glow Cream: fragrance-free skincare night cream with triple ceramides & oat lipids for deep overnight hydration.',
  'cherry-eau-de-parfum':
    'Cherry Eau de Parfum: fine black cherry perfume with almond blossom, sandalwood & warm amber for a fresh, long-wearing fragrance.',
};

export const ARTICLE_META_DESCRIPTIONS: Record<BlogArticle['id'], string> = {
  skincare:
    'Simple skincare routine guide: how to layer vitamin C, hyaluronic acid & ceramide cream for calm, glowing everyday beauty.',
  makeup:
    'Makeup based on skin tone: undertone matching, honest makeup cons & when to use a makeup brush versus fingertips for clean blends.',
  perfume:
    'Perfume, fragrance & body odour guide: how to layer black cherry Eau de Parfum on clean skin so your scent stays fresh all day.',
  rituals:
    'Beauty hygiene guide: wash your makeup brush to stop odour, protect vitamin C & hyaluronic acid, and keep your skincare shelf fresh.',
};
