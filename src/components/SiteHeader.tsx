import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { t } from '../lib/i18n';
import type { Language, PageRoute } from '../types';

interface SiteHeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, funnel?: 'investor' | 'commercial' | 'startup' | 'partnership') => void;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
}

const EXPLORE_GROUPS: { heading: string; items: { route: PageRoute; label: string; desc: string }[] }[] = [
  {
    heading: 'Business & Growth',
    items: [
      { route: 'start-a-business', label: 'Start a Business', desc: 'Establish new ventures in Palakkad' },
      { route: 'business-forum', label: 'Business Forum', desc: 'Planned networking & startup events' },
      { route: 'partnerships', label: 'Partnerships', desc: 'Corporate, institutional & strategic collaboration' },
      { route: 'stories', label: 'Success Stories', desc: 'Verified profiles & updates from resident firms' },
    ],
  },
  {
    heading: 'Property & Insights',
    items: [
      { route: 'location', label: 'Location Advantage', desc: 'V.H. Road connectivity & transit landmarks' },
      { route: 'sustainability', label: 'Sustainability', desc: 'Solar-powered commercial infrastructure' },
      { route: 'gallery', label: 'Virtual Tour & Gallery', desc: 'Authentic building photos & media categories' },
      { route: 'news', label: 'News & Events', desc: 'Announcements & commercial updates' },
    ],
  },
  {
    heading: 'Governance & Access',
    items: [
      { route: 'transparency', label: 'Transparency Centre', desc: 'Authorized investor documentation portal' },
      { route: 'contact', label: 'Contact & Enquiries', desc: 'Direct lines, WhatsApp & enquiry forms' },
      { route: 'admin', label: 'Admin Portal', desc: 'CRM leads & content management console' },
    ],
  },
];

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  activeRoute,
  onNavigate,
  language,
  onToggleLanguage,
}) => {
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setExploreOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const go = (route: PageRoute) => {
    setExploreOpen(false);
    setMobileOpen(false);
    onNavigate(route);
  };

  const navBtnClass = (route: PageRoute) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors pb-1 border-b ${
      activeRoute === route
        ? 'text-[#113224] border-[#B8943F]'
        : 'text-[#4B524E] border-transparent hover:text-[#113224] hover:border-[#DFDCD3]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#DFDCD3] no-print">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => go('home')}
          className="font-display text-lg md:text-xl font-extrabold tracking-[0.06em] text-[#113224] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#113224]"
        >
          SOLAR BHAVAN
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          <button type="button" onClick={() => go('about')} className={navBtnClass('about')}>
            {t('navAbout', language)}
          </button>
          <button type="button" onClick={() => go('investment')} className={navBtnClass('investment')}>
            {t('navInvestment', language)}
          </button>
          <button type="button" onClick={() => go('office-space')} className={navBtnClass('office-space')}>
            {t('navOfficeSpace', language)}
          </button>
          <button type="button" onClick={() => go('ecosystem')} className={navBtnClass('ecosystem')}>
            {t('navEcosystem', language)}
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setExploreOpen((prev) => !prev)}
              aria-expanded={exploreOpen}
              className="flex items-center gap-1.5 text-sm font-medium text-[#4B524E] hover:text-[#113224] whitespace-nowrap shrink-0 pb-1 border-b border-transparent transition-colors"
            >
              <span>{t('navMore', language)}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${exploreOpen ? 'rotate-180' : ''}`} />
            </button>

            {exploreOpen && (
              <div className="fixed left-1/2 -translate-x-1/2 top-20 w-[min(92vw,900px)] bg-[#FAF9F6] border border-[#DFDCD3] shadow-xl p-8 grid grid-cols-3 gap-8 z-50 fade-up-enter">
                {EXPLORE_GROUPS.map((group) => (
                  <div key={group.heading}>
                    <p className="text-xs font-semibold tracking-wider text-[#8C7030] mb-4">
                      {group.heading}
                    </p>
                    <ul className="space-y-3">
                      {group.items.map((item) => (
                        <li key={item.route}>
                          <button
                            type="button"
                            onClick={() => go(item.route)}
                            className="text-left group block w-full"
                          >
                            <span className="block text-sm font-semibold text-[#161917] group-hover:text-[#113224]">
                              {item.label}
                            </span>
                            <span className="block text-xs text-[#5C635F] mt-0.5 leading-snug">
                              {item.desc}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="col-span-3 pt-5 border-t border-[#DFDCD3] flex items-center justify-between">
                  <span className="text-xs text-[#5C635F]">
                    V.H. Road, Palakkad, Kerala – 678001
                  </span>
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => onToggleLanguage('en')}
                      className={`px-2.5 py-1 transition-colors ${
                        language === 'en'
                          ? 'bg-[#113224] text-[#FAF9F6]'
                          : 'text-[#4B524E] hover:text-[#113224]'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleLanguage('ml')}
                      className={`px-2.5 py-1 transition-colors ${
                        language === 'ml'
                          ? 'bg-[#113224] text-[#FAF9F6]'
                          : 'text-[#4B524E] hover:text-[#113224]'
                      }`}
                    >
                      മലയാളം
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => go('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold bg-[#113224] text-[#FAF9F6] hover:bg-[#184532] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t('navEnquire', language)}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#113224] border border-[#DFDCD3]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-[#FAF9F6] border-t border-[#DFDCD3] overflow-y-auto px-6 py-6 z-50">
          <div className="flex items-center justify-between pb-5 mb-5 border-b border-[#DFDCD3]">
            <span className="text-xs font-medium text-[#5C635F]">Language</span>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => onToggleLanguage('en')}
                className={`px-3 py-1.5 ${
                  language === 'en' ? 'bg-[#113224] text-[#FAF9F6]' : 'bg-[#F2F0EA] text-[#161917]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onToggleLanguage('ml')}
                className={`px-3 py-1.5 ${
                  language === 'ml' ? 'bg-[#113224] text-[#FAF9F6]' : 'bg-[#F2F0EA] text-[#161917]'
                }`}
              >
                മലയാളം
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#8C7030] mb-3">Primary</p>
              <div className="grid grid-cols-1 divide-y divide-[#DFDCD3]/70">
                {(
                  [
                    ['home', 'Home'],
                    ['about', 'About Solar Bhavan'],
                    ['investment', 'Investment Opportunities'],
                    ['office-space', 'Commercial Office Space'],
                    ['start-a-business', 'Start a Business'],
                    ['ecosystem', 'Business Ecosystem'],
                  ] as [PageRoute, string][]
                ).map(([route, label]) => (
                  <button
                    key={route}
                    type="button"
                    onClick={() => go(route)}
                    className={`py-3 text-left text-base font-medium ${
                      activeRoute === route ? 'text-[#113224] font-semibold' : 'text-[#2D3330]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#8C7030] mb-3">Discover More</p>
              <div className="grid grid-cols-1 divide-y divide-[#DFDCD3]/70">
                {(
                  [
                    ['business-forum', 'Business Forum & Events'],
                    ['location', 'Location Advantage'],
                    ['sustainability', 'Sustainability & Solar'],
                    ['gallery', 'Virtual Tour & Gallery'],
                    ['partnerships', 'Partnerships'],
                    ['transparency', 'Investor Transparency Centre'],
                    ['stories', 'Business Success Stories'],
                    ['news', 'News & Updates'],
                    ['contact', 'Contact & Enquiries'],
                    ['admin', 'Admin Portal'],
                  ] as [PageRoute, string][]
                ).map(([route, label]) => (
                  <button
                    key={route}
                    type="button"
                    onClick={() => go(route)}
                    className={`py-3 text-left text-base font-medium ${
                      activeRoute === route ? 'text-[#113224] font-semibold' : 'text-[#2D3330]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => go('contact')}
                className="w-full py-3.5 text-sm font-semibold bg-[#113224] text-[#FAF9F6]"
              >
                {t('navEnquire', language)}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
