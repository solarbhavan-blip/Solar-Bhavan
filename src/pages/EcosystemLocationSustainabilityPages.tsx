import React from 'react';
import { ArrowRight, ArrowUpRight, Sun, Zap } from 'lucide-react';
import { LocationMap } from '../components/LocationMap';
import { AUTHENTIC_BUILDING_IMAGE } from '../data/defaults';
import type { CompanyRecord, PageRoute, SiteSettings } from '../types';

export const EcosystemPage: React.FC<{
  companies: CompanyRecord[];
  onNavigate: (route: PageRoute) => void;
}> = ({ companies, onNavigate }) => {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Business Ecosystem
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight max-w-4xl text-white">
            An Emerging Ecosystem of Enterprises.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            Real businesses. Real presence. One landmark address in the heart of Palakkad, Kerala.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-12">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
            An Ecosystem of Innovation. A Destination for Business.
          </h2>
          <p className="text-sm md:text-base text-[#4B524E] leading-relaxed">
            Solar Bhavan brings together enterprises across different business sectors, creating an
            environment for commercial activity, collaboration, and growth. Note: Resident
            enterprises are independent business occupants and should not be confused with the
            property’s ownership or investment structure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {companies.map((company) => (
            <article
              key={company.id}
              className="bg-white border border-[#DFDCD3] p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EAE8E1]">
                  {company.logoUrl ? (
                    <img
                      src={company.logoUrl}
                      alt={`${company.name} logo`}
                      referrerPolicy="no-referrer"
                      className="h-10 w-auto object-contain"
                    />
                  ) : (
                    <span className="font-display text-sm font-extrabold tracking-[0.12em] text-[#113224] bg-[#F2F0EA] px-3 py-2">
                      {company.name
                        .split(' ')
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')}
                    </span>
                  )}
                  <span className="text-[11px] font-medium text-[#5C635F]">
                    {company.verified ? 'Verified Profile' : 'Pending Verification'}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#8C7030] mb-1">{company.category}</p>
                  <h3 className="font-display text-xl font-bold text-[#113224]">{company.name}</h3>
                  {company.floorLocation && (
                    <p className="text-xs text-[#5C635F] mt-1">{company.floorLocation}</p>
                  )}
                </div>

                <p className="text-sm text-[#4B524E] leading-relaxed">{company.description}</p>

                {company.activities && (
                  <div className="pt-2">
                    <p className="text-xs font-semibold text-[#2D3330] mb-1">Business Activities</p>
                    <p className="text-xs text-[#5C635F] leading-relaxed">{company.activities}</p>
                  </div>
                )}
              </div>

              {company.websiteUrl && (
                <a
                  href={company.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold border border-[#113224] text-[#113224] hover:bg-[#113224] hover:text-white transition-colors"
                >
                  <span>Visit Official Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </article>
          ))}
        </div>

        <div className="bg-[#113224] text-white p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-white">
              Become Part of the Solar Bhavan Business Ecosystem.
            </h2>
            <p className="text-sm text-[#CED6D1]">
              Position your enterprise alongside established solar and technology businesses on V.H.
              Road, Palakkad.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('office-space')}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#D2B262] text-[#091B13] hover:bg-[#DEC37C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore Commercial Space</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

export const LocationPage: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  const benefits = [
    {
      title: 'Transportation Connectivity',
      desc: 'Approximately 150 metres from Palakkad Town Railway Station and approximately 250 metres from Palakkad Bus Stand, simplifying daily commutes and regional visitor access.',
    },
    {
      title: 'Educational Institutions',
      desc: 'Located near Government Victoria College and Moyan Girls’ Higher Secondary School, creating consistent academic and family catchment activity.',
    },
    {
      title: 'Government & Civic Establishments',
      desc: 'Proximity to government offices supports legal, financial, consultancy, and professional service organizations.',
    },
    {
      title: 'Proposed Children’s Park',
      desc: settings.parkStatusNote,
    },
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Location Advantage
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight max-w-4xl text-white">
            At the Centre of Palakkad’s Commercial Activity.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            {settings.address}
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-12">
        <LocationMap settings={settings} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          {benefits.map((b, i) => (
            <div key={b.title} className="bg-white border border-[#DFDCD3] p-7 space-y-2.5">
              <p className="text-xs font-mono text-[#8C7030]">0{i + 1}.</p>
              <h2 className="font-display text-xl font-bold text-[#113224]">{b.title}</h2>
              <p className="text-sm text-[#4B524E] leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        <div className="border border-dashed border-[#C9C5B9] bg-[#F2F0EA] p-6 text-sm text-[#4B524E] leading-relaxed">
          <span className="font-semibold text-[#113224]">Interactive Map Integration Note:</span>{' '}
          Live embedded Google Maps tiles can be activated once a project Google Maps API key is
          configured. Until then, use the schematic connectivity diagram above or open the verified{' '}
          <a
            href={settings.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#113224] font-semibold underline underline-offset-4"
          >
            official Google Maps pin for Solar Bhavan
          </a>
          .
        </div>
      </section>
    </div>
  );
};

export const SustainabilityPage: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  const telemetryFields = [
    { label: 'Installed Solar Capacity', value: settings.solarCapacityKw, unit: 'kW' },
    { label: 'Daily Energy Generation', value: settings.solarDailyGeneration, unit: 'kWh' },
    { label: 'Monthly Energy Generation', value: settings.solarMonthlyGeneration, unit: 'kWh' },
    { label: 'Energy Consumption', value: settings.solarConsumption, unit: 'kWh' },
    { label: 'Verified Energy Savings', value: settings.solarSavings, unit: '' },
    { label: 'Environmental Impact', value: settings.solarEnvironmentalImpact, unit: '' },
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
              Sustainability &amp; Solar Innovation
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
              Powering a More Sustainable Business Future.
            </h1>
            <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
              Solar Bhavan integrates recognizable blue solar-panel cladding directly into an
              elevated commercial building — demonstrating how renewable infrastructure and urban
              business design work together.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={AUTHENTIC_BUILDING_IMAGE}
              alt="Solar Bhavan blue solar-panel facade architecture"
              referrerPolicy="no-referrer"
              className="w-full h-80 object-cover border border-white/15"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2.5 pb-6 border-b border-[#DFDCD3]">
            <Sun className="w-6 h-6 text-[#B8943F]" />
            <h2 className="font-display text-xl font-bold text-[#113224]">
              Renewable Energy Integration
            </h2>
            <p className="text-sm text-[#4B524E] leading-relaxed">
              Purpose-built commercial architecture incorporating solar-panel surfaces directly into
              the building elevation.
            </p>
          </div>
          <div className="space-y-2.5 pb-6 border-b border-[#DFDCD3]">
            <Zap className="w-6 h-6 text-[#B8943F]" />
            <h2 className="font-display text-xl font-bold text-[#113224]">
              Energy-Conscious Design
            </h2>
            <p className="text-sm text-[#4B524E] leading-relaxed">
              Generous front glazing across commercial levels supports daylighting for modern
              offices, studios, clinics, and showrooms.
            </p>
          </div>
          <div className="space-y-2.5 pb-6 border-b border-[#DFDCD3]">
            <Sun className="w-6 h-6 text-[#B8943F]" />
            <h2 className="font-display text-xl font-bold text-[#113224]">
              Transparent Reporting
            </h2>
            <p className="text-sm text-[#4B524E] leading-relaxed">
              We do not publish estimated or invented generation claims. All capacity, savings, and
              impact metrics appear only after technical verification.
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#DFDCD3] p-8 md:p-10 space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Solar Energy Dashboard
            </p>
            <h2 className="font-display text-2xl font-bold text-[#113224]">
              Verified Solar Performance Metrics
            </h2>
            <p className="text-sm text-[#5C635F]">
              Administrator-editable fields ready for publication of verified technical monitoring
              data.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {telemetryFields.map((item) => (
              <div key={item.label} className="bg-[#F2F0EA] border border-[#DFDCD3] p-5 space-y-1.5">
                <p className="text-xs font-medium text-[#5C635F]">{item.label}</p>
                <p
                  className={`text-base font-semibold tabular-nums ${
                    item.value ? 'text-[#113224] font-mono' : 'text-[#8A8F8C] italic text-sm'
                  }`}
                >
                  {item.value
                    ? `${item.value}${item.unit && !item.value.toLowerCase().includes(item.unit.toLowerCase()) ? ` ${item.unit}` : ''}`
                    : 'Pending verified technical data'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
