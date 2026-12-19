import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { t } from '../lib/i18n';
import type { Language, PageRoute, SiteSettings } from '../types';

interface SiteFooterProps {
  settings: SiteSettings;
  language: Language;
  onToggleLanguage: (lang: Language) => void;
  onNavigate: (route: PageRoute) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({
  settings,
  language,
  onToggleLanguage,
  onNavigate,
}) => {
  return (
    <footer className="bg-[#091B13] text-[#EAE8E1] border-t border-[#184532] no-print">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-extrabold tracking-[0.06em] text-white"
            >
              SOLAR BHAVAN
            </button>
            <p className="text-sm text-[#C8CFCB] leading-relaxed max-w-sm">
              {t('footerMotto', language)} A solar-powered elevated commercial building bringing
              together enterprises, entrepreneurs, and long-term business opportunities in Palakkad.
            </p>
            <p className="text-xs font-medium tracking-wide text-[#D2B262]">
              {t('footerPath', language)}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#D2B262]">Property</p>
            <ul className="space-y-2.5 text-sm text-[#C8CFCB]">
              <li><button type="button" onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About Solar Bhavan</button></li>
              <li><button type="button" onClick={() => onNavigate('office-space')} className="hover:text-white transition-colors">Office Space</button></li>
              <li><button type="button" onClick={() => onNavigate('location')} className="hover:text-white transition-colors">Location Advantage</button></li>
              <li><button type="button" onClick={() => onNavigate('sustainability')} className="hover:text-white transition-colors">Sustainability</button></li>
              <li><button type="button" onClick={() => onNavigate('gallery')} className="hover:text-white transition-colors">Virtual Tour &amp; Gallery</button></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#D2B262]">Opportunities</p>
            <ul className="space-y-2.5 text-sm text-[#C8CFCB]">
              <li><button type="button" onClick={() => onNavigate('investment')} className="hover:text-white transition-colors">Investment Opportunities</button></li>
              <li><button type="button" onClick={() => onNavigate('start-a-business')} className="hover:text-white transition-colors">Start a Business</button></li>
              <li><button type="button" onClick={() => onNavigate('business-forum')} className="hover:text-white transition-colors">Business Forum</button></li>
              <li><button type="button" onClick={() => onNavigate('ecosystem')} className="hover:text-white transition-colors">Business Ecosystem</button></li>
              <li><button type="button" onClick={() => onNavigate('partnerships')} className="hover:text-white transition-colors">Partnerships</button></li>
              <li><button type="button" onClick={() => onNavigate('transparency')} className="hover:text-white transition-colors">Transparency Centre</button></li>
              <li><button type="button" onClick={() => onNavigate('stories')} className="hover:text-white transition-colors">Success Stories</button></li>
              <li><button type="button" onClick={() => onNavigate('news')} className="hover:text-white transition-colors">News &amp; Updates</button></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-[#D2B262]">Contact</p>
            <div className="space-y-3 text-sm text-[#C8CFCB]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D2B262] shrink-0 mt-1" />
                <span className="leading-relaxed">{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono tabular-nums">
                <Phone className="w-4 h-4 text-[#D2B262] shrink-0" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href={`tel:${settings.phonePrimary}`} className="hover:text-white transition-colors">
                    {settings.phonePrimary}
                  </a>
                  {settings.phoneSecondary && (
                    <a href={`tel:${settings.phoneSecondary}`} className="hover:text-white transition-colors">
                      {settings.phoneSecondary}
                    </a>
                  )}
                </div>
              </div>
              {settings.contactEmail && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D2B262] shrink-0" />
                  <a href={`mailto:${settings.contactEmail}`} className="hover:text-white transition-colors break-all">
                    {settings.contactEmail}
                  </a>
                </div>
              )}
              <a
                href={settings.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D2B262] hover:text-white transition-colors pt-1"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9AA6A0]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {new Date().getFullYear()} Solar Bhavan, Palakkad</span>
            <span aria-hidden="true">·</span>
            <span>www.solarbhavan.com</span>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => onNavigate('admin')} className="hover:text-white transition-colors">
              Admin Portal
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              className={`px-2.5 py-1 transition-colors ${
                language === 'en' ? 'bg-white/15 text-white' : 'hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('ml')}
              className={`px-2.5 py-1 transition-colors ${
                language === 'ml' ? 'bg-white/15 text-white' : 'hover:text-white'
              }`}
            >
              മലയാളം
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
