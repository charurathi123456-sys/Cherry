import { AppPage, PRODUCTS } from '../data/catalog';
import { BLOG_ARTICLES, BlogArticle } from '../data/blog';

export const PAGE_PATHS: Record<AppPage, string> = {
  home: '/',
  products: '/shop',
  holiday: '/sale',
  blog: '/blog',
  about: '/about',
  contact: '/contact',
};

export const PAGE_TITLES: Record<AppPage, string> = {
  home: 'Cherry — Skincare-Infused Makeup & Serums',
  products: 'Shop Makeup, Skincare & Perfume — Cherry',
  holiday: 'Christmas Sale: 25% Off Combos — Cherry',
  blog: 'The Cherry Journal: Skincare & Beauty Blog',
  about: 'About Us: Refillable Botanical Beauty — Cherry',
  contact: 'Contact Our Mumbai Atelier & Support — Cherry',
};

export const PRODUCT_SLUGS: Record<string, string> = {
  'lip-glaze': 'lip-glaze',
  'cheek-balm': 'cheek-balm',
  'skin-silk-concealer': 'concealer',
  'dewy-bb-cream': 'bb-cream',
  'velvet-skin-foundation': 'foundation',
  'skin-dew': 'skin-dew',
  'vit-c-cherry-elixir': 'vitamin-c',
  'barrier-glow-cream': 'night-cream',
  'cherry-eau-de-parfum': 'perfume',
};

const SLUG_TO_PRODUCT_ID: Record<string, string> = Object.entries(
  PRODUCT_SLUGS
).reduce<Record<string, string>>((acc, [id, slug]) => {
  acc[slug] = id;
  acc[id] = id;
  return acc;
}, {});

export const ARTICLE_SLUGS: Record<BlogArticle['id'], string> = {
  skincare: 'skincare',
  makeup: 'makeup',
  perfume: 'perfume',
  rituals: 'rituals',
};

const LEGACY_ARTICLE_SLUGS: Record<string, BlogArticle['id']> = {
  'skincare-routine': 'skincare',
  'makeup-skin-tone': 'makeup',
  'perfume-fragrance': 'perfume',
  'beauty-rituals': 'rituals',
};

const SLUG_TO_ARTICLE_ID: Record<string, BlogArticle['id']> = {
  ...Object.entries(ARTICLE_SLUGS).reduce<Record<string, BlogArticle['id']>>(
    (acc, [id, slug]) => {
      acc[slug] = id as BlogArticle['id'];
      return acc;
    },
    {}
  ),
  ...LEGACY_ARTICLE_SLUGS,
};

export interface ParsedRoute {
  page: AppPage;
  productId: string | null;
  articleId: BlogArticle['id'] | null;
}

export function getPagePath(page: AppPage): string {
  return PAGE_PATHS[page];
}

export function getProductPath(productId: string): string {
  const slug = PRODUCT_SLUGS[productId] || productId;
  return `/shop/${slug}`;
}

export function getArticlePath(articleId: BlogArticle['id']): string {
  return `/blog/${ARTICLE_SLUGS[articleId]}`;
}

export function getCanonicalPath(parsed: ParsedRoute): string {
  if (parsed.productId) return getProductPath(parsed.productId);
  if (parsed.page === 'blog' && parsed.articleId) return getArticlePath(parsed.articleId);
  return getPagePath(parsed.page);
}

export function parseRoute(rawPathname: string): ParsedRoute {
  const cleaned = rawPathname.toLowerCase().replace(/\/+$/, '') || '/';

  if (cleaned === '/' || cleaned === '/home') {
    return { page: 'home', productId: null, articleId: null };
  }
  if (cleaned === '/shop' || cleaned === '/products') {
    return { page: 'products', productId: null, articleId: null };
  }
  if (cleaned.startsWith('/shop/') || cleaned.startsWith('/products/')) {
    const slug = cleaned.replace(/^\/(?:shop|products)\//, '');
    const productId = SLUG_TO_PRODUCT_ID[slug] || null;
    const match = productId ? PRODUCTS.find((p) => p.id === productId) : null;
    return {
      page: 'products',
      productId: match ? match.id : null,
      articleId: null,
    };
  }
  if (cleaned === '/sale' || cleaned === '/christmas-sale' || cleaned === '/holiday') {
    return { page: 'holiday', productId: null, articleId: null };
  }
  if (cleaned === '/blog') {
    return { page: 'blog', productId: null, articleId: null };
  }
  if (cleaned.startsWith('/blog/')) {
    const slug = cleaned.slice('/blog/'.length);
    const articleId = SLUG_TO_ARTICLE_ID[slug] || null;
    return { page: 'blog', productId: null, articleId };
  }
  if (cleaned === '/about') {
    return { page: 'about', productId: null, articleId: null };
  }
  if (cleaned === '/contact') {
    return { page: 'contact', productId: null, articleId: null };
  }

  return { page: 'home', productId: null, articleId: null };
}

export function pushRoute(path: string, title?: string): void {
  if (typeof window === 'undefined') return;
  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path);
  }
  if (title) {
    document.title = title;
  }
}

export function replaceRoute(path: string): void {
  if (typeof window === 'undefined') return;
  if (window.location.pathname !== path || window.location.search || window.location.hash) {
    window.history.replaceState({}, '', path);
  }
}

export function getRouteTitle(parsed: ParsedRoute): string {
  if (parsed.productId) {
    const product = PRODUCTS.find((p) => p.id === parsed.productId);
    if (product) return `${product.name} — Cherry`;
  }
  if (parsed.articleId) {
    const article = BLOG_ARTICLES.find((a) => a.id === parsed.articleId);
    if (article) return `${article.topicLabel} — Cherry Blog`;
  }
  return PAGE_TITLES[parsed.page];
}
