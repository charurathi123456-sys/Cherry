import { MouseEvent, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { AppPage } from '../data/catalog';
import { getPagePath } from '../utils/router';

interface HeaderProps {
  activePage: AppPage;
  bagCount: number;
  bagBumpKey: number;
  onNavigate: (page: AppPage, sectionId?: string) => void;
  onOpenBag: () => void;
}

const NAV_ITEMS: { id: AppPage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'blog', label: 'Blog' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export function Header({
  activePage,
  bagCount,
  bagBumpKey,
  onNavigate,
  onOpenBag,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const linkBase =
    'font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] rounded-sm pb-0.5';

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, page: AppPage) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FAF6EE]/95 backdrop-blur-sm border-b border-[#DFBFBD]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-4 md:gap-8">
        <a
          href={getPagePath('home')}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] rounded-lg shrink-0 whitespace-nowrap"
        >
          <span className="font-display italic font-semibold text-[26px] md:text-[28px] leading-[34px] text-[#7D111B] tracking-tight">
            cherry
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={getPagePath(item.id)}
              onClick={(e) => handleLinkClick(e, item.id)}
              aria-current={activePage === item.id ? 'page' : undefined}
              className={`${linkBase} ${
                activePage === item.id
                  ? 'text-[#7D111B] border-b-2 border-[#7D111B]'
                  : 'text-[#231A0F] hover:text-[#7D111B]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            key={bagBumpKey}
            type="button"
            id="bag-button"
            onClick={onOpenBag}
            aria-label={`Shopping bag and queries with ${bagCount} items`}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D5C4B2] text-[#231A0F] font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150 hover:bg-[#7D111B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6EE] whitespace-nowrap shrink-0 ${
              bagBumpKey > 0 ? 'animate-bag-bump' : ''
            }`}
          >
            <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.8} aria-hidden="true" />
            <span className="tabular-nums">{bagCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-9 h-9 rounded-full bg-[#F4F0E8] text-[#231A0F] flex items-center justify-center hover:bg-[#D5C4B2] transition-colors shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#DFBFBD] bg-[#FAF6EE] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={getPagePath(item.id)}
              onClick={(e) => handleLinkClick(e, item.id)}
              aria-current={activePage === item.id ? 'page' : undefined}
              className={`text-left px-3 py-2.5 rounded-[12px] font-label text-[14px] font-semibold transition-colors ${
                activePage === item.id
                  ? 'bg-[#D5C4B2] text-[#231A0F]'
                  : 'text-[#231A0F] hover:bg-[#F4F0E8]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
