import { MouseEvent } from 'react';
import { ArrowDown, ShoppingBag } from 'lucide-react';
import {
  MAKEUP_PRODUCTS,
  PERFUME_PRODUCTS,
  Product,
  SHADES,
  SKINCARE_PRODUCTS,
  formatINR,
  getEffectivePrice,
} from '../data/catalog';
import { getProductPath } from '../utils/router';
import { SmartImage } from './SmartImage';

interface ProductsPageProps {
  selectedProductShades: Record<string, string>;
  onSelectProductShade: (productId: string, shadeId: string) => void;
  onOpenProduct: (product: Product) => void;
  onAddToBag: (product: Product, shadeId: string) => void;
  onAskQueryProduct: (product: Product, shadeId: string) => void;
  onNavigatePath: (path: string) => void;
}

export function ProductsPage({
  selectedProductShades,
  onSelectProductShade,
  onOpenProduct,
  onAddToBag,
  onAskQueryProduct,
  onNavigatePath,
}: ProductsPageProps) {
  const scrollToBand = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleProductClick = (e: MouseEvent<HTMLAnchorElement>, product: Product) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onOpenProduct(product);
  };

  const renderProductCard = (product: Product) => {
    const selectedShadeId =
      selectedProductShades[product.id] || product.defaultShadeId;
    const activeShade = SHADES[selectedShadeId] || SHADES[product.defaultShadeId];
    const effectivePrice = getEffectivePrice(product);
    const hasSale = Boolean(product.saleDiscountPercent);

    return (
      <article
        key={product.id}
        className="group h-full rounded-[20px] bg-white p-4 flex flex-col justify-between gap-4 transition-transform duration-150 ease-out hover:-translate-y-0.5 animate-fade-slide-up"
      >
        <div className="flex flex-col gap-4">
          <a
            href={getProductPath(product.id)}
            onClick={(e) => handleProductClick(e, product)}
            aria-label={`View details for ${product.name}`}
            className="block w-full rounded-[16px] overflow-hidden bg-[#F4F0E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
          >
            <SmartImage
              src={product.image}
              alt={product.imageAlt}
              fallbackLabel={product.name}
              className="w-full h-72 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </a>

          <div className="flex flex-col gap-1 px-1">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.1em] font-semibold text-[#7D111B]">
              {product.bandKicker}
            </span>
            <header className="flex items-baseline justify-between gap-2">
              <a
                href={getProductPath(product.id)}
                onClick={(e) => handleProductClick(e, product)}
                className="text-left font-title text-[20px] leading-[28px] tracking-[-0.1px] font-semibold text-[#231A0F] hover:text-[#7D111B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] rounded-sm"
              >
                {product.name}
              </a>
              <div className="flex flex-col items-end shrink-0 tabular-nums">
                <span className="font-title text-[16px] leading-[24px] font-semibold text-[#7D111B]">
                  {formatINR(hasSale ? effectivePrice : product.price)}
                </span>
                {hasSale && (
                  <span className="text-[12px] leading-[14px] text-[#8B716F] line-through">
                    {formatINR(product.price)}
                  </span>
                )}
              </div>
            </header>
          </div>
        </div>

        <footer className="px-1 pb-1 flex items-center justify-between gap-2">
          {product.hideSwatchRowOnCatalog ? (
            <span className="text-[12px] leading-[16px] font-medium text-[#584140]">
              {product.cardSpec}
            </span>
          ) : (
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label={`Available shades for ${product.name}`}
            >
              {product.shadeIds.map((shadeId) => {
                const shade = SHADES[shadeId];
                const isActive = shade.id === activeShade.id;
                return (
                  <button
                    key={shade.id}
                    type="button"
                    onClick={() => onSelectProductShade(product.id, shade.id)}
                    title={shade.label}
                    aria-label={`Select shade ${shade.name}`}
                    aria-pressed={isActive}
                    className={`w-5 h-5 rounded-full transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-1 ${
                      shade.hasBorder ? 'border border-[#DFBFBD]' : ''
                    } ${
                      isActive
                        ? 'ring-2 ring-[#7D111B] ring-offset-2 scale-110'
                        : 'hover:scale-110'
                    }`}
                    style={{ backgroundColor: shade.hex }}
                  />
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => onAskQueryProduct(product, activeShade.id)}
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#7D111B] text-white font-label text-[14px] leading-[20px] font-semibold hover:bg-[#59000C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2"
          >
            Ask a query
          </button>
        </footer>
      </article>
    );
  };

  const perfume = PERFUME_PRODUCTS[0];

  return (
    <div id="catalog" className="flex-1">
      {/* 3-Category Hero Launcher Strip */}
      <section className="bg-[#D5C4B2] py-8 md:py-10 border-b border-[#DFBFBD]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
              Full Catalog
            </span>
            <h1 className="font-display font-semibold text-[32px] md:text-[48px] lg:text-[52px] leading-[1.1] tracking-[-1px] text-[#231A0F] text-balance">
              Which Cherry makeup, skincare, or perfume fits your routine?
            </h1>
            <p className="font-body text-[15px] md:text-[16px] leading-[24px] text-[#231A0F] max-w-prose">
              Explore nine small-batch formulas designed to layer effortlessly. Looking to bundle? Save 25% on three sets in the{' '}
              <a
                href="/sale"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigatePath('/sale');
                }}
                className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#7D111B]/40 hover:decoration-[#7D111B]"
              >
                Christmas Sale
              </a>
              , or read our{' '}
              <a
                href="/blog"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigatePath('/blog');
                }}
                className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#7D111B]/40 hover:decoration-[#7D111B]"
              >
                beauty &amp; skincare blog
              </a>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => scrollToBand('makeup-section')}
              className="rounded-[20px] bg-white p-4 md:px-5 flex items-center justify-between gap-2 hover:bg-[#F2E0CD] transition-colors duration-150 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
            >
              <span className="font-title text-[19px] md:text-[20px] leading-[28px] font-semibold text-[#231A0F] tabular-nums">
                Makeup ({MAKEUP_PRODUCTS.length})
              </span>
              <ArrowDown className="w-5 h-5 text-[#7D111B] shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToBand('skincare-section')}
              className="rounded-[20px] bg-white p-4 md:px-5 flex items-center justify-between gap-2 hover:bg-[#F2E0CD] transition-colors duration-150 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
            >
              <span className="font-title text-[19px] md:text-[20px] leading-[28px] font-semibold text-[#231A0F] tabular-nums">
                Skincare &amp; Serums ({SKINCARE_PRODUCTS.length})
              </span>
              <ArrowDown className="w-5 h-5 text-[#7D111B] shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToBand('perfume-section')}
              className="rounded-[20px] bg-white p-4 md:px-5 flex items-center justify-between gap-2 hover:bg-[#F2E0CD] transition-colors duration-150 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
            >
              <span className="font-title text-[19px] md:text-[20px] leading-[28px] font-semibold text-[#231A0F] tabular-nums">
                Perfume ({PERFUME_PRODUCTS.length})
              </span>
              <ArrowDown className="w-5 h-5 text-[#7D111B] shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Band 1: Makeup */}
      <section
        id="makeup-section"
        aria-labelledby="band-makeup"
        className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 border-b border-[#DFBFBD] scroll-mt-20"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <h2
            id="band-makeup"
            className="font-display font-medium text-[32px] md:text-[44px] leading-[1.14] tracking-[-0.5px] text-[#231A0F] tabular-nums"
          >
            Makeup ({MAKEUP_PRODUCTS.length})
          </h2>
          <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.1em] font-semibold text-[#7D111B]">
            Cheek Tint · Concealer · BB Cream · Foundation
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {MAKEUP_PRODUCTS.map(renderProductCard)}
        </div>
      </section>

      {/* Band 2: Skincare & Serums */}
      <section
        id="skincare-section"
        aria-labelledby="band-skincare"
        className="bg-[#F4F0E8] py-16 border-b border-[#DFBFBD] scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <h2
              id="band-skincare"
              className="font-display font-medium text-[32px] md:text-[44px] leading-[1.14] tracking-[-0.5px] text-[#231A0F] tabular-nums"
            >
              Skincare &amp; Serums ({SKINCARE_PRODUCTS.length})
            </h2>
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.1em] font-semibold text-[#7D111B]">
              Serums · Night Cream
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SKINCARE_PRODUCTS.map(renderProductCard)}
          </div>
        </div>
      </section>

      {/* Band 3: Perfume */}
      {perfume && (
        <section
          id="perfume-section"
          aria-labelledby="band-perfume"
          className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 scroll-mt-20"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <h2
              id="band-perfume"
              className="font-display font-medium text-[32px] md:text-[44px] leading-[1.14] tracking-[-0.5px] text-[#231A0F] tabular-nums"
            >
              Perfume ({PERFUME_PRODUCTS.length})
            </h2>
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.1em] font-semibold text-[#7D111B]">
              Fragrance · Eau de Parfum
            </span>
          </div>

          <article className="rounded-[28px] bg-white p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <a
              href={getProductPath(perfume.id)}
              onClick={(e) => handleProductClick(e, perfume)}
              aria-label={`View details for ${perfume.name}`}
              className="md:col-span-5 rounded-[20px] overflow-hidden bg-[#F4F0E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
            >
              <SmartImage
                src={perfume.image}
                alt={perfume.imageAlt}
                fallbackLabel={perfume.name}
                className="w-full h-80 md:h-[360px] object-cover transition-transform duration-300 ease-out hover:scale-[1.03]"
              />
            </a>

            <div className="md:col-span-7 flex flex-col items-start gap-4">
              <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                {perfume.bandKicker}
              </span>

              <a
                href={getProductPath(perfume.id)}
                onClick={(e) => handleProductClick(e, perfume)}
                className="text-left font-display font-medium text-[34px] md:text-[44px] leading-[1.12] tracking-[-0.5px] text-[#231A0F] hover:text-[#7D111B] transition-colors"
              >
                {perfume.name}
              </a>

              <p className="text-[15px] leading-[23px] text-[#584140] max-w-[52ch]">
                {perfume.description}
              </p>

              {perfume.fragranceNotes && (
                <div className="w-full pt-3 border-t border-[#DFBFBD] grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
                  <div>
                    <div className="font-semibold text-[#231A0F]">Top</div>
                    <div className="text-[#584140]">{perfume.fragranceNotes.top}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#231A0F]">Heart</div>
                    <div className="text-[#584140]">{perfume.fragranceNotes.heart}</div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#231A0F]">Base</div>
                    <div className="text-[#584140]">{perfume.fragranceNotes.base}</div>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <span className="font-title text-[20px] font-semibold text-[#7D111B] tabular-nums">
                  {formatINR(perfume.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onAddToBag(perfume, perfume.defaultShadeId)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#D5C4B2] text-[#231A0F] font-label text-[14px] font-semibold hover:bg-[#F2E0CD] transition-colors whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>Add to bag</span>
                </button>
                <button
                  type="button"
                  onClick={() => onAskQueryProduct(perfume, perfume.defaultShadeId)}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#7D111B] text-white font-label text-[14px] font-semibold hover:bg-[#59000C] transition-colors whitespace-nowrap"
                >
                  Ask a query
                </button>
              </div>
            </div>
          </article>
        </section>
      )}
    </div>
  );
}
