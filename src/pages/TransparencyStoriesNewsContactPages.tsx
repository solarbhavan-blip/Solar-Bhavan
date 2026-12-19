import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { ArrowUpRight, ExternalLink, Lock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { DOC_CATEGORIES } from '../data/defaults';
import { auth, googleProvider } from '../lib/firebase';
import {
  checkIsAdmin,
  checkIsAuthorizedInvestor,
  fetchAuthorizedInvestorDocs,
} from '../services/db';
import type {
  CompanyRecord,
  EnquiryFunnel,
  FloorRecord,
  InvestorDocRecord,
  NewsRecord,
  SiteSettings,
} from '../types';

export const TransparencyPage: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [docs, setDocs] = useState<InvestorDocRecord[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthReady(true);
      if (u && u.emailVerified) {
        const [adminFlag, invFlag] = await Promise.all([
          checkIsAdmin(u.uid, u.email, u.emailVerified),
          checkIsAuthorizedInvestor(u.email, u.emailVerified),
        ]);
        setIsAdminUser(adminFlag);
        setAuthorized(adminFlag || invFlag);
        if (adminFlag || invFlag) {
          setLoadingDocs(true);
          try {
            const list = await fetchAuthorizedInvestorDocs(adminFlag);
            setDocs(list);
          } catch {
            setDocs([]);
          } finally {
            setLoadingDocs(false);
          }
        } else {
          setDocs([]);
        }
      } else {
        setIsAdminUser(false);
        setAuthorized(false);
        setDocs([]);
      }
    });
    return unsub;
  }, []);

  const handleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      setAuthError(e instanceof Error ? e.message : 'Sign-in could not be completed.');
    }
  };

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Investor Trust &amp; Transparency Centre
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
            Transparency Builds Trust.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            Controlled repository for qualified investors. Confidential records are never published
            publicly, and no document or approval is claimed unless supplied and verified.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-12">
        {/* Document Categories Overview */}
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#113224]">
            Document Governance Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DOC_CATEGORIES.map((cat) => (
              <div key={cat} className="bg-white border border-[#DFDCD3] p-5 flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-[#2D3330]">{cat}</span>
                <Lock className="w-4 h-4 text-[#8C7030] shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Auth Gate & Controlled Access Area */}
        <div className="bg-white border border-[#DFDCD3] p-8 md:p-10 space-y-6">
          {!authReady ? (
            <p className="text-sm text-[#5C635F]">Verifying authentication status...</p>
          ) : !user ? (
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center gap-2 text-[#113224]">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="font-display text-xl font-bold">Authorized Investor Sign-In</h3>
              </div>
              <p className="text-sm text-[#4B524E] leading-relaxed">
                Sign in with your verified Google account. Only investors approved by the Solar
                Bhavan administration can access confidential documents.
              </p>
              {authError && <p className="text-xs text-[#7A2721]">{authError}</p>}
              <button
                type="button"
                onClick={handleSignIn}
                className="px-6 py-3 text-sm font-semibold bg-[#113224] text-white hover:bg-[#184532] transition-colors cursor-pointer"
              >
                Sign In With Google
              </button>
            </div>
          ) : !authorized ? (
            <div className="space-y-4 max-w-xl">
              <h3 className="font-display text-xl font-bold text-[#113224]">
                Access Request Pending Authorization
              </h3>
              <p className="text-sm text-[#4B524E] leading-relaxed">
                Signed in as <span className="font-mono font-medium">{user.email}</span>. This
                account is not yet listed on the authorized investor registry. Submit an investor
                enquiry or contact Solar Bhavan administration directly to request clearance.
              </p>
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="px-5 py-2.5 text-xs font-semibold border border-[#113224] text-[#113224] hover:bg-[#F2F0EA]"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DFDCD3]">
                <div>
                  <p className="text-xs font-medium text-[#8C7030]">
                    {isAdminUser ? 'Administrator Clearance' : 'Authorized Investor Access'}
                  </p>
                  <p className="text-sm font-mono text-[#161917]">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => signOut(auth)}
                  className="px-4 py-2 text-xs font-semibold border border-[#113224] text-[#113224] hover:bg-[#F2F0EA]"
                >
                  Sign Out
                </button>
              </div>

              {loadingDocs ? (
                <p className="text-sm text-[#5C635F]">Loading authorized documents...</p>
              ) : docs.length === 0 ? (
                <p className="text-sm text-[#5C635F]">
                  No verified investor documents have been uploaded yet. Administrators can publish
                  controlled documents from the Admin Portal.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {docs.map((docItem) => (
                    <div key={docItem.id} className="border border-[#DFDCD3] bg-[#FAF9F6] p-6 space-y-2.5">
                      <p className="text-xs font-medium text-[#8C7030]">
                        {docItem.category} · {docItem.verified ? 'Verified' : 'Pending Review'} ·{' '}
                        {docItem.accessLevel === 'admin' ? 'Admin Only' : 'Authorized Investors'}
                      </p>
                      <h4 className="font-display text-lg font-bold text-[#113224]">
                        {docItem.title}
                      </h4>
                      {docItem.summary && (
                        <p className="text-sm text-[#4B524E] leading-relaxed">{docItem.summary}</p>
                      )}
                      {docItem.documentUrl && (
                        <a
                          href={docItem.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#113224] hover:text-[#8C7030] pt-1"
                        >
                          <span>Open Document</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export const StoriesPage: React.FC<{
  companies: CompanyRecord[];
  news: NewsRecord[];
}> = ({ companies, news }) => {
  const storyItems = news.filter((n) => n.kind === 'Story');

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Business Success Stories
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
            Businesses Grow. Opportunities Expand.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            Editorial highlights strictly drawn from resident businesses operating at Solar Bhavan.
            We never publish fictional testimonials or fabricated reviews.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {companies.map((c) => (
            <article key={c.id} className="bg-white border border-[#DFDCD3] p-7 space-y-3">
              <p className="text-xs font-medium text-[#8C7030]">{c.category}</p>
              <h2 className="font-display text-xl font-bold text-[#113224]">{c.name}</h2>
              <p className="text-sm text-[#4B524E] leading-relaxed">{c.description}</p>
            </article>
          ))}
        </div>

        <div className="border-t border-[#DFDCD3] pt-12 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#113224]">
            Interviews &amp; Case Features
          </h2>
          {storyItems.length === 0 ? (
            <div className="border border-dashed border-[#C9C5B9] bg-[#F2F0EA] p-8">
              <p className="text-sm text-[#4B524E] leading-relaxed">
                Verified entrepreneur interviews and resident business milestones will appear here
                once submitted and approved via the Admin Portal.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {storyItems.map((st) => (
                <article key={st.id} className="bg-white border border-[#DFDCD3] p-7 space-y-2.5">
                  <p className="text-xs font-medium text-[#8C7030]">{st.dateLabel || 'Feature'}</p>
                  <h3 className="font-display text-xl font-bold text-[#113224]">{st.title}</h3>
                  <p className="text-sm text-[#4B524E] leading-relaxed">{st.summary}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export const NewsPage: React.FC<{ news: NewsRecord[] }> = ({ news }) => {
  const [filter, setFilter] = useState<'All' | NewsRecord['kind']>('All');
  const filtered = filter === 'All' ? news : news.filter((n) => n.kind === filter);

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Business News &amp; Updates
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
            Announcements &amp; Developments.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            Commercial space updates, resident announcements, investor communications, and
            sustainability developments managed by Solar Bhavan.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-16 space-y-8">
        <div className="flex flex-wrap gap-2">
          {(['All', 'Announcement', 'News', 'Sustainability', 'Story'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                filter === k
                  ? 'bg-[#113224] text-white border-[#113224]'
                  : 'bg-white text-[#2D3330] border-[#D4D0C6] hover:border-[#113224]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <article key={item.id} className="bg-white border border-[#DFDCD3] p-7 space-y-3">
              <p className="text-xs font-medium text-[#8C7030]">
                {item.kind} · {item.dateLabel || 'Update'}
              </p>
              <h2 className="font-display text-xl font-bold text-[#113224]">{item.title}</h2>
              <p className="text-sm text-[#4B524E] leading-relaxed">{item.summary}</p>
              {item.body && (
                <p className="text-sm text-[#5C635F] leading-relaxed pt-2 border-t border-[#EAE8E1]">
                  {item.body}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export const ContactPage: React.FC<{
  settings: SiteSettings;
  floors: FloorRecord[];
  defaultFunnel?: EnquiryFunnel;
  defaultFloor?: string;
}> = ({ settings, floors, defaultFunnel = 'commercial', defaultFloor = '' }) => {
  const [activeFunnel, setActiveFunnel] = useState<EnquiryFunnel>(defaultFunnel);

  const digits = (settings.whatsappNumber || settings.phonePrimary || '9288221100').replace(/\D/g, '');
  const waHref = `https://wa.me/${digits.startsWith('91') ? digits : `91${digits}`}?text=${encodeURIComponent(
    'Hello, I am interested in exploring a business or investment opportunity at Solar Bhavan.',
  )}`;

  const tabs: { id: EnquiryFunnel; label: string }[] = [
    { id: 'investor', label: 'Investor Enquiry' },
    { id: 'commercial', label: 'Office Space' },
    { id: 'startup', label: 'Startup Enquiry' },
    { id: 'partnership', label: 'Partnership' },
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Contact &amp; Enquiries
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
            Let’s Build Something Great Together.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            Reach our team directly by phone, WhatsApp, or submit a tailored enquiry for
            investment, commercial leasing, startups, or partnerships.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#113224]">Official Contact</h2>
            <div className="space-y-4 text-sm text-[#2D3330]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8C7030] shrink-0 mt-0.5" />
                <p className="leading-relaxed">{settings.address}</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#8C7030] shrink-0 mt-0.5" />
                <div className="space-y-1 font-mono tabular-nums font-semibold text-[#113224]">
                  <div>
                    <a href={`tel:${settings.phonePrimary}`} className="hover:underline">
                      {settings.phonePrimary}
                    </a>
                  </div>
                  {settings.phoneSecondary && (
                    <div>
                      <a href={`tel:${settings.phoneSecondary}`} className="hover:underline">
                        {settings.phoneSecondary}
                      </a>
                    </div>
                  )}
                </div>
              </div>
              {settings.contactEmail && (
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#8C7030] shrink-0" />
                  <a href={`mailto:${settings.contactEmail}`} className="hover:underline break-all">
                    {settings.contactEmail}
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#113224] text-white hover:bg-[#184532] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on WhatsApp ({settings.whatsappNumber || settings.phonePrimary})</span>
            </a>
            <a
              href={settings.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold border border-[#113224] text-[#113224] hover:bg-[#F2F0EA] transition-colors"
            >
              <span>Get Directions on Google Maps</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          {!settings.whatsappConfirmed && (
            <p className="text-xs text-[#5C635F]">
              Note: WhatsApp availability on {settings.whatsappNumber || settings.phonePrimary} is
              subject to administrator confirmation. Direct phone calls are always available.
            </p>
          )}
        </div>

        <div className="lg:col-span-7 bg-white border border-[#DFDCD3] p-6 md:p-10 space-y-6">
          <div className="flex flex-wrap border-b border-[#DFDCD3]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFunnel(tab.id)}
                className={`px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeFunnel === tab.id
                    ? 'border-[#113224] text-[#113224]'
                    : 'border-transparent text-[#5C635F] hover:text-[#113224]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <EnquiryForm
            key={`${activeFunnel}-${defaultFloor}`}
            funnel={activeFunnel}
            floors={floors}
            defaultFloor={activeFunnel === 'commercial' ? defaultFloor : ''}
          />
        </div>
      </section>
    </div>
  );
};
