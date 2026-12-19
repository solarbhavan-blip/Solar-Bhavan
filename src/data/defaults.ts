import type {
  CompanyRecord,
  DocCategory,
  EventRecord,
  FloorRecord,
  GalleryCategory,
  MediaRecord,
  NewsRecord,
  SiteSettings,
} from '../types';

export const AUTHENTIC_BUILDING_IMAGE =
  '/assets/aistudio/Solar_Bhavan___Our_Flagship_Headquarters_India_s_First_Solar-Powered_Elevated_Building_Our_Own_Headquarters._Our_Commitment_to_Solar_Energy_14053a8f.png';

export const AUTHENTIC_AD_IMAGE =
  '/assets/aistudio/SPACE_FOR_RENT_SOLAR_BHAVAN_PALAKAKD_copy_a009bc79.jpg';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Building Exterior',
  'Architectural Elevation',
  'Commercial Interiors',
  'Individual Floors',
  'Staircases and Lift',
  'Surrounding Location',
  'Solar Infrastructure',
  'Aerial Photography',
];

export const DOC_CATEGORIES: DocCategory[] = [
  'Ownership Information',
  'Property Documentation',
  'Building Plans',
  'Applicable Approvals',
  'Relevant Licences',
  'Financial Information',
  'Investment Structure',
  'Technical Documentation',
];

export const LEAD_STATUSES = [
  'New',
  'Contacted',
  'Follow-up Required',
  'Qualified',
  'Negotiation',
  'Converted',
  'Closed',
] as const;

export const AVAILABILITY_STATUSES = [
  'Available',
  'Partially Available',
  'Reserved',
  'Occupied',
  'Enquire for Details',
] as const;

export const COMMERCIAL_BUSINESS_CATEGORIES = [
  'Medical Practice',
  'Clinic',
  'Hospital / Healthcare Office',
  'Bank',
  'Insurance Company',
  'Finance Company',
  'IT Company',
  'Startup',
  'Corporate Office',
  'Consultancy',
  'Electrical Showroom',
  'Fitness Showroom',
  'Training Institute',
  'College / Educational Institution',
  'Professional Services',
  'Other',
];

export const STARTUP_CATEGORIES = [
  'Healthcare',
  'Technology',
  'Education',
  'Finance',
  'Retail',
  'Professional Services',
  'Corporate Office',
  'Other',
];

export const DEFAULT_SETTINGS: SiteSettings = {
  propertyName: 'Solar Bhavan',
  tagline: 'Powering Businesses. Elevating Sustainability.',
  address: 'Solar Bhavan, V.H. Road, Palakkad, Kerala – 678001, India',
  phonePrimary: '9288221100',
  phoneSecondary: '8330083334',
  whatsappNumber: '9288221100',
  whatsappConfirmed: false,
  contactEmail: '',
  websiteUrl: 'https://www.solarbhavan.com/',
  mapsUrl: 'https://maps.app.goo.gl/aN8mbcJxXmrw9eFk8',
  substantiatedSuperlative: false,
  totalAreaApprox: '20,000 sq. ft.',
  floorAreaApprox: '5,000 sq. ft. per floor',
  floorsCount: 4,
  staircasesCount: 2,
  liftsCount: 1,
  parkStatusNote:
    'Government land situated in front of and below the building is proposed for development into a children’s park, subject to confirmation of current municipal project status.',
  investorValuation: '',
  investorRequirement: '',
  investorOwnershipInfo: '',
  investorRentalIncome: '',
  investorOperatingExpenses: '',
  investorOccupancy: '',
  investorMaintenanceCosts: '',
  investorProjectedPerformance: '',
  investorPackUrl: '',
  solarCapacityKw: '',
  solarDailyGeneration: '',
  solarMonthlyGeneration: '',
  solarConsumption: '',
  solarSavings: '',
  solarEnvironmentalImpact: '',
};

