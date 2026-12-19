import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { Download, Plus, Save, ShieldCheck, Trash2 } from 'lucide-react';
import {
  AVAILABILITY_STATUSES,
  DOC_CATEGORIES,
  GALLERY_CATEGORIES,
  LEAD_STATUSES,
} from '../data/defaults';
import { auth, googleProvider } from '../lib/firebase';
import {
  checkIsAdmin,
  deleteAuthorizedInvestor,
  deleteCompany,
  deleteEnquiry,
  deleteEventItem,
  deleteInvestorDoc,
  deleteMediaItem,
  deleteNewsItem,
  fetchAllEnquiries,
  fetchAllEventsAdmin,
  fetchAllNewsAdmin,
  fetchAuthorizedInvestorDocs,
  fetchAuthorizedInvestorsAdmin,
  fetchEventRegistrationsAdmin,
  saveAuthorizedInvestor,
  saveCompany,
  saveEventItem,
  saveFloor,
  saveInvestorDoc,
  saveMediaItem,
  saveNewsItem,
  saveSettings,
  seedInitialContentToFirestore,
  updateEnquiryLead,
} from '../services/db';
import type {
  AuthorizedInvestorRecord,
  CompanyRecord,
  DocCategory,
  EnquiryFunnel,
  EnquiryRecord,
  EventRecord,
  EventRegistrationRecord,
  FloorRecord,
  GalleryCategory,
  InvestorDocRecord,
  LeadStatus,
  MediaRecord,
  NewsRecord,
  SiteSettings,
} from '../types';

type AdminTab =
  | 'crm'
  | 'settings'
  | 'floors'
  | 'companies'
  | 'news-events'
  | 'media'
  | 'transparency';

interface AdminPageProps {
  settings: SiteSettings;
  floors: FloorRecord[];
  companies: CompanyRecord[];
  media: MediaRecord[];
  onRefreshPublic: () => Promise<void>;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  settings,
  floors,
  companies,
  media,
  onRefreshPublic,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [tab, setTab] = useState<AdminTab>('crm');
  const [statusBanner, setStatusBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Admin data states
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [funnelFilter, setFunnelFilter] = useState<'all' | EnquiryFunnel>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | LeadStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLead, setSelectedLead] = useState<EnquiryRecord | null>(null);

  const [draftSettings, setDraftSettings] = useState<SiteSettings>(settings);
  const [draftFloors, setDraftFloors] = useState<FloorRecord[]>(floors);
  const [newsList, setNewsList] = useState<NewsRecord[]>([]);
  const [eventsList, setEventsList] = useState<EventRecord[]>([]);
  const [eventRegs, setEventRegs] = useState<EventRegistrationRecord[]>([]);
  const [docsList, setDocsList] = useState<InvestorDocRecord[]>([]);
  const [invAllowlist, setInvAllowlist] = useState<AuthorizedInvestorRecord[]>([]);

  // New item forms
  const [newCompany, setNewCompany] = useState({
    name: '',
    category: '',
    description: '',
    activities: '',
    websiteUrl: '',
    floorLocation: '',
  });
  const [newNews, setNewNews] = useState({
    title: '',
    kind: 'Announcement' as NewsRecord['kind'],
    summary: '',
    body: '',
    dateLabel: '',
    published: true,
  });
  const [newEvent, setNewEvent] = useState({
    title: '',
    dateLabel: '',
    location: 'Solar Bhavan, V.H. Road, Palakkad',
    description: '',
    eventStatus: 'Planned' as EventRecord['eventStatus'],
    published: true,
  });
  const [newMedia, setNewMedia] = useState({
    title: '',
    category: 'Building Exterior' as GalleryCategory,
    mediaType: 'image' as MediaRecord['mediaType'],
    url: '',
    caption: '',
    authentic: true,
  });
  const [newDoc, setNewDoc] = useState({
    title: '',
    category: 'Property Documentation' as DocCategory,
    summary: '',
    documentUrl: '',
    verified: true,
    accessLevel: 'authorized' as 'authorized' | 'admin',
  });
  const [newInvestor, setNewInvestor] = useState({
    email: '',
    name: '',
    organization: '',
  });

