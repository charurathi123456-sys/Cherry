import fs from 'node:fs';
import path from 'node:path';
import {
  ASSETS,
  HOME_PRODUCTS,
  MAKEUP_PRODUCTS,
  PERFUME_PRODUCTS,
  PRODUCTS,
  SHADES,
  SKINCARE_PRODUCTS,
  formatINR,
  getEffectivePrice,
} from '../src/data/catalog.ts';
import { BLOG_ARTICLES } from '../src/data/blog.ts';
import { BLOG_FAQS, CONTACT_FAQS, HOME_FAQS } from '../src/data/faqs.ts';
import {
  PAGE_TITLES,
  getArticlePath,
  getPagePath,
  getProductPath,
} from '../src/utils/router.ts';

const ORIGIN = 'https://cherry-azure-kappa.vercel.app';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

const template = fs.readFileSync(BASE_HTML_PATH, 'utf8');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toAbsolute(p) {
  if (p.startsWith('http')) return p;
  return `${ORIGIN}${p.startsWith('/') ? p : `/${p}`}`;
}

function toIsoDate(displayDate) {
  const parsed = new Date(displayDate);
  if (Number.isNaN(parsed.getTime())) return '2026-12-01';
  return parsed.toISOString().slice(0, 10);
}

function trimMetaDescription(text, max = 155) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:.\-–—]+$/, '')}.`;
}

const organizationNode = {
  '@type': 'Organization',
  '@id': `${ORIGIN}/#organization`,
  name: 'Cherry',
  url: `${ORIGIN}/`,
  email: 'hello@cherrybeauty.in',
  telephone: '+91 22 4890 1120',
  description:
    'Skincare-infused makeup, botanical serums, and fine cherry fragrance crafted in refillable vessels.',
  logo: {
    '@type': 'ImageObject',
    url: toAbsolute(ASSETS.lipGlaze),
  },
  image: toAbsolute(ASSETS.lipGlaze),
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91 22 4890 1120',
    email: 'hello@cherrybeauty.in',
    contactType: 'customer service',
    areaServed: 'IN',
    availableLanguage: 'English',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '14, Kala Ghoda Lane, Fort',
    addressLocality: 'Mumbai',
    addressRegion: 'MH',
    postalCode: '400001',
    addressCountry: 'IN',
  },
};

const websiteNode = {
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  name: 'Cherry',
  url: `${ORIGIN}/`,
  publisher: { '@id': `${ORIGIN}/#organization` },
  inLanguage: 'en-IN',
};

const storeNode = {
  '@type': 'HealthAndBeautyBusiness',
  '@id': `${ORIGIN}/#store`,
  name: 'Cherry — Mumbai Atelier',
  url: `${ORIGIN}/contact`,
  image: toAbsolute(ASSETS.aboutAtelierHero),
  telephone: '+91 22 4890 1120',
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
  openingHoursSpecification: [
    {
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
  ],
};

function buildBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsolute(item.path),
    })),
  };
}

function buildProductSchema(product) {
  const url = toAbsolute(getProductPath(product.id));
  const price = getEffectivePrice(product);
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    description: product.description,
    image: toAbsolute(product.image),
    sku: product.id,
    category: product.categoryLabel,
    brand: { '@type': 'Brand', name: 'Cherry' },
    url,
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'INR',
      price: String(price),
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@id': `${ORIGIN}/#organization` },
    },
  };
}

