import { MouseEvent } from 'react';
import { AppPage } from '../data/catalog';
import { getPagePath } from '../utils/router';

interface FooterProps {
  onNavigate: (page: AppPage, sectionId?: string) => void;
  onOpenQuery: () => void;
}

const FOOTER_LINKS: { id: AppPage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'holiday', label: 'Christmas Sale' },
  { id: 'blog', label: 'Blog' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export function Footer({ onNavigate, onOpenQuery }: FooterProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, page: AppPage) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#F4F0E8] border-t border-[#DFBFBD] py-6">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-wrap items-center justify-between gap-6">
        <a
          href={getPagePath('home')}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] rounded-sm"
        >
          <span className="font-display italic font-semibold text-[28px] leading-[34px] text-[#7D111B]">
            cherry
          </span>
        </a>

        <div className="flex flex-wrap items-center gap-6 text-[13px] text-[#584140]">
          {FOOTER_LINKS.map((item) => (
            <a
              key={item.id}
              href={getPagePath(item.id)}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="hover:text-[#7D111B] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenQuery}
            className="hover:text-[#7D111B] transition-colors whitespace-nowrap font-semibold text-[#231A0F]"
          >
            Ask a query
          </button>
          <span className="text-[#8B716F] whitespace-nowrap">© 2026 Cherry</span>
        </div>
      </div>
    </footer>
  );
}
