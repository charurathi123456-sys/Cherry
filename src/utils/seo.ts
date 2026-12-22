import {
  ASSETS,
  AppPage,
  HOME_PRODUCTS,
  PRODUCTS,
  Product,
  getEffectivePrice,
} from '../data/catalog';
import { BLOG_ARTICLES, BlogArticle } from '../data/blog';
import { BLOG_FAQS, CONTACT_FAQS, FaqItem, HOME_FAQS } from '../data/faqs';
import { PAGE_TITLES, getArticlePath, getPagePath, getProductPath } from './router';
import {
  ARTICLE_META_DESCRIPTIONS,
  PAGE_META_DESCRIPTIONS,
  PRODUCT_META_DESCRIPTIONS,
} from './seo-descriptions';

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
  const existing = Array.from(
    document.head.querySelectorAll('script[type="application/ld+json"]')
  ) as HTMLScriptElement[];
  let script = document.getElementById(SCHEMA_SCRIPT_ID) as HTMLScriptElement | null;
  if (!script && existing.length > 0) {
    script = existing[0];
    script.id = SCHEMA_SCRIPT_ID;
  }
  for (const el of existing) {
    if (el !== script) el.remove();
  }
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
    '@id': `${toAbsoluteUrl(origin, getProductPath(product.id))}#product`,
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
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      seller: {
        '@id': `${origin}/#organization`,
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
  const isoDate = parsePublishedIso(article.publishedDate);
  const articleUrl = toAbsoluteUrl(origin, getArticlePath(article.id));
  return {
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    headline: article.title,
    description: ARTICLE_META_DESCRIPTIONS[article.id] || article.excerpt,
    image: toAbsoluteUrl(origin, article.image),
    keywords: article.keywords.join(', '),
    datePublished: `${isoDate}T09:00:00+05:30`,
    dateModified: `${isoDate}T09:00:00+05:30`,
    inLanguage: 'en-IN',
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@id': `${origin}/#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };
}

function buildFaqSchema(items: FaqItem[]): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function applyRouteSeo(
  page: AppPage,
  detailProduct: Product | null,
  activeArticleId: BlogArticle['id'] | null
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const origin = window.location.origin;
  const logoUrl = toAbsoluteUrl(origin, ASSETS.lipGlaze);
  const organizationNode: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: 'Cherry',
    legalName: 'Cherry Beauty',
    alternateName: 'Cherry Beauty',
    slogan: 'Skin first, cherry second.',
    url: `${origin}/`,
    foundingDate: '2024',
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    knowsAbout: [
      'Skincare',
      'Makeup',
      'Beauty',
      'Vitamin C',
      'Hyaluronic Acid',
      'Perfume',
      'Refillable Packaging',
    ],
    logo: {
      '@type': 'ImageObject',
      '@id': `${origin}/#logo`,
      url: logoUrl,
      contentUrl: logoUrl,
      width: 1200,
      height: 896,
      caption: 'Cherry',
    },
    image: logoUrl,
    description:
      'Skincare-infused makeup, botanical serums, and fine cherry fragrance crafted in refillable vessels.',
    email: 'hello@cherrybeauty.in',
    telephone: '+91-22-4890-1120',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        url: `${origin}/contact`,
        telephone: '+91-22-4890-1120',
        email: 'hello@cherrybeauty.in',
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ],
          opens: '10:00',
          closes: '19:00',
        },
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14, Kala Ghoda Lane, Fort',
      addressLocality: 'Mumbai',
      addressRegion: 'MH',
      postalCode: '400001',
      addressCountry: 'IN',
    },
  };

  if (detailProduct) {
    const title = `${detailProduct.name} — Cherry`;
    const metaDesc = PRODUCT_META_DESCRIPTIONS[detailProduct.id] || detailProduct.description;
    const canonical = toAbsoluteUrl(origin, getProductPath(detailProduct.id));
    const imageUrl = toAbsoluteUrl(origin, detailProduct.image);
    document.title = title;
    upsertCanonical(canonical);
    upsertMeta('name', 'description', metaDesc);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', metaDesc);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:image:alt', detailProduct.imageAlt);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:type', 'product');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', metaDesc);
    upsertMeta('name', 'twitter:image', imageUrl);

    setJsonLd([
      organizationNode,
      buildProductSchema(origin, detailProduct),
      buildBreadcrumb(origin, [
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/shop' },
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
      const imageUrl = toAbsoluteUrl(origin, article.image);
      const isoDate = `${parsePublishedIso(article.publishedDate)}T09:00:00+05:30`;
      const articleMetaDesc = ARTICLE_META_DESCRIPTIONS[article.id] || article.excerpt;
      document.title = title;
      upsertCanonical(canonical);
      upsertMeta('name', 'description', articleMetaDesc);
      upsertMeta('property', 'og:title', title);
      upsertMeta('property', 'og:description', articleMetaDesc);
      upsertMeta('property', 'og:url', canonical);
      upsertMeta('property', 'og:image', imageUrl);
      upsertMeta('property', 'og:image:alt', article.imageAlt);
      upsertMeta('property', 'og:locale', 'en_IN');
      upsertMeta('property', 'og:type', 'article');
      upsertMeta('property', 'article:published_time', isoDate);
      upsertMeta('property', 'article:modified_time', isoDate);
      upsertMeta('name', 'twitter:title', title);
      upsertMeta('name', 'twitter:description', articleMetaDesc);
      upsertMeta('name', 'twitter:image', imageUrl);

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

  const pageImages: Record<AppPage, { path: string; alt: string }> = {
    home: { path: ASSETS.lipGlaze, alt: 'Cherry Lip & Cheek Glaze on travertine stone' },
    products: { path: ASSETS.packagingDuo, alt: 'Cherry makeup, skincare, and fragrance collection' },
    holiday: { path: ASSETS.packagingDuo, alt: 'Cherry Christmas Sale 25% off holiday gift sets' },
    blog: { path: ASSETS.aboutCherriesFormulation, alt: 'Fresh Bing cherries beside Cherry serum droplets' },
    about: { path: ASSETS.aboutAtelierHero, alt: 'Cherry Mumbai atelier table with cherries and serums' },
    contact: { path: ASSETS.packagingDuo, alt: 'Cherry refillable beauty vessels at Mumbai atelier' },
  };

  const description = PAGE_META_DESCRIPTIONS[page];
  const ogImg = toAbsoluteUrl(origin, pageImages[page].path);
  document.title = title;
  upsertCanonical(canonical);
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:image', ogImg);
  upsertMeta('property', 'og:image:alt', pageImages[page].alt);
  upsertMeta('property', 'og:locale', 'en_IN');
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', ogImg);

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
      buildFaqSchema(HOME_FAQS),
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
        { name: 'Products', path: '/shop' },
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
              priceValidUntil: '2027-12-31',
              itemCondition: 'https://schema.org/NewCondition',
              availability: 'https://schema.org/InStock',
              url: canonical,
              seller: { '@id': `${origin}/#organization` },
            },
          },
        })),
      },
      buildBreadcrumb(origin, [
        { name: 'Home', path: '/' },
        { name: 'Christmas Sale', path: '/sale' },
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
      buildFaqSchema(BLOG_FAQS),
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
      '@id': `${origin}/#store`,
      name: 'Cherry — Mumbai Atelier',
      url: canonical,
      image: toAbsoluteUrl(origin, ASSETS.aboutAtelierHero),
      telephone: '+91-22-4890-1120',
      email: 'hello@cherrybeauty.in',
      priceRange: '₹₹',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '14, Kala Ghoda Lane, Fort',
        addressLocality: 'Mumbai',
        addressRegion: 'MH',
        postalCode: '400001',
        addressCountry: 'IN',
      },
    },
    buildFaqSchema(CONTACT_FAQS),
    buildBreadcrumb(origin, [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ]),
  ]);
}
