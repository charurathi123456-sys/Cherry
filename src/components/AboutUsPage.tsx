import { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { SmartImage } from './SmartImage';

interface AboutUsPageProps {
  onExploreProducts: () => void;
  onOpenBrandQuery: () => void;
  onNavigatePath: (path: string) => void;
}

export function AboutUsPage({
  onExploreProducts,
  onOpenBrandQuery,
  onNavigatePath,
}: AboutUsPageProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePath(path);
  };
  return (
    <main className="flex-1">
      {/* Editorial Hero Band */}
      <section className="bg-[#D5C4B2] py-16 border-b border-[#DFBFBD]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 flex flex-col gap-4">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
              Our Story
            </span>
            <h1 className="font-display font-semibold text-[32px] md:text-[48px] lg:text-[52px] leading-[1.1] tracking-[-1px] text-[#231A0F] text-balance">
              Why does Cherry blend skincare into everyday makeup?
            </h1>
            <p className="font-body text-[16px] leading-[24px] text-[#231A0F] max-w-prose">
              Because traditional lip and cheek tints felt sticky, dried out by noon, and came wrapped in disposable plastic. We suspend weightless pigment in cold-pressed cherry seed oil and plant squalane—learn more in our{' '}
              <a
                href="/blog/skincare"
                onClick={(e) => handleLinkClick(e, '/blog/skincare')}
                className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#7D111B]/40 hover:decoration-[#7D111B]"
              >
                skincare routine guide
              </a>{' '}
              or visit our{' '}
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#7D111B]/40 hover:decoration-[#7D111B]"
              >
                Mumbai atelier
              </a>
              .
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/shop"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onExploreProducts();
                }}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] leading-[20px] font-semibold hover:bg-[#59000C] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#D5C4B2]"
              >
                Explore all products
              </a>
              <button
                type="button"
                onClick={onOpenBrandQuery}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-[#231A0F] font-label text-[14px] leading-[20px] font-semibold hover:bg-[#F2E0CD] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
              >
                Ask a query
              </button>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="rounded-[28px] overflow-hidden bg-white">
              <SmartImage
                src={ASSETS.aboutAtelierHero}
                alt="Cherry beauty atelier table with fresh Bing cherries and serum bottles"
                fallbackLabel="Cherry Atelier"
                className="w-full h-[380px] md:h-[440px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Pillars Band */}
      <section
        aria-labelledby="pillars-heading"
        className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 border-b border-[#DFBFBD]"
      >
        <div className="flex flex-col gap-1 mb-8">
          <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
            What Guides Us
          </span>
          <h2
            id="pillars-heading"
            className="font-display font-medium text-[30px] md:text-[44px] leading-[1.14] tracking-[-0.5px] text-[#231A0F]"
          >
            Three standards behind every batch
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="h-full rounded-[20px] bg-[#F4F0E8] p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                Botanical Base
              </span>
              <h3 className="font-display font-medium text-[28px] leading-[34px] text-[#231A0F]">
                Cold-pressed cherry seed oil
              </h3>
              <p className="font-body text-[14px] leading-[21px] text-[#584140]">
                Every tint, balm, and serum starts with antioxidant-rich Bing cherry kernel oil and plant squalane for cushiony, breathable wear.
              </p>
            </div>
          </article>

          <article className="h-full rounded-[20px] bg-[#F4F0E8] p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                Zero Shortcuts
              </span>
              <h3 className="font-display font-medium text-[28px] leading-[34px] text-[#231A0F]">
                100% vegan &amp; fragrance-free
              </h3>
              <p className="font-body text-[14px] leading-[21px] text-[#584140]">
                Dermatologist-tested for sensitive skin without cyclic silicones, parabens, or synthetic dyes. Just pure pigment and barrier care.
              </p>
            </div>
          </article>

          <article className="h-full rounded-[20px] bg-[#F4F0E8] p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                Distinct Vessels
              </span>
              <h3 className="font-display font-medium text-[28px] leading-[34px] text-[#231A0F]">
                Crafted to keep, not toss
              </h3>
              <p className="font-body text-[14px] leading-[21px] text-[#584140]">
                Each product sits in its own custom cherry-red glass and brushed champagne-gold silhouette engineered for easy pod refills.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Ingredient & Formulation Spotlight */}
      <section
        aria-labelledby="formulation-heading"
        className="bg-[#F4F0E8] py-16 border-b border-[#DFBFBD]"
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <div className="rounded-[28px] overflow-hidden bg-white">
              <SmartImage
                src={ASSETS.aboutCherriesFormulation}
                alt="Fresh Bing cherries beside botanical serum droplets on travertine stone"
                fallbackLabel="Botanical Formulation"
                className="w-full h-[360px] md:h-[420px] object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col gap-4">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
              Formulation Lab
            </span>
            <h2
              id="formulation-heading"
              className="font-display font-medium text-[28px] md:text-[36px] leading-[1.18] tracking-[-0.25px] text-[#231A0F] text-balance"
            >
              Made for everyday fingers, not ten-step routines.
            </h2>
            <p className="font-body text-[16px] leading-[24px] text-[#584140] max-w-prose">
              We formulate in small batches across Mumbai and Seoul, pairing fruit-derived humectants with micro-milled pigments that melt into bare skin in seconds.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#DFBFBD]">
              <div className="flex flex-col gap-1">
                <span className="font-display font-medium text-[30px] md:text-[36px] leading-[42px] text-[#7D111B] tabular-nums">
                  94%
                </span>
                <span className="font-body text-[13px] md:text-[14px] leading-[20px] text-[#231A0F]">
                  Plant-derived actives
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display font-medium text-[30px] md:text-[36px] leading-[42px] text-[#7D111B] tabular-nums">
                  12 hr
                </span>
                <span className="font-body text-[13px] md:text-[14px] leading-[20px] text-[#231A0F]">
                  Weightless hydration
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-display font-medium text-[30px] md:text-[36px] leading-[42px] text-[#7D111B] tabular-nums">
                  0 g
                </span>
                <span className="font-body text-[13px] md:text-[14px] leading-[20px] text-[#231A0F]">
                  Virgin plastic in refills
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Refillable Packaging Philosophy */}
      <section aria-labelledby="craft-heading" className="bg-[#D5C4B2] py-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 flex flex-col gap-4">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
              Refillable Craft
            </span>
            <h2
              id="craft-heading"
              className="font-display font-medium text-[28px] md:text-[36px] leading-[1.18] tracking-[-0.25px] text-[#231A0F] text-balance"
            >
              Keep the weighted glass. Swap only the inner pod.
            </h2>
            <p className="font-body text-[16px] leading-[24px] text-[#231A0F] max-w-prose">
              Every Cherry compact, serum dropper, and lip wand is built to outlast its first fill. When you run out, pop in a fresh mono-material refill pod and keep the outer vessel on your shelf.
            </p>
            <div className="pt-2">
              <a
                href="/shop"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onExploreProducts();
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] leading-[20px] font-semibold hover:bg-[#59000C] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#D5C4B2]"
              >
                <span>Browse the collection</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="rounded-[28px] overflow-hidden bg-white">
              <SmartImage
                src={ASSETS.packagingDuo}
                alt="Refillable Cherry beauty packaging collection on travertine stone"
                fallbackLabel="Refillable Craft"
                className="w-full h-[360px] md:h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