  useEffect(() => {
    setDraftSettings(settings);
  }, [settings]);

  useEffect(() => {
    setDraftFloors(floors);
  }, [floors]);

  const notify = (type: 'ok' | 'err', text: string) => {
    setStatusBanner({ type, text });
    window.setTimeout(() => setStatusBanner(null), 5000);
  };

  const loadAdminData = async () => {
    try {
      const [enq, nList, eList, eRegs, dList, iList] = await Promise.all([
        fetchAllEnquiries(),
        fetchAllNewsAdmin(),
        fetchAllEventsAdmin(),
        fetchEventRegistrationsAdmin(),
        fetchAuthorizedInvestorDocs(true),
        fetchAuthorizedInvestorsAdmin(),
      ]);
      setEnquiries(enq);
      setNewsList(nList);
      setEventsList(eList);
      setEventRegs(eRegs);
      setDocsList(dList);
      setInvAllowlist(iList);
    } catch {
      notify('err', 'Failed to load some admin collections.');
    }
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthReady(true);
      if (u && u.emailVerified) {
        const ok = await checkIsAdmin(u.uid, u.email, u.emailVerified);
        setIsAdminUser(ok);
        if (ok) {
          await loadAdminData();
        }
      } else {
        setIsAdminUser(false);
      }
    });
    return unsub;
  }, []);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      notify('err', e instanceof Error ? e.message : 'Unable to sign in.');
    }
  };

  const handleSeed = async () => {
    try {
      await seedInitialContentToFirestore();
      await onRefreshPublic();
      await loadAdminData();
      notify('ok', 'Initial verified property records saved to Firestore.');
    } catch {
      notify('err', 'Could not seed initial content.');
    }
  };

  const exportCsv = () => {
    const headers = ['ID', 'Funnel', 'Name', 'Organization', 'Phone', 'Email', 'Category', 'Floor', 'Area', 'Status', 'FollowUp', 'Notes', 'Message'];
    const escape = (v: string) => `"${(v || '').replace(/"/g, '""')}"`;
    const rows = filteredLeads.map((l) =>
      [l.id, l.funnel, l.name, l.organization, l.phone, l.email, l.category, l.preferredFloor, l.requiredArea, l.status, l.followUpDate, l.notes, l.message]
        .map((c) => escape(String(c ?? '')))
        .join(','),
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solar-bhavan-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredLeads = enquiries.filter((l) => {
    if (funnelFilter !== 'all' && l.funnel !== funnelFilter) return false;
    if (statusFilter !== 'all' && l.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        l.name.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        (l.organization || '').toLowerCase().includes(q) ||
        (l.email || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (!authReady) {
    return (
      <div className="max-w-[1360px] mx-auto px-5 py-24 text-sm text-[#5C635F]">
        Checking administrator authentication...
      </div>
    );
  }

  if (!user || !isAdminUser) {
    return (
      <div className="max-w-lg mx-auto px-5 py-24">
        <div className="bg-white border border-[#DFDCD3] p-8 md:p-10 space-y-5">
          <div className="flex items-center gap-2.5 text-[#113224]">
            <ShieldCheck className="w-6 h-6" />
            <h1 className="font-display text-2xl font-bold">Solar Bhavan Admin Portal</h1>
          </div>
          {!user ? (
            <>
              <p className="text-sm text-[#4B524E] leading-relaxed">
                Sign in with an authorized administrator Google account to manage CRM enquiries,
                property specifications, floors, ecosystem companies, media, and investor documents.
              </p>
              <button
                type="button"
                onClick={handleSignIn}
                className="w-full py-3 text-sm font-semibold bg-[#113224] text-white hover:bg-[#184532] cursor-pointer"
              >
                Sign In With Google
              </button>
            </>
          ) : (
            <>
              <p className="text-sm text-[#4B524E] leading-relaxed">
                Signed in as <span className="font-mono font-medium">{user.email}</span>. This
                account does not have administrator permissions for Solar Bhavan.
              </p>
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="w-full py-2.5 text-sm font-semibold border border-[#113224] text-[#113224]"
              >
                Sign Out
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  const inputClass = 'w-full px-3 py-2 text-sm bg-white border border-[#D4D0C6] text-[#161917] focus:outline-none focus:border-[#113224]';

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'crm', label: `CRM Leads (${enquiries.length})` },
    { id: 'settings', label: 'Property & Metrics' },
    { id: 'floors', label: 'Floors' },
    { id: 'companies', label: 'Ecosystem' },
    { id: 'news-events', label: 'News & Events' },
    { id: 'media', label: 'Gallery Media' },
    { id: 'transparency', label: 'Investor Docs' },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <div className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#D2B262]">
              Administration &amp; CRM
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white mt-1">
              Solar Bhavan Control Centre
            </h1>
            <p className="text-xs text-[#C8CFCB] font-mono mt-1">{user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSeed}
              className="px-4 py-2 text-xs font-semibold border border-[#D2B262] text-[#D2B262] hover:bg-[#D2B262] hover:text-[#091B13] transition-colors cursor-pointer"
            >
              Initialize Default Content
            </button>
            <button
              type="button"
              onClick={() => signOut(auth)}
              className="px-4 py-2 text-xs font-semibold border border-white/30 text-white hover:bg-white/10 cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-8 space-y-6">
        {statusBanner && (
          <div
            className={`px-4 py-3 text-sm font-medium border ${
              statusBanner.type === 'ok'
                ? 'bg-[#EAF3EE] border-[#113224]/30 text-[#113224]'
                : 'bg-[#FDF3F2] border-[#D9827C] text-[#7A2721]'
            }`}
          >
            {statusBanner.text}
          </div>
        )}

        <div className="flex flex-wrap gap-1 border-b border-[#DFDCD3]">
          {tabs.map((tItem) => (
            <button
              key={tItem.id}
              type="button"
              onClick={() => setTab(tItem.id)}
              className={`px-4 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                tab === tItem.id
                  ? 'border-[#113224] text-[#113224]'
                  : 'border-transparent text-[#5C635F] hover:text-[#113224]'
              }`}
            >
              {tItem.label}
            </button>
          ))}
        </div>

        {/* 1. CRM LEADS */}
        {tab === 'crm' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, phone, org..."
                  className="px-3 py-2 text-sm bg-white border border-[#D4D0C6] w-60"
                />
                <select
                  value={funnelFilter}
                  onChange={(e) => setFunnelFilter(e.target.value as 'all' | EnquiryFunnel)}
                  className="px-3 py-2 text-sm bg-white border border-[#D4D0C6]"
                >
                  <option value="all">All Funnels</option>
                  <option value="investor">Investor</option>
                  <option value="commercial">Commercial Space</option>
                  <option value="startup">Startup</option>
                  <option value="partnership">Partnership</option>
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | LeadStatus)}
                  className="px-3 py-2 text-sm bg-white border border-[#D4D0C6]"
                >
                  <option value="all">All Statuses</option>
                  {LEAD_STATUSES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#113224] text-white hover:bg-[#184532] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 overflow-x-auto bg-white border border-[#DFDCD3]">
                {filteredLeads.length === 0 ? (
                  <p className="p-8 text-sm text-[#5C635F]">No matching enquiries found.</p>
                ) : (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F2F0EA] border-b border-[#DFDCD3]">
                      <tr>
                        <th className="p-3">Lead</th>
                        <th className="p-3">Funnel</th>
                        <th className="p-3">Phone</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAE8E1]">
                      {filteredLeads.map((lead) => (
                        <tr
                          key={lead.id}
                          onClick={() => setSelectedLead(lead)}
                          className={`cursor-pointer hover:bg-[#FAF9F6] ${
                            selectedLead?.id === lead.id ? 'bg-[#F2F0EA]' : ''
                          }`}
                        >
                          <td className="p-3">
                            <div className="font-semibold text-[#113224]">{lead.name}</div>
                            <div className="text-[#5C635F]">{lead.organization || lead.category}</div>
                          </td>
                          <td className="p-3 capitalize">{lead.funnel}</td>
                          <td className="p-3 font-mono tabular-nums">{lead.phone}</td>
                          <td className="p-3 font-medium">{lead.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              <div className="lg:col-span-5 bg-white border border-[#DFDCD3] p-6 space-y-4">
                {!selectedLead ? (
                  <p className="text-sm text-[#5C635F]">Select a lead to update status, notes, or follow-up date.</p>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#DFDCD3]">
                      <div>
                        <p className="text-xs font-medium text-[#8C7030] capitalize">{selectedLead.funnel} Enquiry</p>
                        <h3 className="font-display text-lg font-bold text-[#113224]">{selectedLead.name}</h3>
                        <p className="text-xs font-mono text-[#5C635F]">{selectedLead.phone} {selectedLead.email ? `· ${selectedLead.email}` : ''}</p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteEnquiry(selectedLead.id);
                          setSelectedLead(null);
                          await loadAdminData();
                          notify('ok', 'Lead deleted.');
                        }}
                        className="p-1.5 text-[#7A2721] hover:bg-[#FDF3F2]"
                        title="Delete lead"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xs text-[#4B524E] space-y-1">
                      {selectedLead.organization && <p><strong>Organization:</strong> {selectedLead.organization}</p>}
                      {selectedLead.category && <p><strong>Category:</strong> {selectedLead.category}</p>}
                      {selectedLead.preferredFloor && <p><strong>Preferred Floor:</strong> {selectedLead.preferredFloor}</p>}
                      {selectedLead.requiredArea && <p><strong>Required Area:</strong> {selectedLead.requiredArea}</p>}
                      {selectedLead.expectedDate && <p><strong>Expected Date:</strong> {selectedLead.expectedDate}</p>}
                      {selectedLead.investmentInterest && <p><strong>Interest:</strong> {selectedLead.investmentInterest}</p>}
                      {selectedLead.message && <p className="pt-1"><strong>Message:</strong> {selectedLead.message}</p>}
                    </div>
                    <div className="space-y-3 pt-2">
                      <div>
                        <label className="block text-xs font-semibold mb-1">Lead Status</label>
                        <select
                          value={selectedLead.status}
                          onChange={(e) => setSelectedLead({ ...selectedLead, status: e.target.value as LeadStatus })}
                          className={inputClass}
                        >
                          {LEAD_STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Follow-up Date</label>
                        <input
                          type="date"
                          value={selectedLead.followUpDate || ''}
                          onChange={(e) => setSelectedLead({ ...selectedLead, followUpDate: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Internal Notes</label>
                        <textarea
                          rows={2}
                          value={selectedLead.notes || ''}
                          onChange={(e) => setSelectedLead({ ...selectedLead, notes: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Contact History</label>
                        <textarea
                          rows={3}
                          value={selectedLead.contactHistory || ''}
                          onChange={(e) => setSelectedLead({ ...selectedLead, contactHistory: e.target.value })}
                          placeholder="Log call summaries and follow-up dates..."
                          className={inputClass}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await updateEnquiryLead(selectedLead, {
                              status: selectedLead.status,
                              followUpDate: selectedLead.followUpDate || '',
                              notes: selectedLead.notes || '',
                              contactHistory: selectedLead.contactHistory || '',
                            });
                            await loadAdminData();
                            notify('ok', 'Lead updated successfully.');
                          } catch {
                            notify('err', 'Failed to update lead.');
                          }
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#113224] text-white cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Lead Updates</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 2. SETTINGS */}
        {tab === 'settings' && (
          <div className="bg-white border border-[#DFDCD3] p-6 md:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {([
                ['propertyName', 'Property Name'],
                ['tagline', 'Tagline'],
                ['address', 'Official Address'],
                ['phonePrimary', 'Primary Phone'],
                ['phoneSecondary', 'Secondary Phone'],
                ['whatsappNumber', 'WhatsApp Number'],
                ['contactEmail', 'Verified Contact Email (optional)'],
                ['mapsUrl', 'Google Maps Link'],
                ['totalAreaApprox', 'Approx. Total Area'],
                ['investorValuation', 'Verified Valuation'],
                ['investorRequirement', 'Investment Requirement'],
                ['investorOwnershipInfo', 'Ownership Information'],
                ['investorRentalIncome', 'Verified Rental Income'],
                ['investorOperatingExpenses', 'Operating Expenses'],
                ['investorOccupancy', 'Verified Occupancy'],
                ['investorMaintenanceCosts', 'Maintenance Costs'],
                ['investorProjectedPerformance', 'Projected Performance'],
                ['investorPackUrl', 'Investor Pack PDF URL'],
                ['solarCapacityKw', 'Installed Solar Capacity (kW)'],
                ['solarDailyGeneration', 'Daily Generation (kWh)'],
                ['solarMonthlyGeneration', 'Monthly Generation (kWh)'],
                ['solarConsumption', 'Energy Consumption (kWh)'],
                ['solarSavings', 'Verified Energy Savings'],
                ['solarEnvironmentalImpact', 'Environmental Impact'],
              ] as [keyof SiteSettings, string][]).map(([key, label]) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-[#2D3330] mb-1">{label}</label>
                  <input
                    value={String(draftSettings[key] ?? '')}
                    onChange={(e) => setDraftSettings({ ...draftSettings, [key]: e.target.value })}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 pt-2 text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draftSettings.whatsappConfirmed}
                  onChange={(e) => setDraftSettings({ ...draftSettings, whatsappConfirmed: e.target.checked })}
                />
                <span>Confirm WhatsApp number is active</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draftSettings.substantiatedSuperlative}
                  onChange={(e) => setDraftSettings({ ...draftSettings, substantiatedSuperlative: e.target.checked })}
                />
                <span>Enable substantiated “India’s First” claim</span>
              </label>
            </div>

            <button
              type="button"
              onClick={async () => {
                try {
                  await saveSettings(draftSettings);
                  await onRefreshPublic();
                  notify('ok', 'Property settings and verified metrics saved.');
                } catch {
                  notify('err', 'Could not save settings.');
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#113224] text-white hover:bg-[#184532] cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save All Settings</span>
            </button>
          </div>
        )}

        {/* 3. FLOORS */}
        {tab === 'floors' && (
          <div className="space-y-6">
            {draftFloors.map((floor, idx) => (
              <div key={floor.id} className="bg-white border border-[#DFDCD3] p-6 space-y-4">
                <h3 className="font-display text-lg font-bold text-[#113224]">{floor.name}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Availability Status</label>
                    <select
                      value={floor.availabilityStatus}
                      onChange={(e) => {
                        const copy = [...draftFloors];
                        copy[idx] = { ...floor, availabilityStatus: e.target.value as FloorRecord['availabilityStatus'] };
                        setDraftFloors(copy);
                      }}
                      className={inputClass}
                    >
                      {AVAILABILITY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Advertised Area</label>
                    <input
                      value={floor.advertisedArea}
                      onChange={(e) => {
                        const copy = [...draftFloors];
                        copy[idx] = { ...floor, advertisedArea: e.target.value };
                        setDraftFloors(copy);
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Available Area</label>
                    <input
                      value={floor.availableArea}
                      onChange={(e) => {
                        const copy = [...draftFloors];
                        copy[idx] = { ...floor, availableArea: e.target.value };
                        setDraftFloors(copy);
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Occupied Area</label>
                    <input
                      value={floor.occupiedArea}
                      onChange={(e) => {
                        const copy = [...draftFloors];
                        copy[idx] = { ...floor, occupiedArea: e.target.value };
                        setDraftFloors(copy);
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Rental Rate Note</label>
                    <input
                      value={floor.rentalRateNote}
                      onChange={(e) => {
                        const copy = [...draftFloors];
                        copy[idx] = { ...floor, rentalRateNote: e.target.value };
                        setDraftFloors(copy);
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Floor Plan URL</label>
                    <input
                      value={floor.floorPlanUrl}
                      onChange={(e) => {
                        const copy = [...draftFloors];
                        copy[idx] = { ...floor, floorPlanUrl: e.target.value };
                        setDraftFloors(copy);
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await saveFloor(floor);
                    await onRefreshPublic();
                    notify('ok', `${floor.name} saved.`);
                  }}
                  className="px-5 py-2 text-xs font-semibold bg-[#113224] text-white cursor-pointer"
                >
                  Save {floor.name}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* 4. COMPANIES */}
        {tab === 'companies' && (
          <div className="space-y-6">
            <div className="bg-white border border-[#DFDCD3] p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#113224]">Add Resident Enterprise</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input placeholder="Company Name" value={newCompany.name} onChange={(e) => setNewCompany({ ...newCompany, name: e.target.value })} className={inputClass} />
                <input placeholder="Sector / Category" value={newCompany.category} onChange={(e) => setNewCompany({ ...newCompany, category: e.target.value })} className={inputClass} />
                <input placeholder="Official Website URL" value={newCompany.websiteUrl} onChange={(e) => setNewCompany({ ...newCompany, websiteUrl: e.target.value })} className={inputClass} />
                <input placeholder="Floor / Location" value={newCompany.floorLocation} onChange={(e) => setNewCompany({ ...newCompany, floorLocation: e.target.value })} className={inputClass} />
                <input placeholder="Business Activities" value={newCompany.activities} onChange={(e) => setNewCompany({ ...newCompany, activities: e.target.value })} className={`${inputClass} md:col-span-2`} />
                <textarea placeholder="Verified Company Description" rows={2} value={newCompany.description} onChange={(e) => setNewCompany({ ...newCompany, description: e.target.value })} className={`${inputClass} md:col-span-3`} />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newCompany.name || !newCompany.category || !newCompany.description) return;
                  await saveCompany({
                    id: '',
                    ...newCompany,
                    logoUrl: '',
                    photoUrl: '',
                    verified: true,
                    order: companies.length + 1,
                  });
                  setNewCompany({ name: '', category: '', description: '', activities: '', websiteUrl: '', floorLocation: '' });
                  await onRefreshPublic();
                  notify('ok', 'Resident company added.');
                }}
                className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold bg-[#113224] text-white cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Company</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {companies.map((c) => (
                <div key={c.id} className="bg-white border border-[#DFDCD3] p-5 flex justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#8C7030]">{c.category}</p>
                    <p className="font-bold text-[#113224]">{c.name}</p>
                    <p className="text-xs text-[#5C635F] mt-1">{c.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteCompany(c.id);
                      await onRefreshPublic();
                      notify('ok', 'Company removed.');
                    }}
                    className="text-[#7A2721] self-start p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. NEWS & EVENTS */}
        {tab === 'news-events' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div className="bg-white border border-[#DFDCD3] p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#113224]">Publish News / Story</h3>
                <input placeholder="Title" value={newNews.title} onChange={(e) => setNewNews({ ...newNews, title: e.target.value })} className={inputClass} />
                <div className="grid grid-cols-2 gap-3">
                  <select value={newNews.kind} onChange={(e) => setNewNews({ ...newNews, kind: e.target.value as NewsRecord['kind'] })} className={inputClass}>
                    <option value="Announcement">Announcement</option>
                    <option value="News">News</option>
                    <option value="Sustainability">Sustainability</option>
                    <option value="Story">Story</option>
                  </select>
                  <input placeholder="Date Label" value={newNews.dateLabel} onChange={(e) => setNewNews({ ...newNews, dateLabel: e.target.value })} className={inputClass} />
                </div>
                <textarea placeholder="Summary" rows={2} value={newNews.summary} onChange={(e) => setNewNews({ ...newNews, summary: e.target.value })} className={inputClass} />
                <button
                  type="button"
                  onClick={async () => {
                    if (!newNews.title || !newNews.summary) return;
                    await saveNewsItem({ id: '', imageUrl: '', ...newNews }, true);
                    setNewNews({ title: '', kind: 'Announcement', summary: '', body: '', dateLabel: '', published: true });
                    await loadAdminData();
                    await onRefreshPublic();
                    notify('ok', 'News item published.');
                  }}
                  className="px-5 py-2 text-xs font-semibold bg-[#113224] text-white cursor-pointer"
                >
                  Publish Item
                </button>
              </div>
              <div className="space-y-3">
                {newsList.map((n) => (
                  <div key={n.id} className="bg-white border border-[#DFDCD3] p-4 flex justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#8C7030]">{n.kind} · {n.published ? 'Published' : 'Draft'}</p>
                      <p className="text-sm font-bold text-[#113224]">{n.title}</p>
                    </div>
                    <button type="button" onClick={async () => { await deleteNewsItem(n.id); await loadAdminData(); await onRefreshPublic(); }} className="text-[#7A2721]">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="bg-white border border-[#DFDCD3] p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#113224]">Add Business Forum Event</h3>
                <input placeholder="Event Title" value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} className={inputClass} />
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="Date / Schedule" value={newEvent.dateLabel} onChange={(e) => setNewEvent({ ...newEvent, dateLabel: e.target.value })} className={inputClass} />
                  <select value={newEvent.eventStatus} onChange={(e) => setNewEvent({ ...newEvent, eventStatus: e.target.value as EventRecord['eventStatus'] })} className={inputClass}>
                    <option value="Planned">Planned</option>
                    <option value="Registration Open">Registration Open</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <textarea placeholder="Description" rows={2} value={newEvent.description} onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })} className={inputClass} />
                <button
                  type="button"
                  onClick={async () => {
                    if (!newEvent.title) return;
                    await saveEventItem({ id: '', ...newEvent }, true);
                    setNewEvent({ title: '', dateLabel: '', location: 'Solar Bhavan, V.H. Road, Palakkad', description: '', eventStatus: 'Planned', published: true });
                    await loadAdminData();
                    await onRefreshPublic();
                    notify('ok', 'Event added.');
                  }}
                  className="px-5 py-2 text-xs font-semibold bg-[#113224] text-white cursor-pointer"
                >
                  Save Event
                </button>
              </div>
              <div className="space-y-3">
                {eventsList.map((ev) => (
                  <div key={ev.id} className="bg-white border border-[#DFDCD3] p-4 flex justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#8C7030]">{ev.eventStatus}</p>
                      <p className="text-sm font-bold text-[#113224]">{ev.title}</p>
                    </div>
                    <button type="button" onClick={async () => { await deleteEventItem(ev.id); await loadAdminData(); await onRefreshPublic(); }} className="text-[#7A2721]">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="bg-[#F2F0EA] border border-[#DFDCD3] p-5 space-y-2">
                <h4 className="text-xs font-semibold text-[#113224]">Event Registrations ({eventRegs.length})</h4>
                {eventRegs.length === 0 ? (
                  <p className="text-xs text-[#5C635F]">No registrations recorded yet.</p>
                ) : (
                  eventRegs.map((r) => (
                    <div key={r.id} className="text-xs bg-white p-2.5 border border-[#DFDCD3]">
                      <strong>{r.name}</strong> ({r.phone}) — {r.eventTitle}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* 6. MEDIA */}
        {tab === 'media' && (
          <div className="space-y-6">
            <div className="bg-white border border-[#DFDCD3] p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#113224]">Add Property Media Asset</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input placeholder="Title" value={newMedia.title} onChange={(e) => setNewMedia({ ...newMedia, title: e.target.value })} className={inputClass} />
                <select value={newMedia.category} onChange={(e) => setNewMedia({ ...newMedia, category: e.target.value as GalleryCategory })} className={inputClass}>
                  {GALLERY_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={newMedia.mediaType} onChange={(e) => setNewMedia({ ...newMedia, mediaType: e.target.value as MediaRecord['mediaType'] })} className={inputClass}>
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                  <option value="panorama">360° Panorama</option>
                </select>
                <input placeholder="Asset URL (https://... or /assets/...)" value={newMedia.url} onChange={(e) => setNewMedia({ ...newMedia, url: e.target.value })} className={`${inputClass} md:col-span-2`} />
                <input placeholder="Caption" value={newMedia.caption} onChange={(e) => setNewMedia({ ...newMedia, caption: e.target.value })} className={inputClass} />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newMedia.title || !newMedia.url) return;
                  await saveMediaItem({ id: '', ...newMedia, order: media.length + 1 });
                  setNewMedia({ title: '', category: 'Building Exterior', mediaType: 'image', url: '', caption: '', authentic: true });
                  await onRefreshPublic();
                  notify('ok', 'Media item added to gallery.');
                }}
                className="px-5 py-2 text-xs font-semibold bg-[#113224] text-white cursor-pointer"
              >
                Add Media
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {media.map((m) => (
                <div key={m.id} className="bg-white border border-[#DFDCD3] p-4 flex justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#8C7030]">{m.category}</p>
                    <p className="text-sm font-bold text-[#113224]">{m.title}</p>
                  </div>
                  <button type="button" onClick={async () => { await deleteMediaItem(m.id); await onRefreshPublic(); }} className="text-[#7A2721]">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. TRANSPARENCY */}
        {tab === 'transparency' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div className="bg-white border border-[#DFDCD3] p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#113224]">Add Controlled Investor Document</h3>
                <input placeholder="Document Title" value={newDoc.title} onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })} className={inputClass} />
                <div className="grid grid-cols-2 gap-3">
                  <select value={newDoc.category} onChange={(e) => setNewDoc({ ...newDoc, category: e.target.value as DocCategory })} className={inputClass}>
                    {DOC_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select value={newDoc.accessLevel} onChange={(e) => setNewDoc({ ...newDoc, accessLevel: e.target.value as 'authorized' | 'admin' })} className={inputClass}>
                    <option value="authorized">Authorized Investors</option>
                    <option value="admin">Admin Only</option>
                  </select>
                </div>
                <input placeholder="Secure Document URL" value={newDoc.documentUrl} onChange={(e) => setNewDoc({ ...newDoc, documentUrl: e.target.value })} className={inputClass} />
                <textarea placeholder="Summary" rows={2} value={newDoc.summary} onChange={(e) => setNewDoc({ ...newDoc, summary: e.target.value })} className={inputClass} />
                <button
                  type="button"
                  onClick={async () => {
                    if (!newDoc.title) return;
                    await saveInvestorDoc({ id: '', ...newDoc });
                    setNewDoc({ title: '', category: 'Property Documentation', summary: '', documentUrl: '', verified: true, accessLevel: 'authorized' });
                    await loadAdminData();
                    notify('ok', 'Investor document registered.');
                  }}
                  className="px-5 py-2 text-xs font-semibold bg-[#113224] text-white cursor-pointer"
                >
                  Save Document
                </button>
              </div>
              <div className="space-y-3">
                {docsList.map((d) => (
                  <div key={d.id} className="bg-white border border-[#DFDCD3] p-4 flex justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#8C7030]">{d.category} · {d.accessLevel}</p>
                      <p className="text-sm font-bold text-[#113224]">{d.title}</p>
                    </div>
                    <button type="button" onClick={async () => { await deleteInvestorDoc(d.id); await loadAdminData(); }} className="text-[#7A2721]">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="bg-white border border-[#DFDCD3] p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#113224]">Authorize Investor Email</h3>
                <input type="email" placeholder="Investor Google Email" value={newInvestor.email} onChange={(e) => setNewInvestor({ ...newInvestor, email: e.target.value })} className={inputClass} />
                <input placeholder="Investor Name" value={newInvestor.name} onChange={(e) => setNewInvestor({ ...newInvestor, name: e.target.value })} className={inputClass} />
                <input placeholder="Organization" value={newInvestor.organization} onChange={(e) => setNewInvestor({ ...newInvestor, organization: e.target.value })} className={inputClass} />
                <button
                  type="button"
                  onClick={async () => {
                    if (!newInvestor.email.includes('@')) return;
                    await saveAuthorizedInvestor({ id: newInvestor.email.toLowerCase(), ...newInvestor, active: true });
                    setNewInvestor({ email: '', name: '', organization: '' });
                    await loadAdminData();
                    notify('ok', 'Investor access granted.');
                  }}
                  className="px-5 py-2 text-xs font-semibold bg-[#113224] text-white cursor-pointer"
                >
                  Grant Access
                </button>
              </div>
              <div className="space-y-3">
                {invAllowlist.map((inv) => (
                  <div key={inv.id} className="bg-white border border-[#DFDCD3] p-4 flex justify-between gap-3">
                    <div>
                      <p className="text-sm font-mono font-semibold text-[#113224]">{inv.email}</p>
                      <p className="text-xs text-[#5C635F]">{inv.name} {inv.organization ? `· ${inv.organization}` : ''}</p>
                    </div>
                    <button type="button" onClick={async () => { await deleteAuthorizedInvestor(inv.id); await loadAdminData(); }} className="text-[#7A2721]">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
