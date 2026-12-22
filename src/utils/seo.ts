import {
  ASSETS,
  AppPage,
  HOME_PRODUCTS,
  PRODUCTS,
  Product,
  getEffectivePrice,
} from '../data/catalog';
import { BLOG_ARTICLES, BlogArticle } from '../data/blog';
import { PAGE_TITLES, getArticlePath, getPagePath, getProductPath } from './router';

const SCHEMA_SCRIPT_ID = 'cherry-page-schema';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(url: string): void {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(graph: Record<string, unknown>[]): void {
  let script = document.getElementById(SCHEMA_SCRIPT_ID) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = SCHEMA_SCRIPT_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}

function toAbsoluteUrl(origin: string, path: string): string {
  if (path.startsWith('http')) return path;
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`;
}

function parsePublishedIso(displayDate: string): string {
  const parsed = new Date(displayDate);
  if (Number.isNaN(parsed.getTime())) return '2026-12-01';
  return parsed.toISOString().slice(0, 10);
}

function buildProductSchema(origin: string, product: Product): Record<string, unknown> {
  const price = getEffectivePrice(product);
  return {
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: toAbsoluteUrl(origin, product.image),
    sku: product.id,
    category: product.categoryLabel,
    brand: {
      '@type': 'Brand',
      name: 'Cherry',
    },
    url: toAbsoluteUrl(origin, getProductPath(product.id)),
    offers: {
      '@type': 'Offer',
      url: toAbsoluteUrl(origin, getProductPath(product.id)),
      priceCurrency: 'INR',
      price: String(price),
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Cherry',
      },
    },
  };
}

function buildBreadcrumb(
  origin: string,
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(origin, item.path),
    })),
  };
}

function buildArticleSchema(origin: string, article: BlogArticle): Record<string, unknown> {
  return {
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    image: toAbsoluteUrl(origin, article.image),
    keywords: article.keywords.join(', '),
    datePublished: parsePublishedIso(article.publishedDate),
    dateModified: parsePublishedIso(article.publishedDate),
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@id': `${origin}/#organization`,
      '@type': 'Organization',
      name: 'Cherry',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': toAbsoluteUrl(origin, getArticlePath(article.id)),
    },
  };
}

