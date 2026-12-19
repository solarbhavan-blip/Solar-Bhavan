import React, { useState } from 'react';
import { ArrowRight, Building2, Layers } from 'lucide-react';
import type { FloorRecord } from '../types';

interface BuildingExplorerProps {
  floors: FloorRecord[];
  onEnquireFloor: (floorName: string) => void;
}

export const BuildingExplorer: React.FC<BuildingExplorerProps> = ({ floors, onEnquireFloor }) => {
  const orderedFloors = [...floors].sort((a, b) => b.order - a.order);
  const [selectedId, setSelectedId] = useState<string>(orderedFloors[orderedFloors.length - 1]?.id || floors[0]?.id || '');

  const activeFloor = floors.find((f) => f.id === selectedId) || floors[0];

  if (!activeFloor) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-[#DFDCD3] bg-white">
      {/* Interactive Architectural Elevation Selector */}
      <div className="lg:col-span-5 bg-[#0C241A] p-6 md:p-8 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#D2B262] mb-2">
            Interactive Building Elevation
          </p>
          <p className="text-sm text-[#C8CFCB] leading-relaxed mb-6">
            Select a floor level to inspect verified specifications, advertised commercial areas,
            and enquiry status.
          </p>

          {/* Stylized Architectural Elevation mirroring Solar Bhavan's real blue PV facade */}
          <div className="border border-[#2A4A3B] bg-[#091B13] p-5">
            {/* Rooftop architectural parapet */}
            <div className="h-8 bg-[#1E2623] border border-[#3B4842] mb-2 flex items-center justify-center">
              <span className="font-display text-[11px] font-bold tracking-[0.18em] text-[#EAE8E1]">
                SOLAR BHAVAN
              </span>
            </div>

            <div className="space-y-2">
              {orderedFloors.map((floor) => {
                const isSelected = floor.id === activeFloor.id;
                return (
                  <button
                    key={floor.id}
                    type="button"
                    onClick={() => setSelectedId(floor.id)}
                    className={`w-full text-left flex items-stretch border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#D2B262] bg-[#163B59] shadow-md'
                        : 'border-[#25445E] bg-[#10293D] hover:bg-[#14344E]'
                    }`}
                  >
                    {/* Left PV panel column */}
                    <div className="w-7 border-r border-white/15 bg-[#12335C] flex flex-col justify-evenly py-1">
                      <span className="block h-px bg-white/25" />
                      <span className="block h-px bg-white/25" />
                      <span className="block h-px bg-white/25" />
                    </div>

                    {/* Floor glazing plate */}
                    <div className="flex-1 px-4 py-3.5 flex items-center justify-between gap-3">
                      <div>
                        <span
                          className={`block font-display text-sm font-bold ${
                            isSelected ? 'text-white' : 'text-[#E3EBF2]'
                          }`}
                        >
                          {floor.name}
                        </span>
                        <span className="block font-mono text-[11px] tabular-nums text-[#B4C6D4] mt-0.5">
                          {floor.advertisedArea}
                        </span>
                      </div>
                      <span
                        className={`text-[11px] font-medium whitespace-nowrap ${
                          isSelected ? 'text-[#D2B262]' : 'text-[#8FA8BC]'
                        }`}
                      >
                        {isSelected ? 'Selected' : floor.availabilityStatus}
                      </span>
                    </div>

                    {/* Right PV panel column */}
                    <div className="w-7 border-l border-white/15 bg-[#12335C] flex flex-col justify-evenly py-1">
                      <span className="block h-px bg-white/25" />
                      <span className="block h-px bg-white/25" />
                      <span className="block h-px bg-white/25" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Street baseline */}
            <div className="mt-3 pt-2 border-t border-[#D2B262]/40 flex items-center justify-between text-[11px] font-mono text-[#9FB0A8]">
              <span>V.H. Road Level</span>
              <span>2 Staircases · 1 Lift</span>
            </div>
          </div>
        </div>

        <p className="text-xs text-[#9AA6A0] mt-6 leading-relaxed">
          Total building area is approximately 20,000 sq. ft. (~5,000 sq. ft. per floor). Advertised
          floor areas reflect specific commercial space offerings.
        </p>
      </div>

      {/* Selected Floor Specification Panel */}
      <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#DFDCD3]">
            <div>
              <p className="text-xs font-medium text-[#5C635F] mb-1">
                Floor 0{activeFloor.order + 1} · {activeFloor.availabilityStatus}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-[#113224]">
                {activeFloor.name}
              </h3>
            </div>
            <span className="text-xs font-mono text-[#8C7030]">
              {activeFloor.rentalRateNote || 'Rate on enquiry'}
            </span>
          </div>

          <p className="text-sm md:text-base text-[#4B524E] leading-relaxed">
            {activeFloor.description}
          </p>

          {/* Area Reconciliation Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-2">
            <div className="pb-4 border-b border-[#EAE8E1]">
              <p className="text-xs font-medium text-[#5C635F] mb-1">Advertised Commercial Area</p>
              <p className="font-mono text-sm font-semibold tabular-nums text-[#161917]">
                {activeFloor.advertisedArea || 'Details to be confirmed'}
              </p>
            </div>
            <div className="pb-4 border-b border-[#EAE8E1]">
              <p className="text-xs font-medium text-[#5C635F] mb-1">Overall Floor Description</p>
              <p className="font-mono text-sm font-semibold tabular-nums text-[#161917]">
                {activeFloor.totalFloorArea || 'Approx. 5,000 sq. ft.'}
              </p>
            </div>
            <div className="pb-4 border-b border-[#EAE8E1]">
              <p className="text-xs font-medium text-[#5C635F] mb-1">Available Space</p>
              <p className="text-sm font-medium text-[#161917]">
                {activeFloor.availableArea || 'To be confirmed upon enquiry'}
              </p>
            </div>
            <div className="pb-4 border-b border-[#EAE8E1]">
              <p className="text-xs font-medium text-[#5C635F] mb-1">Occupied Space</p>
              <p className="text-sm font-medium text-[#161917]">
                {activeFloor.occupiedArea || 'To be confirmed'}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#5C635F] mb-1.5">Suitable Business Categories</p>
            <p className="text-sm text-[#2D3330] leading-relaxed">
              {activeFloor.suitableCategories}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {activeFloor.photoUrl ? (
              <div className="overflow-hidden border border-[#DFDCD3] bg-[#F2F0EA]">
                <img
                  src={activeFloor.photoUrl}
                  alt={`Solar Bhavan ${activeFloor.name} reference`}
                  referrerPolicy="no-referrer"
                  className="w-full h-36 object-cover"
                />
              </div>
            ) : (
              <div className="border border-dashed border-[#C9C5B9] bg-[#F2F0EA] h-36 flex flex-col items-center justify-center p-4 text-center">
                <Building2 className="w-5 h-5 text-[#7A817D] mb-2" />
                <span className="text-xs font-medium text-[#5C635F]">
                  Interior Photo Slot
                </span>
                <span className="text-[11px] text-[#7A817D] mt-0.5">
                  Upload authentic photo via Admin CMS
                </span>
              </div>
            )}

            {activeFloor.floorPlanUrl ? (
              <a
                href={activeFloor.floorPlanUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#DFDCD3] bg-[#F2F0EA] h-36 flex flex-col items-center justify-center p-4 text-center hover:border-[#113224] transition-colors"
              >
                <Layers className="w-5 h-5 text-[#113224] mb-2" />
                <span className="text-xs font-semibold text-[#113224]">View Floor Plan</span>
              </a>
            ) : (
              <div className="border border-dashed border-[#C9C5B9] bg-[#F2F0EA] h-36 flex flex-col items-center justify-center p-4 text-center">
                <Layers className="w-5 h-5 text-[#7A817D] mb-2" />
                <span className="text-xs font-medium text-[#5C635F]">
                  Floor Plan Pending Upload
                </span>
                <span className="text-[11px] text-[#7A817D] mt-0.5">
                  Available on direct enquiry
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onEnquireFloor(activeFloor.name)}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#113224] text-[#FAF9F6] hover:bg-[#184532] transition-colors cursor-pointer"
          >
            <span>Enquire About {activeFloor.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