export const DEFAULT_FLOORS: FloorRecord[] = [
  {
    id: 'ground-floor',
    order: 0,
    name: 'Ground Floor',
    shortLabel: 'Ground',
    totalFloorArea: 'Approx. 5,000 sq. ft. (building description)',
    advertisedArea: 'Approx. 2,500–3,000 sq. ft.',
    availableArea: 'To be confirmed upon enquiry',
    occupiedArea: 'Accommodates active commercial presence',
    availabilityStatus: 'Enquire for Details',
    suitableCategories:
      'Showrooms (Electrical, Fitness), Bank Branches, Clinics, Finance Companies, Customer-Facing Retail',
    description:
      'Street-level commercial frontage on V.H. Road offering direct pedestrian and vehicular accessibility, integrated beneath the elevated solar facade.',
    floorPlanUrl: '',
    photoUrl: AUTHENTIC_BUILDING_IMAGE,
    rentalRateNote: 'Available on enquiry',
  },
  {
    id: 'first-floor',
    order: 1,
    name: 'First Floor',
    shortLabel: 'Floor 01',
    totalFloorArea: 'Approx. 5,000 sq. ft. (building description)',
    advertisedArea: 'Approx. 3,000–3,500 sq. ft.',
    availableArea: 'To be confirmed upon enquiry',
    occupiedArea: 'To be confirmed',
    availabilityStatus: 'Enquire for Details',
    suitableCategories:
      'Medical Practices, Clinics, Banks, Insurance Companies, Corporate Offices, Consultancies, Showrooms',
    description:
      'Prominent glass-fronted commercial plate accessible via two staircases and one lift, suited for visibility-driven offices, clinics, and institutional operations.',
    floorPlanUrl: '',
    photoUrl: AUTHENTIC_BUILDING_IMAGE,
    rentalRateNote: 'Available on enquiry',
  },
  {
    id: 'second-floor',
    order: 2,
    name: 'Second Floor',
    shortLabel: 'Floor 02',
    totalFloorArea: 'Approx. 5,000 sq. ft. (building description)',
    advertisedArea: 'Approx. 3,000–3,500 sq. ft.',
    availableArea: 'To be confirmed upon enquiry',
    occupiedArea: 'To be confirmed',
    availabilityStatus: 'Enquire for Details',
    suitableCategories:
      'IT Companies, Startups, Corporate Offices, Training Institutes, Colleges, Consultancies, Professional Services',
    description:
      'Elevated commercial level with broad glass daylighting and quieter interior zoning suitable for technology teams, training centres, and corporate headquarters.',
    floorPlanUrl: '',
    photoUrl: AUTHENTIC_AD_IMAGE,
    rentalRateNote: 'Available on enquiry',
  },
  {
    id: 'third-floor',
    order: 3,
    name: 'Third Floor',
    shortLabel: 'Floor 03',
    totalFloorArea: 'Approx. 5,000 sq. ft. (building description)',
    advertisedArea: 'Details to be confirmed',
    availableArea: 'To be confirmed',
    occupiedArea: 'To be confirmed',
    availabilityStatus: 'Enquire for Details',
    suitableCategories:
      'Corporate Offices, Training Institutes, Educational Offices, Studios, Administrative Hubs (subject to confirmation)',
    description:
      'Uppermost floor beneath the rooftop architectural screen and solar facade parapet. Specific floor measurements and availability are updated following verification.',
    floorPlanUrl: '',
    photoUrl: '',
    rentalRateNote: 'Available on enquiry',
  },
];

export const DEFAULT_COMPANIES: CompanyRecord[] = [
  {
    id: 'tekbery-enterprises',
    name: 'Tekbery Enterprises',
    category: 'Solar Energy & Technology Distribution',
    description:
      'Operating from V.H. Road, Palakkad, Tekbery Enterprises provides solar energy products, inverters, storage batteries, lighting systems, and allied electrical and hardware solutions.',
    activities:
      'Solar PV panels, solar and hybrid inverters, energy storage batteries, solar lighting and water pumping systems, and electrical hardware distribution.',
    websiteUrl: 'https://tekbery.com/',
    logoUrl: '',
    photoUrl: '',
    floorLocation: 'Resident Enterprise · V.H. Road, Palakkad',
    verified: true,
    order: 1,
  },
  {
    id: 'rensol-enterprises',
    name: 'Rensol Enterprises',
    category: 'Solar EPC & Renewable Energy Solutions',
    description:
      'Headquartered in Palakkad, Kerala, Rensol Enterprises delivers turnkey solar Engineering, Procurement, and Construction (EPC) services for residential, commercial, and industrial properties.',
    activities:
      'Turnkey rooftop solar EPC, engineering design and shadow analysis, authorized Kirloskar Solar partner network, KSEB net-metering coordination, and regulatory compliance.',
    websiteUrl: 'https://rensol.in/',
    logoUrl: '',
    photoUrl: '',
    floorLocation: 'Resident Enterprise · V.H. Road, Palakkad',
    verified: true,
    order: 2,
  },
  {
    id: 'rensol-global-innovations',
    name: 'Rensol Global Innovations Private Limited',
    category: 'Renewable Innovation & Corporate Entity',
    description:
      'Registered corporate enterprise operating in Palakkad in the renewable energy and innovation domain. Additional verified corporate profile details can be updated by the administrator.',
    activities:
      'Corporate entity aligned with renewable energy innovation and business operations at Solar Bhavan, Palakkad.',
    websiteUrl: 'https://rensol.in/',
    logoUrl: '',
    photoUrl: '',
    floorLocation: 'Resident Enterprise · V.H. Road, Palakkad',
    verified: true,
    order: 3,
  },
];

