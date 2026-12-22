/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import {
  AppPage,
  BagItem,
  CategoryFilter,
  PRODUCTS,
  Product,
  SHADES,
  SubmittedQuery,
  getEffectivePrice,
} from './data/catalog';
import { BlogArticle } from './data/blog';
import { HOME_FAQS } from './data/faqs';
import {
  PAGE_TITLES,
  getArticlePath,
  getCanonicalPath,
  getPagePath,
  getProductPath,
  getRouteTitle,
  parseRoute,
  pushRoute,
  replaceRoute,
} from './utils/router';
import { applyRouteSeo } from './utils/seo';
import { Header } from './components/Header';
import { HeroGrid } from './components/HeroGrid';
import { EditorialCampaign } from './components/EditorialCampaign';
import { ShadeSwatchBar } from './components/ShadeSwatchBar';
import { RitualsGrid } from './components/RitualsGrid';
import { ProductsPage } from './components/ProductsPage';
import { HolidaySalePage, ComboSelection } from './components/HolidaySalePage';
import { BlogPage } from './components/BlogPage';
import { AboutUsPage } from './components/AboutUsPage';
import { ContactUsPage } from './components/ContactUsPage';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { BagDrawer, DrawerTab } from './components/BagDrawer';
import { Toast } from './components/Toast';

