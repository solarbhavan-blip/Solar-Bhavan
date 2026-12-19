import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  DEFAULT_COMPANIES,
  DEFAULT_EVENTS,
  DEFAULT_FLOORS,
  DEFAULT_MEDIA,
  DEFAULT_NEWS,
  DEFAULT_SETTINGS,
} from '../data/defaults';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  AuthorizedInvestorRecord,
  CompanyRecord,
  EnquiryFunnel,
  EnquiryRecord,
  EventRecord,
  EventRegistrationRecord,
  FloorRecord,
  InvestorDocRecord,
  LeadStatus,
  MediaRecord,
  NewsRecord,
  SiteSettings,
} from '../types';

function clamp(val: string | undefined, max: number): string {
  return (val ?? '').trim().slice(0, max);
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}

export interface PublicSiteData {
  settings: SiteSettings;
  floors: FloorRecord[];
  companies: CompanyRecord[];
  news: NewsRecord[];
  events: EventRecord[];
  media: MediaRecord[];
}

export async function fetchPublicSiteData(): Promise<PublicSiteData> {
  const [settingsRes, floorsRes, companiesRes, newsRes, eventsRes, mediaRes] =
    await Promise.allSettled([
      getDoc(doc(db, 'settings', 'main')),
      getDocs(query(collection(db, 'floors'), orderBy('order', 'asc'), limit(10))),
      getDocs(query(collection(db, 'companies'), orderBy('order', 'asc'), limit(30))),
      getDocs(
        query(collection(db, 'news'), where('published', '==', true), limit(30)),
      ),
      getDocs(
        query(collection(db, 'events'), where('published', '==', true), limit(20)),
      ),
      getDocs(query(collection(db, 'media'), orderBy('order', 'asc'), limit(60))),
    ]);

  const settings: SiteSettings =
    settingsRes.status === 'fulfilled' && settingsRes.value.exists()
      ? { ...DEFAULT_SETTINGS, ...(settingsRes.value.data() as Partial<SiteSettings>) }
      : DEFAULT_SETTINGS;

  const floors: FloorRecord[] =
    floorsRes.status === 'fulfilled' && !floorsRes.value.empty
      ? floorsRes.value.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<FloorRecord, 'id'>) }))
      : DEFAULT_FLOORS;

  const companies: CompanyRecord[] =
    companiesRes.status === 'fulfilled' && !companiesRes.value.empty
      ? companiesRes.value.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<CompanyRecord, 'id'>),
        }))
      : DEFAULT_COMPANIES;

  const news: NewsRecord[] =
    newsRes.status === 'fulfilled' && !newsRes.value.empty
      ? newsRes.value.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<NewsRecord, 'id'>) }))
      : DEFAULT_NEWS;

  const events: EventRecord[] =
    eventsRes.status === 'fulfilled' && !eventsRes.value.empty
      ? eventsRes.value.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EventRecord, 'id'>) }))
      : DEFAULT_EVENTS;

  const media: MediaRecord[] =
    mediaRes.status === 'fulfilled' && !mediaRes.value.empty
      ? mediaRes.value.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MediaRecord, 'id'>) }))
      : DEFAULT_MEDIA;

  return { settings, floors, companies, news, events, media };
}