function buildArticleSchema(article) {
  const isoDate = toIsoDate(article.publishedDate);
  const url = toAbsolute(getArticlePath(article.id));
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: article.title,
    description: trimMetaDescription(article.excerpt),
    image: toAbsolute(article.image),
    keywords: article.keywords.join(', '),
    datePublished: `${isoDate}T09:00:00+05:30`,
    dateModified: `${isoDate}T09:00:00+05:30`,
    inLanguage: 'en-IN',
    author: { '@type': 'Person', name: article.author },
    publisher: { '@id': `${ORIGIN}/#organization` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
}

function buildFaqSchema(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

const COMBOS = [
  {
    id: 'lip-cheek-duo',
    name: 'The Lip & Cheek Duo',
    description:
      'One full-size Lip & Cheek Glaze (6 ml) and one refillable Cheek Balm Compact (7 g) bundled at 25% off for the Cherry Christmas Sale.',
    regularPrice: 4000,
    salePrice: 3000,
    image: ASSETS.packagingDuo,
    items: [
      { label: 'Lip & Cheek Glaze (6 ml)', href: '/shop/lip-glaze' },
      { label: 'Cheek Balm Compact (7 g)', href: '/shop/cheek-balm' },
    ],
  },
  {
    id: 'glass-skin-glow-trio',
    name: 'The Glass-Skin Glow Trio',
    description:
      'Our three-step morning and evening skincare routine—Cherry Skin Dew Serum, Vitamin C + Cherry Elixir, and Barrier Glow Cream—at 25% off.',
    regularPrice: 7850,
    salePrice: 5888,
    image: ASSETS.vitcSerum,
    items: [
      { label: 'Cherry Skin Dew Serum (30 ml)', href: '/shop/skin-dew' },
      { label: 'Vitamin C + Cherry Elixir (30 ml)', href: '/shop/vitamin-c' },
      { label: 'Barrier Glow Cream (50 ml)', href: '/shop/night-cream' },
    ],
  },
  {
    id: 'velvet-scent-stain-edit',
    name: 'The Velvet Scent & Stain Edit',
    description:
      'Pair our full-size black cherry and amber Cherry Eau de Parfum (50 ml) with your choice of sheer Lip & Cheek Glaze (6 ml) at 25% off.',
    regularPrice: 6700,
    salePrice: 5025,
    image: ASSETS.perfume,
    items: [
      { label: 'Cherry Eau de Parfum (50 ml)', href: '/shop/perfume' },
      { label: 'Lip & Cheek Glaze (6 ml)', href: '/shop/lip-glaze' },
    ],
  },
];

function renderHeaderHtml() {
  const nav = [
    ['/', 'Home'],
    ['/shop', 'Products'],
    ['/sale', 'Christmas Sale'],
    ['/blog', 'Blog'],
    ['/about', 'About Us'],
    ['/contact', 'Contact Us'],
  ];
  return `<header><a href="/">cherry</a><nav aria-label="Primary">${nav
    .map(([href, label]) => `<a href="${href}">${escapeHtml(label)}</a>`)
    .join(' ')}</nav></header>`;
}

function renderFooterHtml() {
  const coreLinks = [
    ['/', 'Home'],
    ['/shop', 'Products'],
    ['/sale', 'Christmas Sale'],
    ['/blog', 'Blog'],
    ['/about', 'About Us'],
    ['/contact', 'Contact Us'],
  ];
  return `<footer>
    <nav aria-label="Footer navigation">${coreLinks
      .map(([href, label]) => `<a href="${href}">${escapeHtml(label)}</a>`)
      .join(' ')}</nav>
    <nav aria-label="Products">${PRODUCTS.map(
      (p) =>
        `<a href="${getProductPath(p.id)}">${escapeHtml(p.name)}</a>`
    ).join(' ')}</nav>
    <nav aria-label="Journal articles">${BLOG_ARTICLES.map(
      (a) =>
        `<a href="${getArticlePath(a.id)}">${escapeHtml(a.topicLabel)}</a>`
    ).join(' ')}</nav>
    <p>© 2026 Cherry · 14, Kala Ghoda Lane, Fort, Mumbai 400001</p>
  </footer>`;
}

function renderFaqHtml(items, heading = 'Frequently Asked Questions') {
  return `<section><h2>${escapeHtml(heading)}</h2>${items
    .map(
      (faq) => `<article>
        <h3>${escapeHtml(faq.question)}</h3>
        <p>${escapeHtml(faq.answer)}</p>
        ${
          faq.linkLabel && faq.linkPath
            ? `<p><a href="${faq.linkPath}">${escapeHtml(faq.linkLabel)}</a></p>`
            : ''
        }
      </article>`
    )
    .join('')}</section>`;
}

function buildHead({
  title,
  description,
  routePath,
  ogType = 'website',
  imagePath,
  imageAlt,
  articleIsoDate,
  graph,
}) {
  const canonical = toAbsolute(routePath);
  const ogImage = toAbsolute(imagePath);
  const safeDesc = trimMetaDescription(description);
  const extraArticleMeta = articleIsoDate
    ? `\n    <meta property="article:published_time" content="${articleIsoDate}" />\n    <meta property="article:modified_time" content="${articleIsoDate}" />`
    : '';

  return `<meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="google-site-verification" content="-53KMxnHH73tB1NEaovE2p0rWr9GKaHpLbxRmh3hTnU" />
    <title>${escapeHtml(title)}</title>
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <meta name="description" content="${escapeHtml(safeDesc)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(safeDesc)}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:site_name" content="Cherry" />
    <meta property="og:type" content="${escapeHtml(ogType)}" />${extraArticleMeta}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(safeDesc)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
    <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500;1,9..144,600&display=swap" rel="stylesheet" />
    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    })}</script>`;
}

function writeRoutePage(routePath, headHtml, mainHtml) {
  let html = template.replace(/<head>[\s\S]*?<\/head>/i, () => {
    const assetTags = (
      template.match(/<script type="module"[^>]*><\/script>|<link rel="stylesheet"[^>]*>/gi) ||
      []
    ).join('\n    ');
    return `<head>\n    ${headHtml}\n    ${assetTags}\n  </head>`;
  });

  const bodyFallback = `${renderHeaderHtml()}<main>${mainHtml}</main>${renderFooterHtml()}`;
  html = html.replace(
    '<div id="root"></div>',
    () => `<div id="root">${bodyFallback}</div>`
  );

  const outPath =
    routePath === '/'
      ? BASE_HTML_PATH
      : path.join(DIST_DIR, routePath.replace(/^\/+/, ''), 'index.html');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');
  return outPath;
}

const routes = [];

// 1. Home (/)
routes.push({
  path: '/',
  head: buildHead({
    title: PAGE_TITLES.home,
    description:
      'Shop Cherry skincare-infused lip tints, cheek balms, vitamin C serums, refillable compacts, and black cherry Eau de Parfum. Vegan and dermatologist-tested.',
    routePath: '/',
    imagePath: ASSETS.lipGlaze,
    imageAlt: 'Cherry Lip & Cheek Glaze skincare-infused makeup on travertine stone',
    graph: [
      organizationNode,
      websiteNode,
      storeNode,
      {
        '@type': 'ItemList',
        name: 'Featured Cherry Rituals',
        itemListElement: HOME_PRODUCTS.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: buildProductSchema(p),
        })),
      },
      buildFaqSchema(HOME_FAQS),
    ],
  }),
  main: `<h1>What makes Cherry skincare-infused makeup different?</h1>
    <p>Cherry blends cold-pressed sour cherry seed oil, plant squalane, and hyaluronic acid with weightless mineral pigment so every lip tint, cheek balm, serum, and fragrance feels like skincare first and color second. Every formula is vegan, dermatologist-tested, and crafted in refillable vessels designed to stay on your shelf.</p>
    <section><h2>Featured Collections &amp; Holiday Offers</h2>
      <p>Explore <a href="/shop">all Cherry products</a>, save 25% on three keepsake bundles during the <a href="/sale">Christmas Sale</a>, or read <a href="/blog">The Cherry Journal</a> for everyday skincare, makeup, and fragrance guides.</p>
      ${HOME_PRODUCTS.map(
        (p) => `<article><h3><a href="${getProductPath(p.id)}">${escapeHtml(p.name)}</a></h3><p>${escapeHtml(p.tagline)} ${escapeHtml(p.description)} Priced at ${formatINR(getEffectivePrice(p))} (${escapeHtml(p.size)}).</p></article>`
      ).join('')}
    </section>
    <section><h2>Latest from The Cherry Journal</h2>
      ${BLOG_ARTICLES.map(
        (a) => `<article><h3><a href="${getArticlePath(a.id)}">${escapeHtml(a.title)}</a></h3><p>${escapeHtml(a.excerpt)}</p></article>`
      ).join('')}
    </section>
    ${renderFaqHtml(HOME_FAQS, 'Common questions about Cherry')}`,
});

