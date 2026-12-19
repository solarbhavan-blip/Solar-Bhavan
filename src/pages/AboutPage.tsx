import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AUTHENTIC_AD_IMAGE, AUTHENTIC_BUILDING_IMAGE } from '../data/defaults';
import type { FloorRecord, PageRoute, SiteSettings } from '../types';

interface AboutPageProps {
  settings: SiteSettings;
  floors: FloorRecord[];
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ settings, floors, onNavigate }) => {
  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
              About Solar Bhavan
            </p>
            <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
              More Than a Building. A Destination for Business.
            </h1>
            <p className="text-base md:text-lg text-[#CED6D1] leading-relaxed max-w-2xl">
              Solar Bhavan is a distinctive elevated commercial building on V.H. Road, Palakkad,
              designed to align practical commercial infrastructure with visible renewable-energy
              identity and long-term business connectivity.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={AUTHENTIC_BUILDING_IMAGE}
              alt="Solar Bhavan exterior architectural elevation"
              referrerPolicy="no-referrer"
              className="w-full h-80 md:h-96 object-cover border border-white/15"
            />
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-[#DFDCD3] pb-16">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#113224]">Our Vision</h2>
            <p className="text-sm md:text-base text-[#4B524E] leading-relaxed">
              To establish Solar Bhavan as a recognized sustainable business address in Palakkad
              where established enterprises, emerging entrepreneurs, and strategic investors connect
              to build durable commercial value.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#113224]">Our Mission</h2>
            <p className="text-sm md:text-base text-[#4B524E] leading-relaxed">
              To maintain reliable, solar-integrated commercial infrastructure supported by central
              transit accessibility, transparent property documentation, and a collaborative
              business environment.
            </p>
          </div>
        </div>

        {/* Verified Building Specifications & Area Reconciliation */}
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Property Specifications
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
              Verified Structure &amp; Area Reconciliation
            </h2>
            <p className="text-sm text-[#5C635F] leading-relaxed">
              The building’s overall approximate area (~20,000 sq. ft. across 4 floors) is distinct
              from the advertised commercial office space measurements listed below.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-[#DFDCD3]">
            <div>
              <p className="text-xs text-[#5C635F]">Floors</p>
              <p className="font-mono text-xl font-semibold tabular-nums text-[#113224] mt-1">
                {settings.floorsCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5C635F]">Total Building Area</p>
              <p className="font-mono text-xl font-semibold tabular-nums text-[#113224] mt-1">
                {settings.totalAreaApprox}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5C635F]">Vertical Circulation</p>
              <p className="font-mono text-lg font-semibold tabular-nums text-[#113224] mt-1">
                {settings.staircasesCount} Staircases · {settings.liftsCount} Lift
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5C635F]">Location</p>
              <p className="text-sm font-semibold text-[#113224] mt-1">V.H. Road, Palakkad</p>
            </div>
          </div>

          <div className="overflow-x-auto border border-[#DFDCD3] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F2F0EA] border-b border-[#DFDCD3] text-xs font-semibold text-[#4B524E]">
                <tr>
                  <th className="py-3.5 px-4">Floor</th>
                  <th className="py-3.5 px-4">Overall Description</th>
                  <th className="py-3.5 px-4">Advertised Office Area</th>
                  <th className="py-3.5 px-4">Current Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE8E1] tabular-nums">
                {floors.map((floor) => (
                  <tr key={floor.id}>
                    <td className="py-4 px-4 font-semibold text-[#113224] whitespace-nowrap">
                      {floor.name}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs text-[#4B524E]">
                      {floor.totalFloorArea}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs font-medium text-[#161917]">
                      {floor.advertisedArea}
                    </td>
                    <td className="py-4 px-4 text-xs font-medium text-[#5C635F]">
                      {floor.availabilityStatus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Architectural Pillars & Leasing Ad Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-6">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
              Architectural Philosophy &amp; Development Context
            </h2>
            <p className="text-sm md:text-base text-[#4B524E] leading-relaxed">
              Designed as an elevated commercial building with blue solar-panel cladding, rooftop
              architectural screening, and expansive front glazing, Solar Bhavan gives resident
              businesses unmistakable visibility along V.H. Road.
            </p>
            <p className="text-sm text-[#5C635F] leading-relaxed">
              Historical development milestones and verified technical documentation are added to
              the Investor Trust &amp; Transparency Centre as records are supplied and approved for
              publication.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('office-space')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#113224] text-white hover:bg-[#184532] transition-colors cursor-pointer"
              >
                <span>Explore Commercial Space</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-[#113224] text-[#113224] hover:bg-[#F2F0EA] transition-colors cursor-pointer"
              >
                <span>View Property Gallery</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <figure className="border border-[#DFDCD3] bg-white p-3">
              <img
                src={AUTHENTIC_AD_IMAGE}
                alt="Solar Bhavan commercial office space promotional leasing reference"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
              <figcaption className="text-xs text-[#5C635F] mt-3 leading-relaxed">
                Official commercial leasing advertisement used as reference for advertised floor
                area bands.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
};