export async function submitEnquiry(payload: {
  funnel: EnquiryFunnel;
  name: string;
  organization?: string;
  phone: string;
  email?: string;
  category?: string;
  preferredFloor?: string;
  requiredArea?: string;
  expectedDate?: string;
  investmentInterest?: string;
  message?: string;
}): Promise<string> {
  const id = makeDocId('enq');
  const path = `enquiries/${id}`;
  try {
    await setDoc(doc(db, 'enquiries', id), {
      funnel: payload.funnel,
      name: clamp(payload.name, 140),
      organization: clamp(payload.organization, 160),
      phone: clamp(payload.phone, 40),
      email: clamp(payload.email, 160),
      category: clamp(payload.category, 120),
      preferredFloor: clamp(payload.preferredFloor, 80),
      requiredArea: clamp(payload.requiredArea, 80),
      expectedDate: clamp(payload.expectedDate, 60),
      investmentInterest: clamp(payload.investmentInterest, 140),
      message: clamp(payload.message, 2000),
      status: 'New' as LeadStatus,
      followUpDate: '',
      notes: '',
      contactHistory: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function registerForEvent(payload: {
  eventId: string;
  eventTitle: string;
  name: string;
  organization?: string;
  phone: string;
  email?: string;
}): Promise<string> {
  const id = makeDocId('reg');
  const path = `eventRegistrations/${id}`;
  try {
    await setDoc(doc(db, 'eventRegistrations', id), {
      eventId: clamp(payload.eventId, 128),
      eventTitle: clamp(payload.eventTitle, 200),
      name: clamp(payload.name, 140),
      organization: clamp(payload.organization, 160),
      phone: clamp(payload.phone, 40),
      email: clamp(payload.email, 160),
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// ---------- Admin & Transparency Operations ----------

export async function checkIsAdmin(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (!emailVerified) return false;
  if (email?.toLowerCase() === 'solarbhavan@gmail.com') return true;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function checkIsAuthorizedInvestor(
  email: string | null,
  emailVerified: boolean,
): Promise<boolean> {
  if (!email || !emailVerified) return false;
  if (email.toLowerCase() === 'solarbhavan@gmail.com') return true;
  try {
    const snap = await getDoc(doc(db, 'authorizedInvestors', email.toLowerCase()));
    return snap.exists() && snap.data()?.active === true;
  } catch {
    return false;
  }
}

export async function fetchAuthorizedInvestorDocs(isAdminUser: boolean): Promise<InvestorDocRecord[]> {
  try {
    const q = isAdminUser
      ? query(collection(db, 'investorDocs'), limit(50))
      : query(collection(db, 'investorDocs'), where('accessLevel', '==', 'authorized'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<InvestorDocRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'investorDocs');
  }
}

export async function fetchAllEnquiries(): Promise<EnquiryRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'enquiries'), limit(200)));
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<EnquiryRecord, 'id'>) }))
      .sort((a, b) => {
        const ta = (a.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
        const tb = (b.createdAt as { seconds?: number } | undefined)?.seconds ?? 0;
        return tb - ta;
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'enquiries');
  }
}

export async function updateEnquiryLead(
  enquiry: EnquiryRecord,
  updates: { status: LeadStatus; followUpDate: string; notes: string; contactHistory: string },
): Promise<void> {
  const path = `enquiries/${enquiry.id}`;
  try {
    await updateDoc(doc(db, 'enquiries', enquiry.id), {
      status: updates.status,
      followUpDate: clamp(updates.followUpDate, 40),
      notes: clamp(updates.notes, 2000),
      contactHistory: clamp(updates.contactHistory, 3000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiry(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `enquiries/${id}`);
  }
}

export async function saveSettings(settings: SiteSettings): Promise<void> {
  try {
    await setDoc(doc(db, 'settings', 'main'), {
      propertyName: clamp(settings.propertyName, 120) || 'Solar Bhavan',
      tagline: clamp(settings.tagline, 200),
      address: clamp(settings.address, 300) || DEFAULT_SETTINGS.address,
      phonePrimary: clamp(settings.phonePrimary, 30) || DEFAULT_SETTINGS.phonePrimary,
      phoneSecondary: clamp(settings.phoneSecondary, 30),
      whatsappNumber: clamp(settings.whatsappNumber, 30),
      whatsappConfirmed: Boolean(settings.whatsappConfirmed),
      contactEmail: clamp(settings.contactEmail, 160),
      websiteUrl: clamp(settings.websiteUrl, 200),
      mapsUrl: clamp(settings.mapsUrl, 300),
      substantiatedSuperlative: Boolean(settings.substantiatedSuperlative),
      totalAreaApprox: clamp(settings.totalAreaApprox, 80),
      floorAreaApprox: clamp(settings.floorAreaApprox, 80),
      floorsCount: Number(settings.floorsCount) || 4,
      staircasesCount: Number(settings.staircasesCount) || 2,
      liftsCount: Number(settings.liftsCount) || 1,
      parkStatusNote: clamp(settings.parkStatusNote, 400),
      investorValuation: clamp(settings.investorValuation, 120),
      investorRequirement: clamp(settings.investorRequirement, 120),
      investorOwnershipInfo: clamp(settings.investorOwnershipInfo, 300),
      investorRentalIncome: clamp(settings.investorRentalIncome, 120),
      investorOperatingExpenses: clamp(settings.investorOperatingExpenses, 120),
      investorOccupancy: clamp(settings.investorOccupancy, 120),
      investorMaintenanceCosts: clamp(settings.investorMaintenanceCosts, 120),
      investorProjectedPerformance: clamp(settings.investorProjectedPerformance, 300),
      investorPackUrl: clamp(settings.investorPackUrl, 500),
      solarCapacityKw: clamp(settings.solarCapacityKw, 80),
      solarDailyGeneration: clamp(settings.solarDailyGeneration, 80),
      solarMonthlyGeneration: clamp(settings.solarMonthlyGeneration, 80),
      solarConsumption: clamp(settings.solarConsumption, 80),
      solarSavings: clamp(settings.solarSavings, 80),
      solarEnvironmentalImpact: clamp(settings.solarEnvironmentalImpact, 200),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/main');
  }
}

export async function saveFloor(floor: FloorRecord): Promise<void> {
  const id = floor.id || makeDocId('floor');
  try {
    await setDoc(doc(db, 'floors', id), {
      order: Number(floor.order) || 0,
      name: clamp(floor.name, 80),
      shortLabel: clamp(floor.shortLabel, 30),
      totalFloorArea: clamp(floor.totalFloorArea, 120),
      advertisedArea: clamp(floor.advertisedArea, 120),
      availableArea: clamp(floor.availableArea, 120),
      occupiedArea: clamp(floor.occupiedArea, 120),
      availabilityStatus: floor.availabilityStatus,
      suitableCategories: clamp(floor.suitableCategories, 500),
      description: clamp(floor.description, 800),
      floorPlanUrl: clamp(floor.floorPlanUrl, 500),
      photoUrl: clamp(floor.photoUrl, 500),
      rentalRateNote: clamp(floor.rentalRateNote, 200),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `floors/${id}`);
  }
}

export async function saveCompany(company: CompanyRecord): Promise<string> {
  const id = company.id || makeDocId('company');
  try {
    await setDoc(doc(db, 'companies', id), {
      name: clamp(company.name, 140),
      category: clamp(company.category, 100),
      description: clamp(company.description, 1000),
      activities: clamp(company.activities, 600),
      websiteUrl: clamp(company.websiteUrl, 300),
      logoUrl: clamp(company.logoUrl, 500),
      photoUrl: clamp(company.photoUrl, 500),
      floorLocation: clamp(company.floorLocation, 100),
      verified: Boolean(company.verified),
      order: Number(company.order) || 1,
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `companies/${id}`);
  }
}

export async function deleteCompany(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'companies', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `companies/${id}`);
  }
}

export async function saveNewsItem(item: NewsRecord, isNew: boolean): Promise<string> {
  const id = item.id || makeDocId('news');
  try {
    if (isNew) {
      await setDoc(doc(db, 'news', id), {
        title: clamp(item.title, 200),
        kind: item.kind,
        summary: clamp(item.summary, 600),
        body: clamp(item.body, 4000),
        dateLabel: clamp(item.dateLabel, 60),
        imageUrl: clamp(item.imageUrl, 500),
        published: Boolean(item.published),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'news', id), {
        title: clamp(item.title, 200),
        kind: item.kind,
        summary: clamp(item.summary, 600),
        body: clamp(item.body, 4000),
        dateLabel: clamp(item.dateLabel, 60),
        imageUrl: clamp(item.imageUrl, 500),
        published: Boolean(item.published),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `news/${id}`);
  }
}

export async function fetchAllNewsAdmin(): Promise<NewsRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'news'), limit(60)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<NewsRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'news');
  }
}

export async function deleteNewsItem(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'news', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `news/${id}`);
  }
}

export async function saveEventItem(item: EventRecord, isNew: boolean): Promise<string> {
  const id = item.id || makeDocId('evt');
  try {
    if (isNew) {
      await setDoc(doc(db, 'events', id), {
        title: clamp(item.title, 200),
        dateLabel: clamp(item.dateLabel, 80),
        location: clamp(item.location, 160),
        description: clamp(item.description, 1200),
        eventStatus: item.eventStatus,
        published: Boolean(item.published),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'events', id), {
        title: clamp(item.title, 200),
        dateLabel: clamp(item.dateLabel, 80),
        location: clamp(item.location, 160),
        description: clamp(item.description, 1200),
        eventStatus: item.eventStatus,
        published: Boolean(item.published),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `events/${id}`);
  }
}

export async function fetchAllEventsAdmin(): Promise<EventRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'events'), limit(40)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EventRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'events');
  }
}

export async function deleteEventItem(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'events', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `events/${id}`);
  }
}