export const DEFAULT_MEDIA: MediaRecord[] = [
  {
    id: 'exterior-primary',
    title: 'Solar Bhavan — Primary Architectural Elevation',
    category: 'Building Exterior',
    mediaType: 'image',
    url: AUTHENTIC_BUILDING_IMAGE,
    caption:
      'Authentic architectural reference showing Solar Bhavan’s four-floor elevated commercial design, integrated blue solar-panel facade, glazing, and V.H. Road frontage.',
    authentic: true,
    order: 1,
  },
  {
    id: 'elevation-solar-facade',
    title: 'Blue Solar-Panel Facade & Signage Detail',
    category: 'Solar Infrastructure',
    mediaType: 'image',
    url: AUTHENTIC_BUILDING_IMAGE,
    caption:
      'Architectural elevation highlighting the vertical solar-panel cladding across the building facade and rooftop architectural screen.',
    authentic: true,
    order: 2,
  },
  {
    id: 'leasing-reference-ad',
    title: 'Commercial Office Space Advertisement Reference',
    category: 'Individual Floors',
    mediaType: 'image',
    url: AUTHENTIC_AD_IMAGE,
    caption:
      'Official promotional leasing reference indicating advertised commercial areas: Ground Floor (2,500–3,000 sq. ft.), First Floor (3,000–3,500 sq. ft.), and Second Floor (3,000–3,500 sq. ft.).',
    authentic: true,
    order: 3,
  },
];

export const DEFAULT_NEWS: NewsRecord[] = [
  {
    id: 'digital-platform-launch',
    title: 'Solar Bhavan Digital Platform Opens for Commercial & Investor Enquiries',
    kind: 'Announcement',
    summary:
      'Prospective tenants, entrepreneurs, investors, and institutional partners can now explore floor details, location connectivity, and submit enquiries directly.',
    body: 'Located on V.H. Road in Palakkad, Kerala, Solar Bhavan brings together sustainable commercial infrastructure and an active ecosystem of resident enterprises. This platform centralizes verified property information, floor area reconciliation, and direct enquiry channels.',
    dateLabel: 'Current Release',
    imageUrl: AUTHENTIC_BUILDING_IMAGE,
    published: true,
  },
];

export const DEFAULT_EVENTS: EventRecord[] = [
  {
    id: 'business-forum-inaugural',
    title: 'Solar Bhavan Business Forum — Planned Ecosystem Gathering',
    dateLabel: 'Schedule to be announced',
    location: 'Solar Bhavan, V.H. Road, Palakkad',
    description:
      'A planned networking initiative connecting entrepreneurs, resident enterprises, professionals, and prospective investors in Palakkad. Register interest to receive verified scheduling updates.',
    eventStatus: 'Planned',
    published: true,
  },
];

export const LOCATION_LANDMARKS = [
  {
    id: 'solar-bhavan',
    name: 'Solar Bhavan',
    distance: '0 m (Subject Property)',
    type: 'Commercial Landmark',
    x: 50,
    y: 52,
    note: 'V.H. Road, Palakkad, Kerala – 678001. Elevated solar-powered commercial building.',
  },
  {
    id: 'railway-station',
    name: 'Palakkad Town Railway Station',
    distance: 'Approx. 150 metres',
    type: 'Rail Transit',
    x: 24,
    y: 34,
    note: 'Direct walkable access for commuters, visiting executives, and regional business travel.',
  },
  {
    id: 'bus-stand',
    name: 'Palakkad Bus Stand',
    distance: 'Approx. 250 metres',
    type: 'Road Transit',
    x: 76,
    y: 36,
    note: 'Strong public transport connectivity linking urban Palakkad and surrounding towns.',
  },
  {
    id: 'childrens-park',
    name: 'Proposed Children’s Park',
    distance: 'Front & below building',
    type: 'Proposed Public Space',
    x: 50,
    y: 78,
    note: 'Government land proposed for development as a children’s park, subject to confirmation of current municipal project status.',
  },
  {
    id: 'victoria-college',
    name: 'Government Victoria College',
    distance: 'Nearby',
    type: 'Educational Institution',
    x: 22,
    y: 72,
    note: 'Prominent academic institution bringing steady student, faculty, and community footfall to the vicinity.',
  },
  {
    id: 'moyan-school',
    name: 'Moyan Girls’ HSS',
    distance: 'Nearby',
    type: 'Educational Institution',
    x: 78,
    y: 70,
    note: 'Established school within the immediate commercial and civic catchment area.',
  },
  {
    id: 'govt-offices',
    name: 'Government Offices',
    distance: 'Nearby',
    type: 'Civic & Administration',
    x: 50,
    y: 20,
    note: 'Proximity to administrative offices supports professional consultancies, legal/financial firms, and service providers.',
  },
];
