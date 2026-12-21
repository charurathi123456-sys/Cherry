import { SHADES, SWATCH_BAR_SHADE_IDS, formatINR } from '../data/catalog';

interface ShadeSwatchBarProps {
  selectedShadeId: string;
  onSelectShade: (shadeId: string) => void;
  onAskQueryWithShade: (shadeId: string) => void;
}

export function ShadeSwatchBar({
  selectedShadeId,
  onSelectShade,
  onAskQueryWithShade,
}: ShadeSwatchBarProps) {
  const activeShade = SHADES[selectedShadeId] || SHADES.bing;

  return (
    <section id="shades" className="bg-[#D5C4B2] py-16 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex flex-col gap-2">
            <h2 className="font-headline font-medium text-[28px] md:text-[36px] leading-[1.18] tracking-[-0.25px] text-[#231A0F] text-balance">
              Swipe on Cherry, sheer to bold.
            </h2>
          </div>

          <div className="md:col-span-7 rounded-[20px] bg-white p-6 flex flex-col gap-6">
            <div
              className="flex flex-wrap items-center gap-3 md:gap-4"
              role="group"
              aria-label="Cherry shade swatches"
            >
              {SWATCH_BAR_SHADE_IDS.map((shadeId) => {
                const shade = SHADES[shadeId];
                const isSelected = activeShade.id === shade.id;
                return (
                  <button
                    key={shade.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectShade(shade.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] ${
                      isSelected
                        ? 'bg-[#F2E0CD] text-[#231A0F] ring-2 ring-[#7D111B]'
                        : 'bg-[#F4F0E8] text-[#1C1C17] hover:bg-[#F2E0CD] hover:text-[#231A0F]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full shrink-0 ${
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

            <div className="pt-4 border-t border-[#DFBFBD] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className="w-11 h-11 rounded-full shrink-0 border-2 border-[#D5C4B2] transition-colors duration-200"
                  style={{ backgroundColor: activeShade.hex }}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="font-title text-[16px] leading-[24px] font-semibold text-[#1C1C17]">
                    {activeShade.label}
                  </div>
                  <div className="text-[13px] leading-[18px] text-[#584140] truncate">
                    {activeShade.undertone} · {activeShade.finish}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onAskQueryWithShade(activeShade.id)}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#7D111B] text-white font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap hover:bg-[#59000C] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2 tabular-nums"
              >
                Ask a query · {formatINR(1850)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
