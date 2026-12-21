import { useEffect } from 'react';
import { X, ShoppingBag, MessageSquare } from 'lucide-react';
import {
  Product,
  SHADES,
  formatINR,
  getEffectivePrice,
} from '../data/catalog';
import { SmartImage } from './SmartImage';

interface ProductModalProps {
  product: Product | null;
  selectedShadeId: string;
  onSelectShade: (shadeId: string) => void;
  onClose: () => void;
  onAddToBag: (product: Product, shadeId: string) => void;
  onAskQuery: (product: Product, shadeId: string) => void;
}

export function ProductModal({
  product,
  selectedShadeId,
  onSelectShade,
  onClose,
  onAddToBag,
  onAskQuery,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeShade =
    SHADES[selectedShadeId] || SHADES[product.defaultShadeId] || SHADES.bing;
  const effectivePrice = getEffectivePrice(product);
  const hasSale = Boolean(product.saleDiscountPercent);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#231A0F]/45 backdrop-blur-[2px] animate-backdrop-in"
      />

      <div className="relative z-10 w-full max-w-[820px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#FAF6EE] grid grid-cols-1 md:grid-cols-12 animate-fade-slide-up">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 text-[#231A0F] flex items-center justify-center hover:bg-[#7D111B] hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="md:col-span-6 bg-[#F4F0E8]">
          <SmartImage
            src={product.image}
            alt={product.imageAlt}
            fallbackLabel={product.name}
            className="w-full h-72 md:h-full md:min-h-[480px] object-cover"
          />
        </div>

        <div className="md:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[12px] text-[#584140] font-semibold uppercase tracking-[0.1em]">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="normal-case tracking-normal font-medium">{product.size}</span>
            </div>

            <div>
              <h3
                id="product-modal-title"
                className="font-display font-medium text-[30px] leading-[36px] text-[#231A0F]"
              >
                {product.name}
              </h3>
              <div className="mt-1 flex items-baseline gap-2.5">
                <span className="font-title text-[20px] font-semibold text-[#7D111B] tabular-nums">
                  {formatINR(effectivePrice)}
                </span>
                {hasSale && (
                  <>
                    <span className="text-[14px] text-[#8B716F] line-through tabular-nums">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-[12px] font-semibold text-[#7D111B]">
                      {product.saleLabel}
                    </span>
                  </>
                )}
              </div>
            </div>

            <p className="text-[15px] leading-[23px] text-[#584140]">
              {product.description}
            </p>

            {/* Shade Picker or Fragrance Notes */}
            {product.fragranceNotes ? (
              <div className="pt-3 border-t border-[#DFBFBD] grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
                <div>
                  <div className="font-semibold text-[#231A0F]">Top</div>
                  <div className="text-[#584140]">{product.fragranceNotes.top}</div>
                </div>
                <div>
                  <div className="font-semibold text-[#231A0F]">Heart</div>
                  <div className="text-[#584140]">{product.fragranceNotes.heart}</div>
                </div>
                <div>
                  <div className="font-semibold text-[#231A0F]">Base</div>
                  <div className="text-[#584140]">{product.fragranceNotes.base}</div>
                </div>
              </div>
            ) : (
              product.shadeIds.length > 1 && (
                <div className="pt-3 border-t border-[#DFBFBD] flex flex-col gap-2.5">
                  <div className="flex items-baseline justify-between gap-2 text-[13px]">
                    <span className="font-semibold text-[#231A0F]">Shade</span>
                    <span className="text-[#584140]">{activeShade.label}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {product.shadeIds.map((shadeId) => {
                      const shade = SHADES[shadeId];
                      const isActive = shade.id === activeShade.id;
                      return (
                        <button
                          key={shade.id}
                          type="button"
                          onClick={() => onSelectShade(shade.id)}
                          aria-pressed={isActive}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] ${
                            isActive
                              ? 'bg-[#F2E0CD] text-[#231A0F] ring-2 ring-[#7D111B]'
                              : 'bg-white text-[#584140] hover:bg-[#F2E0CD] hover:text-[#231A0F]'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full shrink-0 ${
                              shade.hasBorder ? 'border border-[#DFBFBD]' : ''
                            }`}
                            style={{ backgroundColor: shade.hex }}
                            aria-hidden="true"
                          />
                          <span>{shade.name}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[13px] leading-[19px] text-[#584140]">
                    {activeShade.undertone} · {activeShade.finish}
                  </p>
                </div>
              )
            )}

            {/* Ingredients & Usage */}
            <div className="pt-3 border-t border-[#DFBFBD] flex flex-col gap-2 text-[13px] leading-[19px]">
              <div className="font-semibold text-[#231A0F]">Key skincare ingredients</div>
              <div className="text-[#584140]">{product.ingredients.join(' · ')}</div>
              <div className="mt-1 font-semibold text-[#231A0F]">How to apply</div>
              <p className="text-[#584140]">{product.howToUse}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, activeShade.id);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] font-semibold hover:bg-[#59000C] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Add to bag · {formatINR(effectivePrice)}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onAskQuery(product, activeShade.id);
                onClose();
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D5C4B2] text-[#231A0F] font-label text-[14px] font-semibold hover:bg-[#F2E0CD] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Ask a query</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
