import { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CATEGORY_TABS,
  CategoryFilter,
  HOME_PRODUCTS,
  PRODUCTS,
  Product,
  SHADES,
  formatINR,
} from '../data/catalog';
import { getPagePath, getProductPath } from '../utils/router';
import { SmartImage } from './SmartImage';

interface RitualsGridProps {
  activeFilter: CategoryFilter;
  onChangeFilter: (filter: CategoryFilter) => void;
  selectedProductShades: Record<string, string>;
  onSelectProductShade: (productId: string, shadeId: string) => void;
  onOpenProduct: (product: Product) => void;
  onAskQueryProduct: (product: Product, shadeId: string) => void;
  onViewAllProducts: () => void;
}

export function RitualsGrid({
  activeFilter,
  onChangeFilter,
  selectedProductShades,
  onSelectProductShade,
  onOpenProduct,
  onAskQueryProduct,
  onViewAllProducts,
}: RitualsGridProps) {
  const visibleProducts =
    activeFilter === 'all'
      ? HOME_PRODUCTS
      : HOME_PRODUCTS.filter((p) => p.category === activeFilter);

  const handleProductClick = (e: MouseEvent<HTMLAnchorElement>, product: Product) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onOpenProduct(product);
  };

  const handleViewAllClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onViewAllProducts();
  };

  return (
    <section
      id="rituals"
      className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 scroll-mt-20"
    >
      <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
        <div className="flex flex-col items-start gap-2">
          <h2 className="font-display font-medium text-[30px] md:text-[44px] leading-[1.14] tracking-[-0.5px] text-[#231A0F] text-balance">
            Skin first, cherry second.
          </h2>
          <a
            href={getPagePath('products')}
            onClick={handleViewAllClick}
            className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-[#7D111B] hover:text-[#59000C] transition-colors whitespace-nowrap"
          >
            <span>View all {PRODUCTS.length} products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div
          role="tablist"
          aria-label="Product categories"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#F4F0E8]"
        >
          {CATEGORY_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onChangeFilter(tab.id)}
                className={`px-4 py-2 rounded-full font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] ${
                  isSelected
                    ? 'bg-[#D5C4B2] text-[#231A0F]'
                    : 'text-[#584140] hover:bg-[#F2E0CD] hover:text-[#231A0F]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {visibleProducts.map((product) => {
          const selectedShadeId =
            selectedProductShades[product.id] || product.defaultShadeId;
          const activeShade = SHADES[selectedShadeId] || SHADES.bing;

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

                <header className="flex items-baseline justify-between gap-2 px-1">
                  <a
                    href={getProductPath(product.id)}
                    onClick={(e) => handleProductClick(e, product)}
                    className="text-left font-title text-[20px] leading-[28px] tracking-[-0.1px] font-semibold text-[#231A0F] hover:text-[#7D111B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] rounded-sm"
                  >
                    {product.name}
                  </a>
                  <span className="font-title text-[16px] leading-[24px] font-semibold text-[#7D111B] tabular-nums shrink-0">
                    {formatINR(product.price)}
                  </span>
                </header>
              </div>

              <footer className="px-1 pb-1 flex items-center justify-between gap-2">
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

                <button
                  type="button"
                  onClick={() => onAskQueryProduct(product, activeShade.id)}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#7D111B] text-white font-label text-[14px] leading-[20px] font-semibold hover:bg-[#59000C] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2"
                >
                  Ask a query
                </button>
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
