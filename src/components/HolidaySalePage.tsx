import { MouseEvent, useState } from 'react';
import { ArrowLeft, ArrowRight, MessageSquare, ShoppingBag } from 'lucide-react';
import { ASSETS, SHADES, formatINR } from '../data/catalog';
import { SmartImage } from './SmartImage';

export interface ComboSelection {
  comboId: string;
  name: string;
  shadeSummary: string;
  shadeHex: string;
  image: string;
  unitPrice: number;
  originalPrice: number;
  promoLabel: string;
}

interface HolidaySalePageProps {
  onBackHome: () => void;
  onExploreProducts: () => void;
  onAddComboToBag: (combo: ComboSelection) => void;
  onAskComboQuery: (combo: ComboSelection) => void;
  onNavigatePath: (path: string) => void;
}

const TINT_SHADES = ['bing', 'cashmere', 'blossom'] as const;

export function HolidaySalePage({
  onBackHome,
  onExploreProducts,
  onAddComboToBag,
  onAskComboQuery,
  onNavigatePath,
}: HolidaySalePageProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePath(path);
  };
  const [duoLipShade, setDuoLipShade] = useState<string>('bing');
  const [duoCheekShade, setDuoCheekShade] = useState<string>('cashmere');
  const [scentLipShade, setScentLipShade] = useState<string>('bing');

  const duoRegular = 4000;
  const duoSale = Math.round(duoRegular * 0.75);

  const glowRegular = 7850;
  const glowSale = Math.round(glowRegular * 0.75);

  const scentRegular = 6700;
  const scentSale = Math.round(scentRegular * 0.75);

  const buildDuoSelection = (): ComboSelection => {
    const lip = SHADES[duoLipShade] || SHADES.bing;
    const cheek = SHADES[duoCheekShade] || SHADES.cashmere;
    return {
      comboId: `combo-lip-cheek:${lip.id}:${cheek.id}`,
      name: 'The Lip & Cheek Duo',
      shadeSummary: `${lip.name} + ${cheek.name}`,
      shadeHex: lip.hex,
      image: ASSETS.packagingDuo,
      unitPrice: duoSale,
      originalPrice: duoRegular,
      promoLabel: '25% Off Christmas Sale',
    };
  };

  const buildGlowSelection = (): ComboSelection => ({
    comboId: 'combo-glass-skin-trio',
    name: 'The Glass-Skin Glow Trio',
    shadeSummary: 'Skin Dew + Vitamin C + Barrier Cream',
    shadeHex: '#C47B2B',
    image: ASSETS.vitcSerum,
    unitPrice: glowSale,
    originalPrice: glowRegular,
    promoLabel: '25% Off Christmas Sale',
  });

  const buildScentSelection = (): ComboSelection => {
    const lip = SHADES[scentLipShade] || SHADES.bing;
    return {
      comboId: `combo-scent-stain:${lip.id}`,
      name: 'The Velvet Scent & Stain Edit',
      shadeSummary: `Eau de Parfum + ${lip.name}`,
      shadeHex: '#59000C',
      image: ASSETS.perfume,
      unitPrice: scentSale,
      originalPrice: scentRegular,
      promoLabel: '25% Off Christmas Sale',
    };
  };

  const renderShadeSelector = (
    label: string,
    selectedId: string,
    onChange: (id: string) => void
  ) => {
    const active = SHADES[selectedId] || SHADES.bing;
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between text-[13px]">
          <span className="font-semibold text-[#231A0F]">{label}</span>
          <span className="text-[#584140]">{active.name}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {TINT_SHADES.map((id) => {
            const shade = SHADES[id];
            const isSelected = shade.id === active.id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChange(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] ${
                  isSelected
                    ? 'bg-[#F2E0CD] text-[#231A0F] ring-2 ring-[#7D111B]'
                    : 'bg-[#F4F0E8] text-[#584140] hover:bg-[#F2E0CD] hover:text-[#231A0F]'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full shrink-0 ${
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
      </div>
    );
  };

  return (
    <main className="flex-1">
      {/* Festive Deep Cherry Editorial Header */}
      <section className="bg-[#7D111B] text-white py-10 md:py-14 border-b border-[#59000C]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-5">
          <a
            href="/"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#FFDAD8] hover:text-white transition-colors w-fit whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C4B2] rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <div className="flex flex-col gap-2 max-w-[680px]">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#FFDAD8]">
              Holiday Edit · 25% Off All Gift Sets
            </span>
            <h1 className="font-display italic font-medium text-[36px] md:text-[56px] leading-[1.08] tracking-[-1px] text-white text-balance">
              Christmas Sale Combos
            </h1>
            <p className="font-body text-[16px] leading-[24px] text-[#F2E0CD] max-w-prose">
              Three curated Cherry sets at a flat 25% holiday discount, ready in keepsake refillable packaging. Choose your preferred shades and add to bag or send an inquiry.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Combos Stack */}
      <section
        aria-label="Christmas sale 25% off combos"
        className="max-w-[1200px] mx-auto px-4 md:px-6 py-14 md:py-16 flex flex-col gap-8"
      >
        {/* Combo 1: Lip & Cheek Duo */}
        <article className="rounded-[28px] bg-white p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 rounded-[20px] overflow-hidden bg-[#F4F0E8]">
            <SmartImage
              src={ASSETS.packagingDuo}
              alt="The Lip and Cheek Duo featuring refillable Cheek Balm Compact and Lip Glaze"
              fallbackLabel="The Lip & Cheek Duo"
              className="w-full h-72 md:h-[380px] object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2 text-[12px]">
                <span className="uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                  Combo 01 · Makeup Edit
                </span>
                <span aria-hidden="true" className="text-[#8B716F]">·</span>
                <span className="font-semibold text-[#231A0F]">25% Off</span>
              </div>
              <h2 className="font-display font-medium text-[30px] md:text-[36px] leading-[1.16] text-[#231A0F]">
                The Lip &amp; Cheek Duo
              </h2>
              <div className="flex items-baseline gap-2.5 pt-0.5 tabular-nums">
                <span className="font-title text-[24px] font-semibold text-[#7D111B]">
                  {formatINR(duoSale)}
                </span>
                <span className="text-[15px] text-[#8B716F] line-through">
                  {formatINR(duoRegular)}
                </span>
                <span className="text-[13px] font-semibold text-[#584140]">
                  Save {formatINR(duoRegular - duoSale)}
                </span>
              </div>
            </div>

            <p className="text-[15px] leading-[22px] text-[#584140]">
              Our bestselling everyday pairing—one full-size{' '}
              <a
                href="/shop/lip-glaze"
                onClick={(e) => handleLinkClick(e, '/shop/lip-glaze')}
                className="font-semibold text-[#231A0F] hover:text-[#7D111B] underline underline-offset-4 decoration-[#DFBFBD]"
              >
                Lip &amp; Cheek Glaze
              </a>{' '}
              (6 ml) and one refillable{' '}
              <a
                href="/shop/cheek-balm"
                onClick={(e) => handleLinkClick(e, '/shop/cheek-balm')}
                className="font-semibold text-[#231A0F] hover:text-[#7D111B] underline underline-offset-4 decoration-[#DFBFBD]"
              >
                Cheek Balm Compact
              </a>{' '}
              (7 g).
            </p>

            <div className="pt-3 border-t border-[#DFBFBD] flex flex-col gap-4">
              {renderShadeSelector('1. Lip & Cheek Glaze shade', duoLipShade, setDuoLipShade)}
              {renderShadeSelector('2. Cheek Balm Compact shade', duoCheekShade, setDuoCheekShade)}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onAddComboToBag(buildDuoSelection())}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] font-semibold hover:bg-[#59000C] transition-colors whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Add combo · {formatINR(duoSale)}</span>
              </button>
              <button
                type="button"
                onClick={() => onAskComboQuery(buildDuoSelection())}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D5C4B2] text-[#231A0F] font-label text-[14px] font-semibold hover:bg-[#F2E0CD] transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Ask a query</span>
              </button>
            </div>
          </div>
        </article>

        {/* Combo 2: Glass-Skin Glow Trio */}
        <article className="rounded-[28px] bg-white p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 grid grid-cols-3 gap-2 rounded-[20px] overflow-hidden">
            <div className="bg-[#F4F0E8] h-72 md:h-[380px] overflow-hidden">
              <SmartImage
                src={ASSETS.skinDew}
                alt="Cherry Skin Dew Serum"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#F4F0E8] h-72 md:h-[380px] overflow-hidden">
              <SmartImage
                src={ASSETS.vitcSerum}
                alt="Vitamin C + Cherry Elixir"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#F4F0E8] h-72 md:h-[380px] overflow-hidden">
              <SmartImage
                src={ASSETS.nightCream}
                alt="Barrier Glow Cream"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2 text-[12px]">
                <span className="uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                  Combo 02 · Skincare Ritual
                </span>
                <span aria-hidden="true" className="text-[#8B716F]">·</span>
                <span className="font-semibold text-[#231A0F]">25% Off</span>
              </div>
              <h2 className="font-display font-medium text-[30px] md:text-[36px] leading-[1.16] text-[#231A0F]">
                The Glass-Skin Glow Trio
              </h2>
              <div className="flex items-baseline gap-2.5 pt-0.5 tabular-nums">
                <span className="font-title text-[24px] font-semibold text-[#7D111B]">
                  {formatINR(glowSale)}
                </span>
                <span className="text-[15px] text-[#8B716F] line-through">
                  {formatINR(glowRegular)}
                </span>
                <span className="text-[13px] font-semibold text-[#584140]">
                  Save {formatINR(glowRegular - glowSale)}
                </span>
              </div>
            </div>

            <p className="text-[15px] leading-[22px] text-[#584140]">
              Our complete three-step morning and evening skincare routine wrapped for gifting—hydrating, brightening, and locking in overnight barrier care.
            </p>

            <div className="pt-3 border-t border-[#DFBFBD] flex flex-col gap-2 text-[14px] text-[#231A0F]">
              <div className="flex items-baseline justify-between gap-2">
                <a
                  href="/shop/skin-dew"
                  onClick={(e) => handleLinkClick(e, '/shop/skin-dew')}
                  className="hover:text-[#7D111B] underline underline-offset-4 decoration-[#DFBFBD]"
                >
                  Cherry Skin Dew Serum · 30 ml
                </a>
                <span className="text-[#584140] tabular-nums">{formatINR(2450)}</span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <a
                  href="/shop/vitamin-c"
                  onClick={(e) => handleLinkClick(e, '/shop/vitamin-c')}
                  className="hover:text-[#7D111B] underline underline-offset-4 decoration-[#DFBFBD]"
                >
                  Vitamin C + Cherry Elixir · 30 ml
                </a>
                <span className="text-[#584140] tabular-nums">{formatINR(2650)}</span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <a
                  href="/shop/night-cream"
                  onClick={(e) => handleLinkClick(e, '/shop/night-cream')}
                  className="hover:text-[#7D111B] underline underline-offset-4 decoration-[#DFBFBD]"
                >
                  Barrier Glow Cream · 50 ml
                </a>
                <span className="text-[#584140] tabular-nums">{formatINR(2750)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onAddComboToBag(buildGlowSelection())}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] font-semibold hover:bg-[#59000C] transition-colors whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Add combo · {formatINR(glowSale)}</span>
              </button>
              <button
                type="button"
                onClick={() => onAskComboQuery(buildGlowSelection())}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D5C4B2] text-[#231A0F] font-label text-[14px] font-semibold hover:bg-[#F2E0CD] transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Ask a query</span>
              </button>
            </div>
          </div>
        </article>

        {/* Combo 3: Velvet Scent & Stain Edit */}
        <article className="rounded-[28px] bg-white p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-2 rounded-[20px] overflow-hidden">
            <div className="bg-[#F4F0E8] h-72 md:h-[380px] overflow-hidden">
              <SmartImage
                src={ASSETS.perfume}
                alt="Cherry Eau de Parfum flacon"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#F4F0E8] h-72 md:h-[380px] overflow-hidden">
              <SmartImage
                src={ASSETS.lipGlaze}
                alt="Cherry Lip and Cheek Glaze tube"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2 text-[12px]">
                <span className="uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                  Combo 03 · Fragrance &amp; Color
                </span>
                <span aria-hidden="true" className="text-[#8B716F]">·</span>
                <span className="font-semibold text-[#231A0F]">25% Off</span>
              </div>
              <h2 className="font-display font-medium text-[30px] md:text-[36px] leading-[1.16] text-[#231A0F]">
                The Velvet Scent &amp; Stain Edit
              </h2>
              <div className="flex items-baseline gap-2.5 pt-0.5 tabular-nums">
                <span className="font-title text-[24px] font-semibold text-[#7D111B]">
                  {formatINR(scentSale)}
                </span>
                <span className="text-[15px] text-[#8B716F] line-through">
                  {formatINR(scentRegular)}
                </span>
                <span className="text-[13px] font-semibold text-[#584140]">
                  Save {formatINR(scentRegular - scentSale)}
                </span>
              </div>
            </div>

            <p className="text-[15px] leading-[22px] text-[#584140]">
              Pair our full-size black cherry and amber{' '}
              <a
                href="/shop/perfume"
                onClick={(e) => handleLinkClick(e, '/shop/perfume')}
                className="font-semibold text-[#231A0F] hover:text-[#7D111B] underline underline-offset-4 decoration-[#DFBFBD]"
              >
                Cherry Eau de Parfum
              </a>{' '}
              (50 ml) with your choice of sheer{' '}
              <a
                href="/shop/lip-glaze"
                onClick={(e) => handleLinkClick(e, '/shop/lip-glaze')}
                className="font-semibold text-[#231A0F] hover:text-[#7D111B] underline underline-offset-4 decoration-[#DFBFBD]"
              >
                Lip &amp; Cheek Glaze
              </a>{' '}
              (6 ml).
            </p>

            <div className="pt-3 border-t border-[#DFBFBD]">
              {renderShadeSelector('Choose Lip & Cheek Glaze shade', scentLipShade, setScentLipShade)}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onAddComboToBag(buildScentSelection())}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] font-semibold hover:bg-[#59000C] transition-colors whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Add combo · {formatINR(scentSale)}</span>
              </button>
              <button
                type="button"
                onClick={() => onAskComboQuery(buildScentSelection())}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D5C4B2] text-[#231A0F] font-label text-[14px] font-semibold hover:bg-[#F2E0CD] transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Ask a query</span>
              </button>
            </div>
          </div>
        </article>

        {/* Bottom Quiet Redirect */}
        <div className="rounded-[24px] bg-[#D5C4B2] p-6 md:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="font-display italic text-[24px] text-[#231A0F]">
              Looking for individual products?
            </span>
            <span className="text-[14px] text-[#584140]">
              Explore every makeup, skincare, and fragrance item individually.
            </span>
          </div>
          <a
            href="/shop"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onExploreProducts();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] font-semibold hover:bg-[#59000C] transition-colors whitespace-nowrap"
          >
            <span>Browse all products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