// 2. Products Catalog (/shop)
routes.push({
  path: '/shop',
  head: buildHead({
    title: PAGE_TITLES.products,
    description:
      'Browse Cherry makeup, hydrating skincare serums, ceramide night cream, and Eau de Parfum crafted with cold-pressed cherry seed oil and refillable vessels.',
    routePath: '/shop',
    imagePath: ASSETS.packagingDuo,
    imageAlt: 'Cherry makeup, skincare, and fragrance collection',
    graph: [
      organizationNode,
      {
        '@type': 'CollectionPage',
        name: 'All Cherry Products',
        url: toAbsolute('/shop'),
        description:
          'Browse Cherry makeup, hydrating skincare serums, ceramide night cream, and Eau de Parfum crafted with cold-pressed cherry seed oil and refillable vessels.',
        mainEntity: { '@id': `${toAbsolute('/shop')}#itemlist` },
      },
      {
        '@type': 'ItemList',
        '@id': `${toAbsolute('/shop')}#itemlist`,
        name: 'Cherry Product Catalog',
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: { '@id': `${toAbsolute(getProductPath(p.id))}#product` },
        })),
      },
      ...PRODUCTS.map((p) => buildProductSchema(p)),
      buildBreadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/shop' },
      ]),
    ],
  }),
  main: `<h1>Which Cherry makeup, skincare, or perfume fits your routine?</h1>
    <p>Explore nine small-batch formulas designed to layer effortlessly across daily skincare routines and effortless color. Looking to bundle? Save 25% on three sets in the <a href="/sale">Christmas Sale</a>, or read our <a href="/blog">beauty &amp; skincare blog</a> for undertone and ingredient advice.</p>
    <section><h2>Makeup (${MAKEUP_PRODUCTS.length})</h2>
      ${MAKEUP_PRODUCTS.map(
        (p) => `<article><h3><a href="${getProductPath(p.id)}">${escapeHtml(p.name)}</a> — ${formatINR(getEffectivePrice(p))}</h3><p>${escapeHtml(p.description)} Key ingredients: ${escapeHtml(p.ingredients.join(', '))}.</p></article>`
      ).join('')}
    </section>
    <section><h2>Skincare &amp; Serums (${SKINCARE_PRODUCTS.length})</h2>
      ${SKINCARE_PRODUCTS.map(
        (p) => `<article><h3><a href="${getProductPath(p.id)}">${escapeHtml(p.name)}</a> — ${formatINR(getEffectivePrice(p))}</h3><p>${escapeHtml(p.description)} Key ingredients: ${escapeHtml(p.ingredients.join(', '))}.</p></article>`
      ).join('')}
    </section>
    <section><h2>Perfume (${PERFUME_PRODUCTS.length})</h2>
      ${PERFUME_PRODUCTS.map(
        (p) => `<article><h3><a href="${getProductPath(p.id)}">${escapeHtml(p.name)}</a> — ${formatINR(getEffectivePrice(p))}</h3><p>${escapeHtml(p.description)}</p></article>`
      ).join('')}
    </section>`,
});

