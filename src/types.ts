export type PageRoute =
  | 'home'
  | 'about'
  | 'investment'
  | 'office-space'
  | 'start-a-business'
  | 'business-forum'
  | 'ecosystem'
  | 'location'
  | 'sustainability'
  | 'gallery'
  | 'partnerships'
  | 'transparency'
  | 'stories'
  | 'news'
  | 'contact'
  | 'admin';

export type Language = 'en' | 'ml';

export type AvailabilityStatus =
  | 'Available'
  | 'Partially Available'
  | 'Reserved'
  | 'Occupied'
  | 'Enquire for Details';

export type EnquiryFunnel = 'investor' | 'commercial' | 'startup' | 'partnership';

export type LeadStatus =
  | 'New'
  | 'Contacted'
  | 'Follow-up Required'
  | 'Qualified'
  | 'Negotiation'
  | 'Converted'
  | 'Closed';

export type GalleryCategory =
  | 'Building Exterior'
  | 'Architectural Elevation'
  | 'Commercial Interiors'
  | 'Individual Floors'
  | 'Staircases and Lift'
  | 'Surrounding Location'
  | 'Solar Infrastructure'
  | 'Aerial Photography';

export type DocCategory =
  | 'Ownership Information'
  | 'Property Documentation'
  | 'Building Plans'
  | 'Applicable Approvals'
  | 'Relevant Licences'
  | 'Financial Information'
  | 'Investment Structure'
  | 'Technical Documentation';

export interface SiteSettings {
  propertyName: string;
  tagline: string;
  address: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  whatsappConfirmed: boolean;
  contactEmail: string;
  websiteUrl: string;
  mapsUrl: string;
  substantiatedSuperlative: boolean;
  totalAreaApprox: string;
  floorAreaApprox: string;
  floorsCount: number;
  staircasesCount: number;
  liftsCount: number;
  parkStatusNote: string;
  investorValuation: string;
  investorRequirement: string;
  investorOwnershipInfo: string;
  investorRentalIncome: string;
  investorOperatingExpenses: string;
  investorOccupancy: string;
  investorMaintenanceCosts: string;
  investorProjectedPerformance: string;
  investorPackUrl: string;
  solarCapacityKw: string;
  solarDailyGeneration: string;
  solarMonthlyGeneration: string;
  solarConsumption: string;
  solarSavings: string;
  solarEnvironmentalImpact: string;
}

export interface FloorRecord {
  id: string;
  order: number;
  name: string;
  shortLabel: string;
  totalFloorArea: string;
  advertisedArea: string;
  availableArea: string;
  occupiedArea: string;
  availabilityStatus: AvailabilityStatus;
  suitableCategories: string;
  description: string;
  floorPlanUrl: string;
  photoUrl: string;
  rentalRateNote: string;
}

export interface CompanyRecord {
  id: string;
  name: string;
  category: string;
  description: string;
  activities: string;
  websiteUrl: string;
  logoUrl: string;
  photoUrl: string;
  floorLocation: string;
  verified: boolean;
  order: number;
}

export interface EnquiryRecord {
  id: string;
  funnel: EnquiryFunnel;
  name: string;
  organization: string;
  phone: string;
  email: string;
  category: string;
  preferredFloor: string;
  requiredArea: string;
  expectedDate: string;
  investmentInterest: string;
  message: string;
  status: LeadStatus;
  followUpDate: string;
  notes: string;
  contactHistory: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface NewsRecord {
  id: string;
  title: string;
  kind: 'News' | 'Announcement' | 'Story' | 'Sustainability';
  summary: string;
  body: string;
  dateLabel: string;
  imageUrl: string;
  published: boolean;
}

export interface EventRecord {
  id: string;
  title: string;
  dateLabel: string;
  location: string;
  description: string;
  eventStatus: 'Planned' | 'Registration Open' | 'Completed';
  published: boolean;
}

export interface EventRegistrationRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  name: string;
  organization: string;
  phone: string;
  email: string;
  createdAt?: unknown;
}

export interface MediaRecord {
  id: string;
  title: string;
  category: GalleryCategory;
  mediaType: 'image' | 'video' | 'panorama';
  url: string;
  caption: string;
  authentic: boolean;
  order: number;
}

export interface InvestorDocRecord {
  id: string;
  title: string;
  category: DocCategory;
  summary: string;
  documentUrl: string;
  verified: boolean;
  accessLevel: 'authorized' | 'admin';
}

export interface AuthorizedInvestorRecord {
  id: string;
  email: string;
  name: string;
  organization: string;
  active: boolean;
}