export async function fetchEventRegistrationsAdmin(): Promise<EventRegistrationRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'eventRegistrations'), limit(150)));
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<EventRegistrationRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'eventRegistrations');
  }
}

export async function saveMediaItem(item: MediaRecord): Promise<string> {
  const id = item.id || makeDocId('media');
  try {
    await setDoc(doc(db, 'media', id), {
      title: clamp(item.title, 160),
      category: item.category,
      mediaType: item.mediaType,
      url: clamp(item.url, 500),
      caption: clamp(item.caption, 400),
      authentic: Boolean(item.authentic),
      order: Number(item.order) || 1,
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `media/${id}`);
  }
}

export async function deleteMediaItem(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'media', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `media/${id}`);
  }
}

export async function saveInvestorDoc(item: InvestorDocRecord): Promise<string> {
  const id = item.id || makeDocId('doc');
  try {
    await setDoc(doc(db, 'investorDocs', id), {
      title: clamp(item.title, 200),
      category: item.category,
      summary: clamp(item.summary, 600),
      documentUrl: clamp(item.documentUrl, 500),
      verified: Boolean(item.verified),
      accessLevel: item.accessLevel,
      uploadedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `investorDocs/${id}`);
  }
}

export async function deleteInvestorDoc(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'investorDocs', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `investorDocs/${id}`);
  }
}

