import React, { useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import {
  DEFAULT_COMPANIES,
  DEFAULT_EVENTS,
  DEFAULT_FLOORS,
  DEFAULT_MEDIA,
  DEFAULT_NEWS,
  DEFAULT_SETTINGS,
} from './data/defaults';
import { testFirestoreConnection } from './lib/firebase';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import {
  EcosystemPage,
  LocationPage,
  SustainabilityPage,
} from './pages/EcosystemLocationSustainabilityPages';
import { GalleryPage, PartnershipsPage } from './pages/GalleryAndPartnershipPages';
import { HomePage } from './pages/HomePage';
import { InvestmentPage } from './pages/InvestmentPage';
import { OfficeSpacePage } from './pages/OfficeSpacePage';
import { BusinessForumPage, StartBusinessPage } from './pages/StartupAndForumPages';
import {
  ContactPage,
  NewsPage,
  StoriesPage,
  TransparencyPage,
} from './pages/TransparencyStoriesNewsContactPages';
import { fetchPublicSiteData, type PublicSiteData } from './services/db';
import type { EnquiryFunnel, Language, PageRoute } from './types';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'investment',
  'office-space',
  'start-a-business',
  'business-forum',
  'ecosystem',
  'location',
  'sustainability',
  'gallery',
  'partnerships',
  'transparency',
  'stories',
  'news',
  'contact',
  'admin',
];

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Solar Bhavan Palakkad – Sustainable Commercial Building & Office Space',
  about: 'About Solar Bhavan – V.H. Road, Palakkad Commercial Destination',
  investment: 'Investment Opportunities – Solar Bhavan Palakkad',
  'office-space': 'Commercial Office Space for Rent – Solar Bhavan Palakkad',
  'start-a-business': 'Start Your Business – Solar Bhavan Palakkad',
  'business-forum': 'Business Forum & Startup Ecosystem – Solar Bhavan',
  ecosystem: 'Resident Business Ecosystem – Solar Bhavan Palakkad',
  location: 'Location Advantage – V.H. Road, Palakkad | Solar Bhavan',
  sustainability: 'Sustainability & Solar Innovation – Solar Bhavan',
  gallery: 'Virtual Tour & Property Gallery – Solar Bhavan',
  partnerships: 'Partnerships & Collaboration – Solar Bhavan Palakkad',
  transparency: 'Investor Trust & Transparency Centre – Solar Bhavan',
  stories: 'Business Success Stories – Solar Bhavan Palakkad',
  news: 'Business News & Events – Solar Bhavan Palakkad',
  contact: 'Contact & Enquiries – Solar Bhavan Palakkad',
  admin: 'Admin Portal – Solar Bhavan',
};

function routeFromHash(): PageRoute {
  const cleaned = window.location.hash.replace(/^#\/?/, '').split('?')[0] as PageRoute;
  return VALID_ROUTES.includes(cleaned) ? cleaned : 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(routeFromHash);
  const [contactFunnel, setContactFunnel] = useState<EnquiryFunnel>('commercial');
  const [contactFloor, setContactFloor] = useState<string>('');
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem('sb_lang') === 'ml' ? 'ml' : 'en';
    } catch {
      return 'en';
    }
  });

  const [siteData, setSiteData] = useState<PublicSiteData>({
    settings: DEFAULT_SETTINGS,
    floors: DEFAULT_FLOORS,
    companies: DEFAULT_COMPANIES,
    news: DEFAULT_NEWS,
    events: DEFAULT_EVENTS,
    media: DEFAULT_MEDIA,
  });

  const refreshPublic = useCallback(async () => {
    try {
      const data = await fetchPublicSiteData();
      setSiteData(data);
    } catch {
      // Keep graceful defaults if Firestore is temporarily unreachable
    }
  }, []);

  useEffect(() => {
    testFirestoreConnection();
    refreshPublic();
  }, [refreshPublic]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(routeFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[route] || PAGE_TITLES.home;
  }, [route]);

  const handleToggleLanguage = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('sb_lang', lang);
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleNavigate = (
    nextRoute: PageRoute,
    funnel?: EnquiryFunnel,
    defaultFloor?: string,
  ) => {
    if (funnel) setContactFunnel(funnel);
    if (typeof defaultFloor === 'string') setContactFloor(defaultFloor);
    setRoute(nextRoute);
    const targetHash = nextRoute === 'home' ? '' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (route) {
      case 'about':
        return (
          <AboutPage
            settings={siteData.settings}
            floors={siteData.floors}
            onNavigate={handleNavigate}
          />
        );
      case 'investment':
        return (
          <InvestmentPage
            settings={siteData.settings}
            floors={siteData.floors}
            onNavigate={handleNavigate}
          />
        );
      case 'office-space':
        return <OfficeSpacePage floors={siteData.floors} defaultFloor={contactFloor} />;
      case 'start-a-business':
        return <StartBusinessPage floors={siteData.floors} />;
      case 'business-forum':
        return <BusinessForumPage events={siteData.events} />;
      case 'ecosystem':
        return <EcosystemPage companies={siteData.companies} onNavigate={handleNavigate} />;
      case 'location':
        return <LocationPage settings={siteData.settings} />;
      case 'sustainability':
        return <SustainabilityPage settings={siteData.settings} />;
      case 'gallery':
        return <GalleryPage media={siteData.media} />;
      case 'partnerships':
        return <PartnershipsPage floors={siteData.floors} />;
      case 'transparency':
        return <TransparencyPage />;
      case 'stories':
        return <StoriesPage companies={siteData.companies} news={siteData.news} />;
      case 'news':
        return <NewsPage news={siteData.news} />;
      case 'contact':
        return (
          <ContactPage
            settings={siteData.settings}
            floors={siteData.floors}
            defaultFunnel={contactFunnel}
            defaultFloor={contactFloor}
          />
        );
      case 'admin':
        return (
          <AdminPage
            settings={siteData.settings}
            floors={siteData.floors}
            companies={siteData.companies}
            media={siteData.media}
            onRefreshPublic={refreshPublic}
          />
        );
      case 'home':
      default:
        return (
          <HomePage
            settings={siteData.settings}
            floors={siteData.floors}
            companies={siteData.companies}
            news={siteData.news}
            language={language}
            onNavigate={handleNavigate}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#161917]">
        <SiteHeader
          activeRoute={route}
          onNavigate={handleNavigate}
          language={language}
          onToggleLanguage={handleToggleLanguage}
        />
        <main className="flex-1">{renderPage()}</main>
        <SiteFooter
          settings={siteData.settings}
          language={language}
          onToggleLanguage={handleToggleLanguage}
          onNavigate={handleNavigate}
        />
        <WhatsAppFloat settings={siteData.settings} />
      </div>
    </ErrorBoundary>
  );
}
