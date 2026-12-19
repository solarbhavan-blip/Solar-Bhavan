import type { Language } from '../types';

interface Dictionary {
  [key: string]: {
    en: string;
    ml: string;
  };
}

const DICTIONARY: Dictionary = {
  navAbout: { en: 'About', ml: 'ഞങ്ങളെക്കുറിച്ച്' },
  navInvestment: { en: 'Investment', ml: 'നിക്ഷേപം' },
  navOfficeSpace: { en: 'Office Space', ml: 'ഓഫീസ് സ്ഥലം' },
  navEcosystem: { en: 'Ecosystem', ml: 'ബിസിനസ് പരിസ്ഥിതി' },
  navMore: { en: 'Explore', ml: 'കൂടുതൽ' },
  navEnquire: { en: 'Enquire Now', ml: 'അന്വേഷിക്കുക' },

  heroHeadline: {
    en: 'More Than Commercial Space. A Place Where Businesses Begin, Connect and Grow.',
    ml: 'വെറും വാണിജ്യ സ്ഥലമല്ല. ബിസിനസുകൾ ആരംഭിക്കുകയും വളരുകയും ചെയ്യുന്ന ഇടം.',
  },
  heroSubheadline: {
    en: 'Discover Solar Bhavan — a distinctive solar-powered elevated commercial building in the heart of Palakkad, Kerala.',
    ml: 'പാലക്കാടിന്റെ ഹൃദയഭാഗത്തുള്ള സോളാർ പവർഡ് എലിവേറ്റഡ് വാണിജ്യ കെട്ടിടമായ സോളാർ ഭവൻ പരിചയപ്പെടൂ.',
  },
  ctaInvest: {
    en: 'Explore Investment Opportunities',
    ml: 'നിക്ഷേപ അവസരങ്ങൾ അറിയുക',
  },
  ctaSpace: {
    en: 'Find Your Business Space',
    ml: 'നിങ്ങളുടെ ബിസിനസ് സ്ഥലം കണ്ടെത്തുക',
  },
  ctaPartner: {
    en: 'Partner With Solar Bhavan',
    ml: 'പങ്കാളിത്തം സ്ഥാപിക്കുക',
  },
  ctaStartBusiness: {
    en: 'Start Your Business',
    ml: 'ബിസിനസ് ആരംഭിക്കുക',
  },
  ctaDirections: {
    en: 'Get Directions',
    ml: 'വഴി കാണുക',
  },
  statFloors: { en: 'Floors', ml: 'നിലകൾ' },
  statTotalArea: { en: 'Approx. Total Area', ml: 'ആകെ വിസ്തീർണ്ണം (ഏകദേശം)' },
  statStaircases: { en: 'Staircases', ml: 'പടിക്കെട്ടുകൾ' },
  statLift: { en: 'Lift', ml: 'ലിഫ്റ്റ്' },
  statSolar: { en: 'Solar-Powered Infrastructure', ml: 'സോളാർ ഊർജ്ജ സംവിധാനം' },

  footerMotto: {
    en: 'Powering Businesses. Elevating Sustainability.',
    ml: 'ബിസിനസുകൾക്ക് ഊർജ്ജം. സുസ്ഥിരതയ്ക്ക് ഉയർച്ച.',
  },
  footerPath: {
    en: 'Invest. Establish. Connect. Grow.',
    ml: 'നിക്ഷേപിക്കുക. സ്ഥാപിക്കുക. ബന്ധിപ്പിക്കുക. വളരുക.',
  },
};

export function t(key: string, lang: Language): string {
  const entry = DICTIONARY[key];
  if (!entry) return key;
  return entry[lang] || entry.en;
}
