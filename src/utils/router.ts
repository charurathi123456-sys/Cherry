import { AppPage, PRODUCTS } from '../data/catalog';
import { BLOG_ARTICLES, BlogArticle } from '../data/blog';

export const PAGE_PATHS: Record<AppPage, string> = {
  home: '/',
  products: '/products',
  holiday: '/christmas-sale',
  blog: '/blog',
  about: '/about',
  contact: '/contact',
};

export const PAGE_TITLES: Record<AppPage, string> = {
  home: 'Cherry — Skincare-Infused Makeup',
  products: 'Products — Cherry',
  holiday: 'Christmas Sale (25% Off) — Cherry',
  blog: 'Blog — Cherry',
  about: 'About Us — Cherry',
  contact: 'Contact Us — Cherry',
};

export const ARTICLE_SLUGS: Record<BlogArticle['id'], string> = {
  skincare: 'skincare-routine',
  makeup: 'makeup-skin-tone',
  perfume: 'perfume-fragrance',
  rituals: 'beauty-rituals',
};

const SLUG_TO_ARTICLE_ID: Record<string, BlogArticle['id']> = Object.entries(
  ARTICLE_SLUGS
).reduce<Record<string, BlogArticle['id']>>((acc, [id, slug]) => {
  acc[slug] = id as BlogArticle['id'];
  return acc;
}, {});

export interface ParsedRoute {
  page: AppPage;
  productId: string | null;
  articleId: BlogArticle['id'] | null;
}

export function getPagePath(page: AppPage): string {
  return PAGE_PATHS[page];
}

export function getProductPath(productId: string): string {
  return `/products/${productId}`;
}

export function getArticlePath(articleId: BlogArticle['id']): string {
  return `/blog/${ARTICLE_SLUGS[articleId]}`;
}

export function parseRoute(rawPathname: string): ParsedRoute {
  const cleaned = rawPathname.replace(/\/+$/, '') || '/';

  if (cleaned === '/') {
    return { page: 'home', productId: null, articleId: null };
  }
  if (cleaned === '/products') {
    return { page: 'products', productId: null, articleId: null };
  }
  if (cleaned.startsWith('/products/')) {
    const slug = cleaned.slice('/products/'.length);
    const match = PRODUCTS.find((p) => p.id === slug);
    return {
      page: 'products',
      productId: match ? match.id : null,
      articleId: null,
    };
  }
  if (cleaned === '/christmas-sale' || cleaned === '/holiday') {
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