// 3. Individual Product Pages (/shop/<slug>) — all 9
for (const product of PRODUCTS) {
  const routePath = getProductPath(product.id);
  const price = getEffectivePrice(product);
  const shadesText = product.shadeIds
    .map((id) => SHADES[id]?.label || id)
    .join(', ');
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  routes.push({
    path: routePath,
    head: buildHead({
      title: `${product.name} — Cherry`,
      description: product.description,
      routePath,
      ogType: 'product',
      imagePath: product.image,
      imageAlt: product.imageAlt,
      graph: [
        organizationNode,
        buildProductSchema(product),
        buildBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/shop' },
          { name: product.name, path: routePath },
        ]),
      ],
    }),
    main: `<h1>What makes ${escapeHtml(product.name)} special?</h1>
      <p><strong>${escapeHtml(product.tagline)}</strong> ${escapeHtml(product.description)}</p>
      <section><h2>Product Details &amp; Pricing</h2>
        <p>Category: ${escapeHtml(product.bandKicker)}. Size: ${escapeHtml(product.size)}. Price: ${formatINR(price)}${product.saleDiscountPercent ? ` (${product.saleDiscountPercent}% off regular price ${formatINR(product.price)})` : ''}.</p>
        <p>Available shades &amp; editions: ${escapeHtml(shadesText)}.</p>
        ${
          product.fragranceNotes
            ? `<p>Fragrance notes — Top: ${escapeHtml(product.fragranceNotes.top)}. Heart: ${escapeHtml(product.fragranceNotes.heart)}. Base: ${escapeHtml(product.fragranceNotes.base)}.</p>`
            : ''
        }
      </section>
      <section><h2>Key Botanical Ingredients</h2>
        <ul>${product.ingredients.map((ing) => `<li>${escapeHtml(ing)}</li>`).join('')}</ul>
      </section>
      <section><h2>How to use ${escapeHtml(product.name)}</h2>
        <p>${escapeHtml(product.howToUse)}</p>
        <p>Looking for a value bundle? Check our <a href="/sale">Christmas Sale (25% off combos)</a> or explore our <a href="/blog">skincare and makeup guides</a> for pairing tips.</p>
      </section>
      <section><h2>You may also like</h2>
        <ul>${related.map((r) => `<li><a href="${getProductPath(r.id)}">${escapeHtml(r.name)}</a> — ${escapeHtml(r.tagline)} (${formatINR(getEffectivePrice(r))})</li>`).join('')}</ul>
      </section>`,
  });
}

