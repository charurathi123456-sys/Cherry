import { MouseEvent, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FaqItem } from '../data/faqs';

interface FaqSectionProps {
  id?: string;
  kicker?: string;
  heading: string;
  intro?: string;
  items: FaqItem[];
  surface?: 'cream' | 'linen';
  onNavigatePath: (path: string) => void;
}

export function FaqSection({
  id = 'faqs',
  kicker = 'Frequently Asked Questions',
  heading,
  intro,
  items,
  surface = 'linen',
  onNavigatePath,
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigatePath(path);
  };

  const bgClass =
    surface === 'linen'
      ? 'bg-[#F4F0E8] border-t border-[#DFBFBD]'
      : 'bg-[#FAF6EE] border-t border-[#DFBFBD]';

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`${bgClass} py-16`}>
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
            {kicker}
          </span>
          <h2
            id={`${id}-heading`}
            className="font-display font-medium text-[30px] md:text-[38px] leading-[1.15] tracking-[-0.5px] text-[#231A0F] text-balance"
          >
            {heading}
          </h2>
          {intro && (
            <p className="font-body text-[15px] leading-[23px] text-[#584140] max-w-prose">
              {intro}
            </p>
          )}
        </div>

        <div className="lg:col-span-8 flex flex-col gap-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${id}-panel-${item.id}`;
            const buttonId = `${id}-trigger-${item.id}`;
            return (
              <div
                key={item.id}
                className="rounded-[20px] bg-white border border-[#DFBFBD] overflow-hidden transition-colors"
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7D111B]"
                  >
                    <span className="font-title text-[17px] md:text-[18px] leading-[25px] font-semibold text-[#231A0F]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#7D111B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-5 pt-0 flex flex-col items-start gap-3 animate-fade-slide-up"
                  >
                    <p className="font-body text-[15px] leading-[24px] text-[#584140] max-w-prose">
                      {item.answer}
                    </p>
                    {item.linkLabel && item.linkPath && (
                      <a
                        href={item.linkPath}
                        onClick={(e) => handleLinkClick(e, item.linkPath!)}
                        className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-[#7D111B] hover:text-[#59000C] underline underline-offset-4 decoration-[#DFBFBD] hover:decoration-[#7D111B] transition-colors"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
