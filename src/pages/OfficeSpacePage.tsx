import React, { useState } from 'react';
import { BuildingExplorer } from '../components/BuildingExplorer';
import { EnquiryForm } from '../components/EnquiryForm';
import { AUTHENTIC_AD_IMAGE, COMMERCIAL_BUSINESS_CATEGORIES } from '../data/defaults';
import type { FloorRecord } from '../types';

interface OfficeSpacePageProps {
  floors: FloorRecord[];
  defaultFloor?: string;
}

export const OfficeSpacePage: React.FC<OfficeSpacePageProps> = ({
  floors,
  defaultFloor = '',
}) => {
  const [selectedFloor, setSelectedFloor] = useState(defaultFloor);
  const [selectedCategory, setSelectedCategory] = useState('');

  const scrollToForm = (floorName?: string) => {
    if (floorName) setSelectedFloor(floorName);
    document.getElementById('commercial-enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Commercial Office Space
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight max-w-3xl text-white">
            Your Next Business Address Starts Here.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            Explore flexible commercial floor configurations on V.H. Road, Palakkad — suited for
            healthcare practices, banks, IT teams, consultancies, training institutes, and flagship
            showrooms.
          </p>
        </div>
      </section>

      {/* Interactive Four-Floor Building Selector */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-10">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
            Floor-by-Floor Explorer
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
            Select a Floor to Review Commercial Specifications
          </h2>
          <p className="text-sm text-[#5C635F] leading-relaxed">
            Advertised commercial areas (Ground: 2,500–3,000 sq. ft.; First: 3,000–3,500 sq. ft.;
            Second: 3,000–3,500 sq. ft.; Third: details to be confirmed) are maintained separately
            from the approximate ~20,000 sq. ft. total building description.
          </p>
        </div>

        <BuildingExplorer floors={floors} onEnquireFloor={(name) => scrollToForm(name)} />
      </section>

      {/* Target Categories & Leasing Ad Reference */}
      <section className="bg-[#F2F0EA] border-y border-[#DFDCD3]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
                Suitable Business Profiles
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
                Click a Business Category to Pre-Fill Your Enquiry
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {COMMERCIAL_BUSINESS_CATEGORIES.filter((c) => c !== 'Other').map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    scrollToForm();
                  }}
                  className={`px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#113224] text-white border-[#113224]'
                      : 'bg-white text-[#2D3330] border-[#D4D0C6] hover:border-[#113224]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="bg-white border border-[#DFDCD3] p-3">
              <img
                src={AUTHENTIC_AD_IMAGE}
                alt="Solar Bhavan Office Space For Rent reference advertisement"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
              <figcaption className="text-xs text-[#5C635F] mt-3 leading-relaxed">
                Promotional office-space leasing reference for Solar Bhavan, V.H. Road, Palakkad.
                Confirm current availability directly with our leasing team.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Commercial Enquiry Form */}
      <section id="commercial-enquiry-form" className="max-w-[1360px] mx-auto px-5 md:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Commercial Leasing Desk
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
              Enquire About Office Space.
            </h2>
            <p className="text-sm text-[#4B524E] leading-relaxed">
              Share your preferred floor, approximate area requirement, and target occupation date.
              Our team will confirm current availability and schedule a site walkthrough.
            </p>
          </div>
          <div className="lg:col-span-7 bg-white border border-[#DFDCD3] p-6 md:p-10">
            <EnquiryForm
              key={`${selectedFloor}-${selectedCategory}`}
              funnel="commercial"
              floors={floors}
              defaultFloor={selectedFloor}
              defaultCategory={selectedCategory}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