// 4. Christmas Sale (/sale)
routes.push({
  path: '/sale',
  head: buildHead({
    title: PAGE_TITLES.holiday,
    description:
      'Save 25% on three Cherry Christmas Sale combos: Lip & Cheek Duo, Glass-Skin Glow Trio, and Velvet Scent & Stain Edit in refillable gift sets.',
    routePath: '/sale',
    imagePath: ASSETS.packagingDuo,
    imageAlt: 'Cherry Christmas Sale 25% off holiday gift sets',
    graph: [
      organizationNode,
      {
        '@type': 'OfferCatalog',
        name: 'Christmas Sale Combos — 25% Off',
        url: toAbsolute('/sale'),
        description:
          'Three curated Cherry gift combos at 25% off in refillable keepsake packaging.',
      },
      {
        '@type': 'ItemList',
        '@id': `${toAbsolute('/sale')}#itemlist`,
        name: 'Christmas Sale Combos',
        numberOfItems: COMBOS.length,
        itemListElement: COMBOS.map((combo, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: { '@id': `${toAbsolute('/sale')}#${combo.id}` },
        })),
      },
      ...COMBOS.map((combo) => ({
        '@type': 'Product',
        '@id': `${toAbsolute('/sale')}#${combo.id}`,
        name: combo.name,
        description: combo.description,
        image: toAbsolute(combo.image),
        sku: combo.id,
        brand: { '@type': 'Brand', name: 'Cherry' },
        url: toAbsolute('/sale'),
        offers: {
          '@type': 'Offer',
          url: toAbsolute('/sale'),
          priceCurrency: 'INR',
          price: String(combo.salePrice),
          priceValidUntil: '2027-12-31',
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          seller: { '@id': `${ORIGIN}/#organization` },
        },
      })),
      buildBreadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Christmas Sale', path: '/sale' },
      ]),
    ],
  }),
  main: `<h1>Which three Cherry combos are 25% off in the Christmas Sale?</h1>
    <p>During our holiday edit, three curated Cherry gift sets are discounted by a flat 25%—no coupon code needed. Every combo arrives in keepsake refillable packaging ready for gifting or restocking your daily skincare and makeup shelf.</p>
    ${COMBOS.map(
      (combo, idx) => `<article>
        <h2>Combo 0${idx + 1}: ${escapeHtml(combo.name)} — ${formatINR(combo.salePrice)} (Save ${formatINR(combo.regularPrice - combo.salePrice)})</h2>
        <p>${escapeHtml(combo.description)} Regular price: ${formatINR(combo.regularPrice)}. Sale price: ${formatINR(combo.salePrice)} (25% off).</p>
        <p>Includes: ${combo.items.map((it) => `<a href="${it.href}">${escapeHtml(it.label)}</a>`).join(' and ')}.</p>
      </article>`
    ).join('')}
    <section><h2>Need help picking a shade for gifting?</h2>
      <p>Read our <a href="/blog/makeup">skin-tone makeup guide</a>, browse <a href="/shop">all individual products</a>, or message our studio team on the <a href="/contact">Contact Us page</a>.</p>
    </section>`,
});