export function applyRouteSeo(
  page: AppPage,
  detailProduct: Product | null,
  activeArticleId: BlogArticle['id'] | null
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const origin = window.location.origin;
  const organizationNode: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: 'Cherry',
    url: `${origin}/`,
    email: 'hello@cherrybeauty.in',
    telephone: '+91 22 4890 1120',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14, Kala Ghoda Lane, Fort',
      addressLocality: 'Mumbai',
      postalCode: '400001',
      addressCountry: 'IN',
    },
  };

  if (detailProduct) {
    const title = `${detailProduct.name} — Cherry`;
    const canonical = toAbsoluteUrl(origin, getProductPath(detailProduct.id));
    document.title = title;
    upsertCanonical(canonical);
    upsertMeta('name', 'description', detailProduct.description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', detailProduct.description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:type', 'product');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', detailProduct.description);

    setJsonLd([
      organizationNode,
      buildProductSchema(origin, detailProduct),
      buildBreadcrumb(origin, [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: detailProduct.name, path: getProductPath(detailProduct.id) },
      ]),
    ]);
    return;
  }

  if (page === 'blog' && activeArticleId) {
    const article = BLOG_ARTICLES.find((a) => a.id === activeArticleId);
    if (article) {
      const title = `${article.topicLabel} — Cherry Blog`;
      const canonical = toAbsoluteUrl(origin, getArticlePath(article.id));
      document.title = title;
      upsertCanonical(canonical);
      upsertMeta('name', 'description', article.excerpt);
      upsertMeta('property', 'og:title', title);
      upsertMeta('property', 'og:description', article.excerpt);
      upsertMeta('property', 'og:url', canonical);
      upsertMeta('property', 'og:type', 'article');
      upsertMeta('name', 'twitter:title', title);
      upsertMeta('name', 'twitter:description', article.excerpt);

      setJsonLd([
        organizationNode,
        buildArticleSchema(origin, article),
        buildBreadcrumb(origin, [
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: article.title, path: getArticlePath(article.id) },
        ]),
      ]);
      return;
    }
  }

  const pagePath = getPagePath(page);
  const canonical = toAbsoluteUrl(origin, pagePath);
  const title = PAGE_TITLES[page];

  const descriptions: Record<AppPage, string> = {
    home: 'Explore Cherry skincare-infused lip tints, cheek balms, vitamin C serums, refillable compacts, and black cherry Eau de Parfum.',
    products:
      'Shop all Cherry makeup, skincare serums, night cream, and Eau de Parfum—crafted with cold-pressed cherry seed oil and refillable vessels.',
    holiday:
      'Save 25% on three curated Cherry Christmas Sale combos featuring refillable lip and cheek duos, glow serums, and black cherry fragrance.',
    blog:
      'Read The Cherry Journal for guides on skincare routines, vitamin C, hyaluronic acid, makeup based on skin tone, brushes, perfume, and odour care.',
    about:
      'Learn how Cherry crafts cold-pressed botanical makeup and skincare in small batches across Mumbai and Seoul with refillable glass packaging.',
    contact:
      'Reach the Cherry Mumbai atelier for shade matching, refill pods, wholesale, or order inquiries at 14 Kala Ghoda Lane, Fort, Mumbai.',
  };

  const description = descriptions[page];
  document.title = title;
  upsertCanonical(canonical);
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);

  if (page === 'home') {
    setJsonLd([
      organizationNode,
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: 'Cherry',
        url: `${origin}/`,
        publisher: { '@id': `${origin}/#organization` },
      },
      {
        '@type': 'ItemList',
        name: 'Featured Cherry Rituals',
        itemListElement: HOME_PRODUCTS.map((product, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: buildProductSchema(origin, product),
        })),
      },
    ]);
    return;
  }

  if (page === 'products') {
    setJsonLd([
      organizationNode,
      {
        '@type': 'CollectionPage',
        name: 'All Cherry Products',
        description,
        url: canonical,
      },
      {
        '@type': 'ItemList',
        name: 'Cherry Product Catalog',
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((product, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: buildProductSchema(origin, product),
        })),
      },
      buildBreadcrumb(origin, [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
      ]),
    ]);
    return;
  }

  if (page === 'holiday') {
    const combos = [
      {
        name: 'The Lip & Cheek Duo',
        description:
          'Full-size Lip & Cheek Glaze (6 ml) and refillable Cheek Balm Compact (7 g) at 25% off.',
        price: 3000,
        image: ASSETS.packagingDuo,
      },
      {
        name: 'The Glass-Skin Glow Trio',
        description:
          'Cherry Skin Dew Serum, Vitamin C + Cherry Elixir, and Barrier Glow Cream at 25% off.',
        price: 5888,
        image: ASSETS.vitcSerum,
      },
      {
        name: 'The Velvet Scent & Stain Edit',
        description:
          'Cherry Eau de Parfum (50 ml) paired with Lip & Cheek Glaze (6 ml) at 25% off.',
        price: 5025,
        image: ASSETS.perfume,
      },
    ];

    setJsonLd([
      organizationNode,
      {
        '@type': 'OfferCatalog',
        name: 'Christmas Sale Combos — 25% Off',
        description,
        url: canonical,
        itemListElement: combos.map((combo, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Product',
            name: combo.name,
            description: combo.description,
            image: toAbsoluteUrl(origin, combo.image),
            brand: { '@type': 'Brand', name: 'Cherry' },
            offers: {
              '@type': 'Offer',
              priceCurrency: 'INR',
              price: String(combo.price),
              availability: 'https://schema.org/InStock',
              url: canonical,
            },
          },
        })),
      },
      buildBreadcrumb(origin, [
        { name: 'Home', path: '/' },
        { name: 'Christmas Sale', path: '/christmas-sale' },
      ]),
    ]);
    return;
  }

  if (page === 'blog') {
    setJsonLd([
      organizationNode,
      {
        '@type': 'Blog',
        name: 'The Cherry Journal',
        description,
        url: canonical,
        publisher: { '@id': `${origin}/#organization` },
        blogPost: BLOG_ARTICLES.map((article) => buildArticleSchema(origin, article)),
      },
      buildBreadcrumb(origin, [
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
      ]),
    ]);
    return;
  }

  if (page === 'about') {
    setJsonLd([
      organizationNode,
      {
        '@type': 'AboutPage',
        name: 'About Cherry',
        description,
        url: canonical,
        mainEntity: { '@id': `${origin}/#organization` },
      },
      buildBreadcrumb(origin, [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
      ]),
    ]);
    return;
  }

  setJsonLd([
    organizationNode,
    {
      '@type': 'ContactPage',
      name: 'Contact Cherry',
      description,
      url: canonical,
    },
    {
      '@type': 'HealthAndBeautyBusiness',
      name: 'Cherry — Mumbai Atelier',
      url: canonical,
      telephone: '+91 22 4890 1120',
      email: 'hello@cherrybeauty.in',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '14, Kala Ghoda Lane, Fort',
        addressLocality: 'Mumbai',
        addressRegion: 'MH',
        postalCode: '400001',
        addressCountry: 'IN',
      },
    },
    buildBreadcrumb(origin, [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ]),
  ]);
}