const BAG_STORAGE_KEY = 'cherry_bag_v1';
const QUERIES_STORAGE_KEY = 'cherry_queries_v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [initialRoute] = useState(() => parseRoute(window.location.pathname));
  const [activePage, setActivePage] = useState<AppPage>(initialRoute.page);
  const [activeArticleId, setActiveArticleId] = useState<BlogArticle['id'] | null>(
    initialRoute.articleId
  );
  const [bagItems, setBagItems] = useState<BagItem[]>(() => loadJson(BAG_STORAGE_KEY, []));
  const [submittedQueries, setSubmittedQueries] = useState<SubmittedQuery[]>(() =>
    loadJson(QUERIES_STORAGE_KEY, [])
  );
  const [selectedSwatchId, setSelectedSwatchId] = useState<string>('bing');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [selectedProductShades, setSelectedProductShades] = useState<Record<string, string>>(() =>
    PRODUCTS.reduce<Record<string, string>>((acc, product) => {
      acc[product.id] = product.defaultShadeId;
      return acc;
    }, {})
  );

  const [detailProduct, setDetailProduct] = useState<Product | null>(() =>
    initialRoute.productId
      ? PRODUCTS.find((p) => p.id === initialRoute.productId) || null
      : null
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('bag');
  const [prefillSubject, setPrefillSubject] = useState('');
  const [prefillMessage, setPrefillMessage] = useState('');
  const [bagBumpKey, setBagBumpKey] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUERIES_STORAGE_KEY, JSON.stringify(submittedQueries));
    } catch {
      // Ignore storage quota errors
    }
  }, [submittedQueries]);

  useEffect(() => {
    const canonicalPath = getCanonicalPath({
      page: activePage,
      productId: detailProduct?.id || null,
      articleId: activeArticleId,
    });
    replaceRoute(canonicalPath);
    applyRouteSeo(activePage, detailProduct, activeArticleId);
  }, [activePage, detailProduct, activeArticleId]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRoute(window.location.pathname);
      setActivePage(parsed.page);
      setActiveArticleId(parsed.articleId);
      setDetailProduct(
        parsed.productId ? PRODUCTS.find((p) => p.id === parsed.productId) || null : null
      );
      document.title = getRouteTitle(parsed);
      replaceRoute(getCanonicalPath(parsed));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleNavigate = (page: AppPage, sectionId?: string) => {
    setActivePage(page);
    setActiveArticleId(null);
    setDetailProduct(null);
    pushRoute(getPagePath(page), PAGE_TITLES[page]);

    if (sectionId) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenProduct = (product: Product) => {
    setDetailProduct(product);
    pushRoute(getProductPath(product.id), `${product.name} — Cherry`);
  };

  const handleCloseProduct = () => {
    setDetailProduct(null);
    pushRoute(getPagePath(activePage), PAGE_TITLES[activePage]);
  };

  const handleSelectArticle = (articleId: BlogArticle['id'] | null) => {
    setActiveArticleId(articleId);
    if (articleId) {
      pushRoute(
        getArticlePath(articleId),
        getRouteTitle({ page: 'blog', productId: null, articleId })
      );
    } else {
      pushRoute(getPagePath('blog'), PAGE_TITLES.blog);
    }
  };

  const handleNavigatePath = (path: string) => {
    const parsed = parseRoute(path);
    const canonical = getCanonicalPath(parsed);
    setActivePage(parsed.page);
    setActiveArticleId(parsed.articleId);
    setDetailProduct(
      parsed.productId ? PRODUCTS.find((p) => p.id === parsed.productId) || null : null
    );
    pushRoute(canonical, getRouteTitle(parsed));
    if (!parsed.productId && !parsed.articleId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const upsertBagItem = (newItem: Omit<BagItem, 'quantity'>) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === newItem.key);
      if (existing) {
        return prev.map((i) =>
          i.key === newItem.key ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
    setBagBumpKey((k) => k + 1);
  };

  const handleAddProductToBag = (product: Product, shadeId: string) => {
    const shade = SHADES[shadeId] || SHADES[product.defaultShadeId] || SHADES.bing;
    const unitPrice = getEffectivePrice(product);
    upsertBagItem({
      key: `${product.id}:${shade.id}`,
      productId: product.id,
      name: product.name,
      shadeLabel: shade.label,
      shadeHex: shade.hex,
      image: product.image,
      unitPrice,
      originalPrice: product.saleDiscountPercent ? product.price : undefined,
      promoLabel: product.saleLabel,
    });
    showToast(`Added ${product.name} (${shade.name})`);
  };

  const handleOpenQuery = (subject: string, message = '') => {
    setPrefillSubject(subject);
    setPrefillMessage(message);
    setDrawerTab('query');
    setDrawerOpen(true);
  };

  const handleAskQueryWithSwatch = (shadeId: string) => {
    const lipGlaze = PRODUCTS[0];
    const shade = SHADES[shadeId] || SHADES.bing;
    handleAddProductToBag(lipGlaze, shade.id);
    handleOpenQuery(
      `${lipGlaze.name} · ${shade.label}`,
      `Hi Cherry team, I would like to ask about shade ${shade.label} (${shade.undertone}).`
    );
  };

  const handleAskQueryProduct = (product: Product, shadeId: string) => {
    const shade = SHADES[shadeId] || SHADES[product.defaultShadeId] || SHADES.bing;
    handleAddProductToBag(product, shade.id);
    handleOpenQuery(
      `${product.name} · ${shade.label}`,
      `Hi Cherry team, I'm interested in ${product.name} (${shade.label}). Could you share availability and delivery details?`
    );
  };

  const handleAddComboToBag = (combo: ComboSelection) => {
    upsertBagItem({
      key: combo.comboId,
      productId: combo.comboId,
      name: combo.name,
      shadeLabel: combo.shadeSummary,
      shadeHex: combo.shadeHex,
      image: combo.image,
      unitPrice: combo.unitPrice,
      originalPrice: combo.originalPrice,
      promoLabel: combo.promoLabel,
    });
    showToast(`Added ${combo.name}`);
  };

  const handleAskComboQuery = (combo: ComboSelection) => {
    handleAddComboToBag(combo);
    handleOpenQuery(
      `${combo.name} · ${combo.shadeSummary}`,
      `Hi Cherry team, I'd like to ask about the 25% off Christmas Sale combo: ${combo.name} (${combo.shadeSummary}).`
    );
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleSubmitQuery = (
    entry: Omit<SubmittedQuery, 'id' | 'createdAt'>
  ): SubmittedQuery => {
    const refNumber = String(1040 + submittedQueries.length + Math.floor(Math.random() * 90));
    const receipt: SubmittedQuery = {
      ...entry,
      id: `CHR-${refNumber}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setSubmittedQueries((prev) => [receipt, ...prev]);
    return receipt;
  };

  const handleSelectProductShade = (productId: string, shadeId: string) => {
    setSelectedProductShades((prev) => ({ ...prev, [productId]: shadeId }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1C1C17]">
      <Header
        activePage={activePage}
        bagCount={bagCount}
        bagBumpKey={bagBumpKey}
        onNavigate={handleNavigate}
        onOpenBag={() => {
          setDrawerTab('bag');
          setDrawerOpen(true);
        }}
      />

      {activePage === 'home' ? (
        <main id="top" className="flex-1">
          <HeroGrid
            onSelectCategory={setActiveCategory}
            onOpenHolidaySet={() => handleNavigate('holiday')}
          />

          <EditorialCampaign
            onExploreProducts={() => handleNavigate('products')}
            onOpenAbout={() => handleNavigate('about')}
            onNavigatePath={handleNavigatePath}
          />

          <ShadeSwatchBar
            selectedShadeId={selectedSwatchId}
            onSelectShade={setSelectedSwatchId}
            onAskQueryWithShade={handleAskQueryWithSwatch}
          />

          <RitualsGrid
            activeFilter={activeCategory}
            onChangeFilter={setActiveCategory}
            selectedProductShades={selectedProductShades}
            onSelectProductShade={handleSelectProductShade}
            onOpenProduct={handleOpenProduct}
            onAskQueryProduct={handleAskQueryProduct}
            onViewAllProducts={() => handleNavigate('products')}
          />

          <FaqSection
            id="home-faqs"
            kicker="Frequently Asked Questions"
            heading="Common questions about Cherry"
            intro="Quick answers on skincare-infused makeup, undertone matching, refills, and our 25% off holiday combos."
            items={HOME_FAQS}
            surface="linen"
            onNavigatePath={handleNavigatePath}
          />
        </main>
      ) : activePage === 'products' ? (
        <ProductsPage
          selectedProductShades={selectedProductShades}
          onSelectProductShade={handleSelectProductShade}
          onOpenProduct={handleOpenProduct}
          onAddToBag={handleAddProductToBag}
          onAskQueryProduct={handleAskQueryProduct}
          onNavigatePath={handleNavigatePath}
        />
      ) : activePage === 'holiday' ? (
        <HolidaySalePage
          onBackHome={() => handleNavigate('home')}
          onExploreProducts={() => handleNavigate('products')}
          onAddComboToBag={handleAddComboToBag}
          onAskComboQuery={handleAskComboQuery}
          onNavigatePath={handleNavigatePath}
        />
      ) : activePage === 'blog' ? (
        <BlogPage
          activeArticleId={activeArticleId}
          onSelectArticle={handleSelectArticle}
          onOpenProductById={(productId) => {
            const match = PRODUCTS.find((p) => p.id === productId);
            if (match) handleOpenProduct(match);
          }}
          onAskBlogQuery={(subject, msg) => handleOpenQuery(subject, msg)}
          onNavigatePath={handleNavigatePath}
        />
      ) : activePage === 'about' ? (
        <AboutUsPage
          onExploreProducts={() => handleNavigate('products')}
          onOpenBrandQuery={() =>
            handleOpenQuery(
              'Cherry Brand & Ingredients',
              'Hi Cherry team, I have a question about your ingredients, refills, or stockists.'
            )
          }
          onNavigatePath={handleNavigatePath}
        />
      ) : (
        <ContactUsPage
          onSubmitQuery={handleSubmitQuery}
          onShowToast={showToast}
          onNavigatePath={handleNavigatePath}
        />
      )}

      <Footer
        onNavigate={handleNavigate}
        onOpenQuery={() => handleOpenQuery('Cherry Studio Inquiry')}
      />

      <ProductModal
        product={detailProduct}
        selectedShadeId={
          detailProduct
            ? selectedProductShades[detailProduct.id] || detailProduct.defaultShadeId
            : 'bing'
        }
        onSelectShade={(shadeId) => {
          if (detailProduct) handleSelectProductShade(detailProduct.id, shadeId);
        }}
        onClose={handleCloseProduct}
        onAddToBag={handleAddProductToBag}
        onAskQuery={handleAskQueryProduct}
      />

      <BagDrawer
        open={drawerOpen}
        activeTab={drawerTab}
        onChangeTab={setDrawerTab}
        onClose={() => setDrawerOpen(false)}
        items={bagItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        prefillSubject={prefillSubject}
        prefillMessage={prefillMessage}
        submittedQueries={submittedQueries}
        onSubmitQuery={handleSubmitQuery}
      />

      <Toast
        message={toastMessage}
        actionLabel="View bag"
        onAction={() => {
          setToastMessage(null);
          setDrawerTab('bag');
          setDrawerOpen(true);
        }}
      />
    </div>
  );
}