// 5. Blog Index (/blog)
routes.push({
  path: '/blog',
  head: buildHead({
    title: PAGE_TITLES.blog,
    description:
      'Read The Cherry Journal for simple answers on skincare routines, vitamin C, hyaluronic acid, makeup based on skin tone, brushes, perfume, and odour care.',
    routePath: '/blog',
    imagePath: ASSETS.aboutCherriesFormulation,
    imageAlt: 'Fresh Bing cherries beside Cherry botanical serum droplets',
    graph: [
      organizationNode,
      {
        '@type': 'Blog',
        name: 'The Cherry Journal',
        url: toAbsolute('/blog'),
        description:
          'Four practical guides covering skincare routines, vitamin C, hyaluronic acid, makeup based on skin tone, makeup brushes, perfume, and odour care.',
        publisher: { '@id': `${ORIGIN}/#organization` },
        blogPost: BLOG_ARTICLES.map((a) => buildArticleSchema(a)),
      },
      buildFaqSchema(BLOG_FAQS),
      buildBreadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
      ]),
    ],
  }),
  main: `<h1>What should you know about skincare, makeup &amp; perfume?</h1>
    <p>Four practical guides from The Cherry Journal answering everyday beauty questions on skincare routines, vitamin C, hyaluronic acid, makeup based on skin tone, makeup cons, makeup brushes, perfume, fragrance, and odour care.</p>
    <section><h2>Featured Articles</h2>
      ${BLOG_ARTICLES.map((a) => {
        const iso = toIsoDate(a.publishedDate);
        return `<article>
          <h3><a href="${getArticlePath(a.id)}">${escapeHtml(a.title)}</a></h3>
          <p><time datetime="${iso}">${escapeHtml(a.publishedDate)}</time> · By ${escapeHtml(a.author)} · ${escapeHtml(a.readTime)}</p>
          <p>${escapeHtml(a.excerpt)}</p>
          <p>Topics: ${escapeHtml(a.keywords.join(', '))}. Featured product: <a href="${getProductPath(a.relatedProductId)}">${escapeHtml(a.relatedProductName)}</a>.</p>
        </article>`;
      }).join('')}
    </section>
    ${renderFaqHtml(BLOG_FAQS, 'Quick answers from the journal')}`,
});

// 6. Individual Blog Articles (/blog/<slug>) — all 4
for (const article of BLOG_ARTICLES) {
  const routePath = getArticlePath(article.id);
  const isoDate = toIsoDate(article.publishedDate);
  const isoDateTime = `${isoDate}T09:00:00+05:30`;
  const others = BLOG_ARTICLES.filter((a) => a.id !== article.id);

  routes.push({
    path: routePath,
    head: buildHead({
      title: `${article.topicLabel} — Cherry Blog`,
      description: article.excerpt,
      routePath,
      ogType: 'article',
      imagePath: article.image,
      imageAlt: article.imageAlt,
      articleIsoDate: isoDateTime,
      graph: [
        organizationNode,
        buildArticleSchema(article),
        buildBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: article.title, path: routePath },
        ]),
      ],
    }),
    main: `<article>
      <h1>${escapeHtml(article.title)}</h1>
      <p>Published <time datetime="${isoDateTime}">${escapeHtml(article.publishedDate)}</time> · By ${escapeHtml(article.author)} · ${escapeHtml(article.readTime)}</p>
      <p>${escapeHtml(article.excerpt)}</p>
      ${article.sections
        .map(
          (sec) => `<section>
            ${sec.heading ? `<h2>${escapeHtml(sec.heading)}</h2>` : ''}
            <p>${escapeHtml(sec.body)}</p>
            ${
              sec.linkLabel && sec.linkPath
                ? `<p><a href="${sec.linkPath}">${escapeHtml(sec.linkLabel)}</a></p>`
                : ''
            }
          </section>`
        )
        .join('')}
      <section><h2>Featured Product</h2>
        <p>Explore <a href="${getProductPath(article.relatedProductId)}">${escapeHtml(article.relatedProductName)}</a> or view all <a href="/shop">Cherry makeup, skincare, and fragrance</a>.</p>
      </section>
      <section><h2>Read Next</h2>
        <ul>${others.map((o) => `<li><a href="${getArticlePath(o.id)}">${escapeHtml(o.title)}</a></li>`).join('')}</ul>
      </section>
    </article>`,
  });
}

