import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Phone, Sun } from 'lucide-react';
import { BuildingExplorer } from '../components/BuildingExplorer';
import { EnquiryForm } from '../components/EnquiryForm';
import { AUTHENTIC_BUILDING_IMAGE } from '../data/defaults';
import { t } from '../lib/i18n';
import type {
  CompanyRecord,
  EnquiryFunnel,
  FloorRecord,
  Language,
  NewsRecord,
  PageRoute,
  SiteSettings,
} from '../types';

interface HomePageProps {
  settings: SiteSettings;
  floors: FloorRecord[];
  companies: CompanyRecord[];
  news: NewsRecord[];
  language: Language;
  onNavigate: (route: PageRoute, funnel?: EnquiryFunnel, defaultFloor?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  settings,
  floors,
  companies,
  news,
  language,
  onNavigate,
}) => {
  const [quickFunnel, setQuickFunnel] = useState<'investor' | 'commercial'>('investor');

  const descriptor = settings.substantiatedSuperlative
    ? "India's First Solar-Powered Elevated Building"
    : 'A Solar-Powered Elevated Commercial Building';

  return (
    <div>
      {/* HERO: Asymmetric editorial architectural split with authentic Solar Bhavan photography */}
      <section className="bg-[#091B13] text-[#FAF9F6] overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-12 lg:py-0 grid grid-cols-1 lg:grid-cols-12 lg:min-h-[680px] items-stretch gap-10 lg:gap-12">
          <div className="lg:col-span-6 flex flex-col justify-center lg:py-20 space-y-7">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D2B262]">
              V.H. Road, Palakkad, Kerala – 678001
            </p>
            <h1 className="font-display text-[clamp(2.1rem,3.6vw,3.35rem)] font-bold leading-[1.09] tracking-[-0.02em] text-white">
              {t('heroHeadline', language)}
            </h1>
            <p className="text-base md:text-lg text-[#CED6D1] leading-relaxed max-w-xl">
              {t('heroSubheadline', language)}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('investment')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#D2B262] text-[#091B13] hover:bg-[#DEC37C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t('ctaInvest', language)}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('office-space')}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t('ctaSpace', language)}</span>
              </button>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('partnerships')}
                className="text-sm font-medium text-[#D2B262] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                {t('ctaPartner', language)}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[460px] lg:min-h-full overflow-hidden lg:-mr-10">
            <img
              src={AUTHENTIC_BUILDING_IMAGE}
              alt="Solar Bhavan elevated commercial building with blue solar-panel facade on V.H. Road, Palakkad"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center hero-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091B13]/80 via-transparent to-[#091B13]/15" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#D2B262]">{descriptor}</p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  Authentic Architectural Elevation · Solar Bhavan
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#091B13]/80 backdrop-blur text-white border border-white/25 hover:border-[#D2B262] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Gallery</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTY HIGHLIGHTS: Full-width architectural metric bar */}
      <section className="bg-[#FAF9F6] border-b border-[#DFDCD3]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div className="space-y-1">
            <p className="font-mono text-2xl md:text-3xl font-semibold tabular-nums text-[#113224]">
              {settings.floorsCount}
            </p>
            <p className="text-xs font-semibold tracking-wider text-[#5C635F]">
              {t('statFloors', language)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl md:text-3xl font-semibold tabular-nums text-[#113224]">
              {settings.totalAreaApprox}
            </p>
            <p className="text-xs font-semibold tracking-wider text-[#5C635F]">
              {t('statTotalArea', language)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl md:text-3xl font-semibold tabular-nums text-[#113224]">
              {settings.staircasesCount}
            </p>
            <p className="text-xs font-semibold tracking-wider text-[#5C635F]">
              {t('statStaircases', language)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl md:text-3xl font-semibold tabular-nums text-[#113224]">
              {settings.liftsCount}
            </p>
            <p className="text-xs font-semibold tracking-wider text-[#5C635F]">
              {t('statLift', language)}
            </p>
          </div>
          <div className="space-y-1 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 text-[#113224]">
              <Sun className="w-6 h-6 text-[#B8943F]" />
              <p className="font-display text-lg font-bold leading-tight">Solar-Powered</p>
            </div>
            <p className="text-xs font-semibold tracking-wider text-[#5C635F]">
              {t('statSolar', language)}
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION & WHY SOLAR BHAVAN */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Introduction
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-[1.15] text-[#113224]">
              A Sustainable Business Destination in the Heart of Palakkad.
            </h2>
            <p className="text-sm font-medium text-[#5C635F] pt-1">
              Invest. Establish. Connect. Grow.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <p className="text-base md:text-lg text-[#3A403D] leading-relaxed">
              Solar Bhavan combines distinctive elevated commercial architecture with integrated
              solar-powered infrastructure on V.H. Road, Palakkad. Positioned within walkable reach
              of Palakkad Town Railway Station and Palakkad Bus Stand, it serves enterprises,
              startups, professionals, and investors looking for a credible, future-focused
              commercial address.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 pt-6 border-t border-[#DFDCD3]">
              <div>
                <h3 className="font-display text-base font-bold text-[#113224] mb-1.5">
                  01. Sustainable Commercial Identity
                </h3>
                <p className="text-sm text-[#5C635F] leading-relaxed">
                  Distinctive blue solar-panel facade designed around renewable energy integration
                  and energy-conscious building presence.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#113224] mb-1.5">
                  02. Central Transit Connectivity
                </h3>
                <p className="text-sm text-[#5C635F] leading-relaxed">
                  Approx. 150 metres from Palakkad Town Railway Station and approx. 250 metres from
                  Palakkad Bus Stand, near colleges and government offices.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#113224] mb-1.5">
                  03. Four-Floor Commercial Scale
                </h3>
                <p className="text-sm text-[#5C635F] leading-relaxed">
                  Approximately 20,000 sq. ft. total building area (~5,000 sq. ft. per floor) served
                  by two staircases and one lift.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#113224] mb-1.5">
                  04. Active Resident Enterprises
                </h3>
                <p className="text-sm text-[#5C635F] leading-relaxed">
                  Already home to established businesses across solar energy and technology sectors,
                  creating a grounded commercial environment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INVESTMENT & COMMERCIAL SPACE ASYMMETRIC SPLIT */}
      <section className="bg-[#F2F0EA] border-y border-[#DFDCD3]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#113224] text-[#FAF9F6] p-8 md:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
                Investment Opportunities
              </p>
              <h2 className="font-display text-2xl md:text-4xl font-bold leading-tight text-white">
                Invest in the Future of Sustainable Commercial Infrastructure.
              </h2>
              <p className="text-sm md:text-base text-[#CED6D1] leading-relaxed max-w-xl">
                Explore strategic property investment, commercial partnerships, corporate occupancy,
                or joint business development discussions supported by a transparent financial
                estimator and verified document portal.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('investment')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#D2B262] text-[#091B13] hover:bg-[#DEC37C] transition-colors cursor-pointer"
              >
                <span>Explore Investment Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('transparency')}
                className="text-sm font-medium text-[#EAE8E1] hover:text-[#D2B262] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Transparency Centre
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DFDCD3] p-8 md:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
                Start Your Business
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold leading-tight text-[#113224]">
                Your Business. Your Vision. Our Address.
              </h2>
              <p className="text-sm text-[#4B524E] leading-relaxed">
                Designed to welcome startups, clinics, banks, IT teams, consultancies, training
                institutes, and showrooms seeking a prominent Palakkad headquarters.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('start-a-business')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#113224] text-[#FAF9F6] hover:bg-[#184532] transition-colors cursor-pointer"
              >
                <span>{t('ctaStartBusiness', language)}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE BUILDING EXPLORER */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-28 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Commercial Office Space
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#113224]">
              Interactive Building Explorer
            </h2>
            <p className="text-sm md:text-base text-[#5C635F] leading-relaxed">
              Inspect advertised commercial areas alongside approximate building specifications.
              Current availability is verified upon enquiry.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('office-space')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#113224] hover:text-[#8C7030] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Full Office Space Guide</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <BuildingExplorer
          floors={floors}
          onEnquireFloor={(floorName) => onNavigate('contact', 'commercial', floorName)}
        />
      </section>

      {/* EXISTING BUSINESS ECOSYSTEM */}
      <section className="bg-[#FAF9F6] border-t border-[#DFDCD3]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
                Business Ecosystem
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#113224]">
                Real Businesses. Real Presence. One Landmark Address.
              </h2>
              <p className="text-sm md:text-base text-[#5C635F] leading-relaxed">
                Solar Bhavan brings together enterprises across solar energy and technology sectors,
                creating an environment for commercial activity, collaboration, and growth.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ecosystem')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#113224] hover:text-[#8C7030] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Ecosystem</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {companies.slice(0, 3).map((company) => (
              <article
                key={company.id}
                className="bg-white border border-[#DFDCD3] p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#8C7030]">
                    {company.category}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#113224]">
                    {company.name}
                  </h3>
                  <p className="text-sm text-[#4B524E] leading-relaxed">
                    {company.description}
                  </p>
                </div>
                {company.websiteUrl && (
                  <a
                    href={company.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#113224] hover:text-[#8C7030] transition-colors"
                  >
                    <span>Visit Official Website</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION & SUSTAINABILITY BAND */}
      <section className="bg-[#091B13] text-[#FAF9F6]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-5 pb-10 lg:pb-0 border-b lg:border-b-0 lg:border-r border-white/10 lg:pr-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
              Strategic Location Advantage
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
              At the Centre of Palakkad’s Commercial Activity.
            </h2>
            <div className="grid grid-cols-2 gap-5 pt-2 text-sm">
              <div>
                <p className="font-mono text-lg font-semibold text-[#D2B262]">~150 m</p>
                <p className="text-[#CED6D1] mt-0.5">Palakkad Town Railway Station</p>
              </div>
              <div>
                <p className="font-mono text-lg font-semibold text-[#D2B262]">~250 m</p>
                <p className="text-[#CED6D1] mt-0.5">Palakkad Bus Stand</p>
              </div>
              <div>
                <p className="font-mono text-base font-semibold text-white">Nearby</p>
                <p className="text-[#CED6D1] mt-0.5">Victoria College &amp; Moyan School</p>
              </div>
              <div>
                <p className="font-mono text-base font-semibold text-white">Nearby</p>
                <p className="text-[#CED6D1] mt-0.5">Government Offices</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4 pt-3">
              <button
                type="button"
                onClick={() => onNavigate('location')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#D2B262] cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#D2B262]" />
                <span>Explore Location Map</span>
              </button>
              <a
                href={settings.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D2B262] hover:text-white"
              >
                <span>{t('ctaDirections', language)}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
                Sustainability &amp; Solar Innovation
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Powering a More Sustainable Business Future.
              </h2>
              <p className="text-sm md:text-base text-[#CED6D1] leading-relaxed">
                Solar Bhavan’s distinctive elevated architecture incorporates solar-panel cladding
                into a modern commercial landmark. Verified energy generation metrics are published
                directly as technical telemetry is supplied.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('sustainability')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#D2B262] cursor-pointer"
              >
                <span>View Solar &amp; Sustainability</span>
                <ArrowRight className="w-4 h-4 text-[#D2B262]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('partnerships')}
                className="text-sm font-medium text-[#CED6D1] hover:text-white cursor-pointer"
              >
                Partnership Opportunities
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST NEWS & UPDATES + TESTIMONIALS PLACEHOLDER NOTE */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 border-b border-[#DFDCD3]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
                  Latest Updates
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224] mt-1">
                  News &amp; Announcements
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="text-sm font-semibold text-[#113224] hover:text-[#8C7030] whitespace-nowrap cursor-pointer"
              >
                All News
              </button>
            </div>

            <div className="divide-y divide-[#DFDCD3] border-t border-[#DFDCD3]">
              {news.slice(0, 3).map((item) => (
                <article key={item.id} className="py-6 space-y-2">
                  <p className="text-xs font-medium text-[#5C635F]">
                    {item.kind} · {item.dateLabel || 'Update'}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#113224]">{item.title}</h3>
                  <p className="text-sm text-[#4B524E] leading-relaxed">{item.summary}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#F2F0EA] border border-[#DFDCD3] p-7 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Investor &amp; Resident Voices
            </p>
            <h3 className="font-display text-xl font-bold text-[#113224]">
              Verified Stories &amp; Testimonials
            </h3>
            <p className="text-sm text-[#4B524E] leading-relaxed">
              To preserve authenticity, we publish only verified testimonials and interviews from
              actual resident businesses and investors as they are supplied.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('stories')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#113224] hover:text-[#8C7030] pt-2 cursor-pointer"
            >
              <span>Visit Business Stories</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* DUAL QUICK ENQUIRY FUNNEL (Investor & Office Space) */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Direct Enquiries
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#113224]">
              Let’s Build Something Great Together.
            </h2>
            <p className="text-sm md:text-base text-[#4B524E] leading-relaxed">
              Connect with Solar Bhavan regarding commercial space availability, investment
              discussions, startups, or strategic partnerships.
            </p>

            <div className="pt-4 border-t border-[#DFDCD3] space-y-3 text-sm">
              <div className="flex items-start gap-2.5 text-[#2D3330]">
                <MapPin className="w-4 h-4 text-[#8C7030] shrink-0 mt-1" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5 font-mono tabular-nums text-[#113224] font-semibold">
                <Phone className="w-4 h-4 text-[#8C7030] shrink-0" />
                <a href={`tel:${settings.phonePrimary}`} className="hover:underline">
                  {settings.phonePrimary}
                </a>
                {settings.phoneSecondary && (
                  <>
                    <span aria-hidden="true" className="text-[#9AA6A0]">/</span>
                    <a href={`tel:${settings.phoneSecondary}`} className="hover:underline">
                      {settings.phoneSecondary}
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DFDCD3] p-6 md:p-10 space-y-6">
            <div className="flex border-b border-[#DFDCD3]">
              <button
                type="button"
                onClick={() => setQuickFunnel('investor')}
                className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  quickFunnel === 'investor'
                    ? 'border-[#113224] text-[#113224]'
                    : 'border-transparent text-[#5C635F] hover:text-[#113224]'
                }`}
              >
                Investor Enquiry
              </button>
              <button
                type="button"
                onClick={() => setQuickFunnel('commercial')}
                className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  quickFunnel === 'commercial'
                    ? 'border-[#113224] text-[#113224]'
                    : 'border-transparent text-[#5C635F] hover:text-[#113224]'
                }`}
              >
                Office Space Enquiry
              </button>
            </div>

            <EnquiryForm key={quickFunnel} funnel={quickFunnel} floors={floors} compact />
          </div>
        </div>
      </section>
    </div>
  );
};
