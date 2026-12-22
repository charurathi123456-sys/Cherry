import { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS, CategoryFilter } from '../data/catalog';
import { getPagePath } from '../utils/router';
import { SmartImage } from './SmartImage';

interface HeroGridProps {
  onSelectCategory: (filter: CategoryFilter) => void;
  onOpenHolidaySet: () => void;
}

export function HeroGrid({ onSelectCategory, onOpenHolidaySet }: HeroGridProps) {
  const scrollToRituals = (filter: CategoryFilter) => {
    onSelectCategory(filter);
    const el = document.getElementById('rituals');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHolidayClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onOpenHolidaySet();
  };

  return (
    <section
      aria-label="Featured collections and holiday offers"
      className="max-w-[1200px] mx-auto px-4 md:px-6 pt-8 pb-16"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* Left Box: Makeup Products */}
        <button
          type="button"
          onClick={() => scrollToRituals('lip')}
          className="group text-left rounded-[28px] bg-[#D5C4B2] p-6 min-h-[500px] lg:min-h-[520px] flex flex-col justify-between gap-6 transition-colors duration-150 hover:bg-[#F2E0CD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE]"
        >
          <div className="w-full rounded-[20px] overflow-hidden bg-white">
            <SmartImage
              src={ASSETS.lipGlaze}
              alt="Cherry Lip and Cheek Glaze"
              fallbackLabel="Lip & Cheek Glaze"
              className="w-full h-72 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col items-start gap-2">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
              Makeup
            </span>
            <h1 className="font-display font-medium text-[34px] lg:text-[36px] leading-[40px] lg:leading-[42px] tracking-[-0.25px] text-[#231A0F]">
              Lip &amp; Cheek Tints
            </h1>
            <span className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7D111B] text-white font-label text-[14px] leading-[20px] font-semibold group-hover:bg-[#59000C] transition-colors duration-150 whitespace-nowrap">
              <span>Shop makeup</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </div>
        </button>

        {/* Center Box: Christmas Sale */}
        <a
          href={getPagePath('holiday')}
          onClick={handleHolidayClick}
          className="group rounded-[28px] bg-[#7D111B] p-6 min-h-[500px] lg:min-h-[520px] flex flex-col items-center justify-between text-center gap-4 transition-colors duration-150 hover:bg-[#59000C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5C4B2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE]"
        >
          <span className="px-3 py-1 rounded-full bg-[#F2E0CD] text-[#231A0F] font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold whitespace-nowrap">
            Holiday Edit
          </span>
          <div className="w-full rounded-[20px] overflow-hidden bg-[#59000C]">
            <SmartImage
              src={ASSETS.packagingDuo}
              alt="Cherry Holiday Gift Sets"
              fallbackLabel="Holiday Gift Sets"
              className="w-full h-56 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col items-center gap-1">
            <h2 className="font-display italic font-medium text-[40px] lg:text-[44px] leading-[46px] lg:leading-[50px] tracking-[-0.5px] text-white">
              Christmas Sale
            </h2>
            <p className="font-title text-[20px] leading-[28px] font-semibold text-[#FFDAD8]">
              25% Off Cherry Gift Sets
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#D5C4B2] text-[#231A0F] font-label text-[14px] leading-[20px] font-semibold group-hover:bg-[#F2E0CD] transition-colors duration-150 whitespace-nowrap">
            <span>Shop holiday</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </a>

        {/* Right Box: Skincare Sale */}
        <button
          type="button"
          onClick={() => scrollToRituals('skin')}
          className="group text-left rounded-[28px] bg-[#F2E0CD] border border-[#D5C4B2] p-6 min-h-[500px] lg:min-h-[520px] flex flex-col justify-between gap-6 transition-colors duration-150 hover:bg-[#D5C4B2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE]"
        >
          <div className="w-full rounded-[20px] overflow-hidden bg-white">
            <SmartImage
              src={ASSETS.skinDew}
              alt="Cherry Skin Dew Serum"
              fallbackLabel="Cherry Skin Dew"
              className="w-full h-72 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col items-start gap-2">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
              Skincare Sale
            </span>
            <h2 className="font-display font-medium text-[34px] lg:text-[36px] leading-[40px] lg:leading-[42px] tracking-[-0.25px] text-[#231A0F]">
              20% Off Skin Dew
            </h2>
            <span className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7D111B] text-white font-label text-[14px] leading-[20px] font-semibold group-hover:bg-[#59000C] transition-colors duration-150 whitespace-nowrap">
              <span>Shop skincare</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </div>
        </button>
      </div>
    </section>
  );
}
