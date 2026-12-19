import React, { useState } from 'react';
import { CheckCircle2, Calendar, AlertCircle } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { STARTUP_CATEGORIES } from '../data/defaults';
import { registerForEvent } from '../services/db';
import type { EventRecord, FloorRecord } from '../types';

export const StartBusinessPage: React.FC<{ floors: FloorRecord[] }> = ({ floors }) => {
  const [selectedCategory, setSelectedCategory] = useState('Technology');

  const advantages = [
    'Central commercial location along V.H. Road, Palakkad.',
    'Walkable railway and bus transit accessibility for teams and clients.',
    'Elevated commercial infrastructure with lift and dual staircase access.',
    'Flexible suitability across multiple business sectors.',
    'Existing resident enterprise ecosystem in solar and technology.',
    'Opportunities for peer networking and future collaboration.',
    'Proximity to educational institutions and government offices.',
  ];

  const supportServices = [
    {
      title: 'Office Space Selection Guidance',
      status: 'Available on Enquiry',
      desc: 'Direct coordination to identify suitable floor area and configuration.',
    },
    {
      title: 'Interior Setup Coordination',
      status: 'Proposed / Forthcoming',
      desc: 'Planned referral coordination with interior contractors as initiatives formalize.',
    },
    {
      title: 'Internet & IT Infrastructure Coordination',
      status: 'Proposed / Forthcoming',
      desc: 'Planned connectivity onboarding support subject to commercial tenant needs.',
    },
    {
      title: 'Business & Local Networking',
      status: 'Proposed / Forthcoming',
      desc: 'Upcoming gatherings through the planned Solar Bhavan Business Forum.',
    },
    {
      title: 'Professional Service Connections',
      status: 'Proposed / Forthcoming',
      desc: 'Future directory connecting new ventures with legal, tax, and design partners.',
    },
    {
      title: 'Startup Showcase Events',
      status: 'Proposed / Forthcoming',
      desc: 'Planned community events to introduce emerging Palakkad ventures.',
    },
  ];

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Start Your Business
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight max-w-3xl text-white">
            Your Business. Your Vision. Our Address.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            Establish your new venture or regional branch at a recognizable, sustainable commercial
            building in Palakkad.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-[#DFDCD3]">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
            Location Advantages
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
            Built to Help New Ventures Launch Credibly
          </h2>
        </div>
        <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
          {advantages.map((adv, idx) => (
            <li key={adv} className="pb-4 border-b border-[#DFDCD3] text-sm text-[#2D3330] flex gap-3">
              <span className="font-mono text-xs font-semibold text-[#8C7030] pt-0.5">
                0{idx + 1}.
              </span>
              <span>{adv}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#F2F0EA] border-b border-[#DFDCD3]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Startup Assistance
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
              Operational &amp; Forthcoming Support Initiatives
            </h2>
            <p className="text-sm text-[#5C635F]">
              Services not yet formally operational are transparently marked as proposed or
              forthcoming initiatives.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportServices.map((svc) => (
              <div key={svc.title} className="bg-white border border-[#DFDCD3] p-6 space-y-2">
                <p className="text-xs font-medium text-[#8C7030]">{svc.status}</p>
                <h3 className="font-display text-lg font-bold text-[#113224]">{svc.title}</h3>
                <p className="text-sm text-[#4B524E] leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-10">
        <div className="space-y-4">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
            Choose Your Sector
          </p>
          <div className="flex flex-wrap gap-2.5">
            {STARTUP_CATEGORIES.map((cat) => (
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
        </div>

        <div className="bg-white border border-[#DFDCD3] p-6 md:p-10 max-w-3xl">
          <EnquiryForm
            key={selectedCategory}
            funnel="startup"
            floors={floors}
            defaultCategory={selectedCategory}
            heading="Start Your Business at Solar Bhavan"
            description={`Selected sector: ${selectedCategory}. Tell us about your business plan and space requirements.`}
          />
        </div>
      </section>
    </div>
  );
};

export const BusinessForumPage: React.FC<{ events: EventRecord[] }> = ({ events }) => {
  const [activeEvent, setActiveEvent] = useState<EventRecord | null>(null);
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const plannedInitiatives = [
    'Startup Networking Sessions',
    'Entrepreneur Meetups',
    'Investor–Entrepreneur Interactions',
    'Business Mentorship Connections',
    'Corporate Networking',
    'Startup Showcase Events',
    'Business Development Meetings',
    'Strategic Partnership Roundtables',
  ];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeEvent) return;
    setErrorMsg('');
    if (name.trim().length < 2 || phone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter your name and a valid phone number.');
      return;
    }
    setSubmitting(true);
    try {
      await registerForEvent({
        eventId: activeEvent.id,
        eventTitle: activeEvent.title,
        name: name.trim(),
        organization: org.trim(),
        phone: phone.trim(),
        email: email.trim(),
      });
      setSuccessMsg(`Registered interest for "${activeEvent.title}".`);
      setName('');
      setOrg('');
      setPhone('');
      setEmail('');
    } catch {
      setErrorMsg('Unable to register right now. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Business Incubation &amp; Startup Ecosystem
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
            Launch. Connect. Grow.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            The Solar Bhavan Business Forum is a future-facing concept envisioned to convene
            entrepreneurs, mentors, corporates, and prospective investors in Palakkad.
          </p>
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-10 border-b border-[#DFDCD3]">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
            Planned Opportunities
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
            Envisioned Forum Initiatives
          </h2>
          <p className="text-sm text-[#5C635F] leading-relaxed">
            All incubation, mentoring, funding interaction, and showcase programs listed below are
            planned initiatives rather than currently operational programs.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plannedInitiatives.map((init, i) => (
            <div key={init} className="bg-white border border-[#DFDCD3] p-5 space-y-1.5">
              <p className="text-xs font-mono text-[#8C7030]">0{i + 1} · Planned</p>
              <p className="font-display text-sm font-bold text-[#113224]">{init}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-10">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
            Events &amp; Announcements
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
            Solar Bhavan Business Forum Listings
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            {events.map((evt) => (
              <article key={evt.id} className="bg-white border border-[#DFDCD3] p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C635F]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#8C7030]">
                    <Calendar className="w-3.5 h-3.5" />
                    {evt.dateLabel || 'Schedule TBA'}
                  </span>
                  <span>{evt.eventStatus}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#113224]">{evt.title}</h3>
                <p className="text-sm text-[#4B524E] leading-relaxed">{evt.description}</p>
                <p className="text-xs text-[#5C635F]">Venue: {evt.location}</p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveEvent(evt);
                    setSuccessMsg('');
                    setErrorMsg('');
                  }}
                  className="px-5 py-2.5 text-xs font-semibold bg-[#113224] text-white hover:bg-[#184532] transition-colors cursor-pointer"
                >
                  Register Interest
                </button>
              </article>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#F2F0EA] border border-[#DFDCD3] p-6 md:p-8 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#113224]">
                {activeEvent ? 'Event Registration' : 'Select an Event to Register'}
              </h3>
              {activeEvent ? (
                <form onSubmit={handleRegister} className="space-y-4">
                  <p className="text-xs font-medium text-[#5C635F]">{activeEvent.title}</p>
                  {successMsg && (
                    <div className="flex items-start gap-2 p-3 bg-white border border-[#113224]/30 text-xs text-[#113224]">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{successMsg}</span>
                    </div>
                  )}
                  {errorMsg && (
                    <div className="flex items-start gap-2 p-3 bg-[#FDF3F2] border border-[#D9827C] text-xs text-[#7A2721]">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name *"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D0C6]"
                  />
                  <input
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder="Organization / Startup"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D0C6]"
                  />
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number *"
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#D4D0C6]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D0C6]"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 text-sm font-semibold bg-[#113224] text-white hover:bg-[#184532] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'Submitting...' : 'Confirm Registration'}
                  </button>
                </form>
              ) : (
                <p className="text-sm text-[#5C635F] leading-relaxed">
                  Click “Register Interest” on any listing to submit your contact details and
                  receive verified schedule updates.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