// 7. About Us (/about)
routes.push({
  path: '/about',
  head: buildHead({
    title: PAGE_TITLES.about,
    description:
      'Discover why Cherry blends cold-pressed cherry seed oil and plant squalane into refillable vegan makeup and skincare crafted across Mumbai and Seoul.',
    routePath: '/about',
    imagePath: ASSETS.aboutAtelierHero,
    imageAlt: 'Cherry beauty atelier table with fresh Bing cherries and serum bottles',
    graph: [
      organizationNode,
      {
        '@type': 'AboutPage',
        name: 'About Cherry',
        url: toAbsolute('/about'),
        mainEntity: { '@id': `${ORIGIN}/#organization` },
      },
      buildBreadcrumb([
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
      ]),
    ],
  }),
  main: `<h1>Why does Cherry blend skincare into everyday makeup?</h1>
    <p>Cherry began with a simple frustration: traditional lip and cheek tints felt sticky, dried out by noon, and came wrapped in disposable plastic. We suspend weightless mineral pigment in cold-pressed Bing cherry seed oil and olive-derived squalane so color feels like serum while keeping skin calm and hydrated all day.</p>
    <section><h2>Three standards behind every batch</h2>
      <h3>Cold-pressed cherry seed oil</h3>
      <p>Every tint, balm, and serum starts with antioxidant-rich Bing cherry kernel oil and plant squalane for cushiony, breathable wear across everyday skin tones.</p>
      <h3>100% vegan &amp; fragrance-free skincare</h3>
      <p>Dermatologist-tested for sensitive skin without cyclic silicones, parabens, or synthetic dyes—just clean botanical actives and barrier care.</p>
      <h3>Crafted to keep, not toss</h3>
      <p>Each compact and serum dropper sits in weighted cherry-red glass and brushed champagne-gold hardware engineered for mono-material inner pod refills.</p>
    </section>
    <section><h2>Small-batch formulation across Mumbai and Seoul</h2>
      <p>94% plant-derived actives, up to 12 hours of weightless hydration, and 0 g virgin plastic in inner refills. Browse <a href="/shop">all Cherry products</a>, read our <a href="/blog/skincare">skincare routine guide</a>, or visit our <a href="/contact">Mumbai atelier</a>.</p>
    </section>`,
});

// 8. Contact Us (/contact)
routes.push({
  path: '/contact',
  head: buildHead({
    title: PAGE_TITLES.contact,
    description:
      'Contact Cherry Mumbai Atelier at 14 Kala Ghoda Lane, Fort for shade matching, refill pods, order support, and holiday gifting. Replies in one business day.',
    routePath: '/contact',
    imagePath: ASSETS.packagingDuo,
    imageAlt: 'Cherry refillable beauty vessels at Mumbai atelier',
    graph: [
      organizationNode,
      storeNode,
      {
        '@type': 'ContactPage',
        name: 'Contact Cherry',
        url: toAbsolute('/contact'),
      },
      buildFaqSchema(CONTACT_FAQS),
      buildBreadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Contact Us', path: '/contact' },
      ]),
    ],
  }),
  main: `<h1>Need help choosing a shade, refill, or order?</h1>
    <p>Our beauty specialists in Mumbai reply within one business day across shade matching, refill pods, order status, and wholesale inquiries. You can also explore our <a href="/blog/makeup">skin-tone makeup guide</a> or browse <a href="/shop">all Cherry products</a> before writing.</p>
    <section><h2>Cherry — Mumbai Atelier</h2>
      <p>Address: 14, Kala Ghoda Lane, Fort, Mumbai 400001, Maharashtra, India.</p>
      <p>Hours: Monday – Saturday, 10:00 AM – 7:00 PM IST.</p>
      <p>Email: <a href="mailto:hello@cherrybeauty.in">hello@cherrybeauty.in</a> · Phone &amp; WhatsApp: <a href="tel:+912248901120">+91 22 4890 1120</a>.</p>
    </section>
    ${renderFaqHtml(CONTACT_FAQS, 'Answers before you write')}`,
});

for (const route of routes) {
  const out = writeRoutePage(route.path, route.head, route.main);
  if (!fs.existsSync(out)) {
    throw new Error(`Failed to write prerendered HTML: ${out}`);
  }
}

console.log(`Prerendered ${routes.length} static route HTML pages.`);
