import React, { useState } from 'react';
import { Camera, X } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { GALLERY_CATEGORIES } from '../data/defaults';
import type { FloorRecord, GalleryCategory, MediaRecord } from '../types';

export const GalleryPage: React.FC<{ media: MediaRecord[] }> = ({ media }) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory | 'All'>('All');
  const [lightboxItem, setLightboxItem] = useState<MediaRecord | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? media
      : media.filter((m) => m.category === selectedCategory);

  const missingCategories = GALLERY_CATEGORIES.filter(
    (cat) => !media.some((m) => m.category === cat),
  );

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Virtual Tour &amp; Property Gallery
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
            Experience Solar Bhavan.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            Featuring authentic building assets first. Additional interior photographs, floor
            walkthroughs, 360-degree views, and aerial footage can be added directly via the Admin
            Portal.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-16 space-y-10">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#113224] text-white border-[#113224]'
                : 'bg-white text-[#2D3330] border-[#D4D0C6] hover:border-[#113224]'
            }`}
          >
            All Categories
          </button>
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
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

        {/* Authentic Media Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <figure
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className="bg-white border border-[#DFDCD3] overflow-hidden cursor-pointer group"
              >
                <div className="aspect-[4/3] bg-[#F2F0EA] overflow-hidden">
                  <img
                    src={item.url}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                  />
                </div>
                <figcaption className="p-5 space-y-1.5">
                  <p className="text-xs font-medium text-[#8C7030]">
                    {item.category} · {item.authentic ? 'Authentic Asset' : item.mediaType}
                  </p>
                  <h2 className="font-display text-base font-bold text-[#113224]">{item.title}</h2>
                  {item.caption && (
                    <p className="text-xs text-[#5C635F] leading-relaxed">{item.caption}</p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-[#C9C5B9] bg-[#F2F0EA] p-12 text-center space-y-2">
            <Camera className="w-7 h-7 text-[#7A817D] mx-auto" />
            <p className="font-display text-base font-bold text-[#113224]">
              No authentic photographs uploaded for “{selectedCategory}” yet.
            </p>
            <p className="text-sm text-[#5C635F]">
              To maintain architectural accuracy, we never substitute unrelated buildings. Add
              verified photos or video links via the Admin Portal.
            </p>
          </div>
        )}

        {/* Upcoming Media Slots */}
        {selectedCategory === 'All' && missingCategories.length > 0 && (
          <div className="pt-8 border-t border-[#DFDCD3] space-y-4">
            <h2 className="font-display text-lg font-bold text-[#113224]">
              Reserved Categories Awaiting Authentic Uploads
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {missingCategories.map((cat) => (
                <div
                  key={cat}
                  className="border border-dashed border-[#C9C5B9] bg-[#F2F0EA] p-5 space-y-1"
                >
                  <p className="text-sm font-semibold text-[#2D3330]">{cat}</p>
                  <p className="text-xs text-[#6B726E]">Upload via Admin Media Manager</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-5"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="max-w-4xl w-full bg-[#091B13] border border-white/20 p-4 md:p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#D2B262]">{lightboxItem.category}</p>
                <h3 className="text-lg font-bold text-white">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close viewer"
                className="p-2 text-white hover:text-[#D2B262]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={lightboxItem.url}
              alt={lightboxItem.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[72vh] object-contain bg-black"
            />
            {lightboxItem.caption && (
              <p className="text-sm text-[#CED6D1]">{lightboxItem.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const PartnershipsPage: React.FC<{ floors: FloorRecord[] }> = ({ floors }) => {
  const tracks = [
    { title: 'Investors', desc: 'Strategic property discussions and long-term commercial infrastructure interest.' },
    { title: 'Entrepreneurs', desc: 'New venture launches seeking a credible, central Palakkad business address.' },
    { title: 'Corporate Organizations', desc: 'Regional offices, customer hubs, and district headquarters.' },
    { title: 'Educational Institutions', desc: 'Training academies, coaching centres, and administrative wings.' },
    { title: 'Healthcare Organizations', desc: 'Clinics, medical practices, diagnostic or allied offices (subject to suitability).' },
    { title: 'Strategic Business Partners', desc: 'Ecosystem collaborations, renewable-energy alignment, and community events.' },
    { title: 'Commercial Tenants', desc: 'Banks, finance firms, insurance providers, and flagship showrooms.' },
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Investment &amp; Business Partnerships
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
            Build the Future With Solar Bhavan.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            Explore collaborative opportunities tailored for investors, corporations, institutions,
            healthcare groups, and emerging entrepreneurs.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((tr, i) => (
            <div key={tr.title} className="bg-white border border-[#DFDCD3] p-6 space-y-2">
              <p className="text-xs font-mono text-[#8C7030]">0{i + 1}.</p>
              <h2 className="font-display text-lg font-bold text-[#113224]">{tr.title}</h2>
              <p className="text-sm text-[#4B524E] leading-relaxed">{tr.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#DFDCD3] p-6 md:p-10 max-w-3xl">
          <EnquiryForm
            funnel="partnership"
            floors={floors}
            heading="Propose a Partnership"
            description="Outline your organization, proposed collaboration scope, and expected requirements."
            submitLabel="Propose a Partnership"
          />
        </div>
      </section>
    </div>
  );
};