export async function fetchAuthorizedInvestorsAdmin(): Promise<AuthorizedInvestorRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'authorizedInvestors'), limit(100)));
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AuthorizedInvestorRecord, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'authorizedInvestors');
  }
}

export async function saveAuthorizedInvestor(item: AuthorizedInvestorRecord): Promise<void> {
  const id = item.email.trim().toLowerCase();
  try {
    await setDoc(doc(db, 'authorizedInvestors', id), {
      email: clamp(id, 160),
      name: clamp(item.name, 140),
      organization: clamp(item.organization, 160),
      active: Boolean(item.active),
      grantedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `authorizedInvestors/${id}`);
  }
}

export async function deleteAuthorizedInvestor(emailId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'authorizedInvestors', emailId.toLowerCase()));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `authorizedInvestors/${emailId}`);
  }
}

export async function seedInitialContentToFirestore(): Promise<void> {
  await saveSettings(DEFAULT_SETTINGS);
  await Promise.all([
    ...DEFAULT_FLOORS.map((f) => saveFloor(f)),
    ...DEFAULT_COMPANIES.map((c) => saveCompany(c)),
    ...DEFAULT_MEDIA.map((m) => saveMediaItem(m)),
    ...DEFAULT_NEWS.map((n) => saveNewsItem(n, true)),
    ...DEFAULT_EVENTS.map((e) => saveEventItem(e, true)),
  ]);
}
