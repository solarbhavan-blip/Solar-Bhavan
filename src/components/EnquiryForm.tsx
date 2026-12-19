import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { COMMERCIAL_BUSINESS_CATEGORIES, STARTUP_CATEGORIES } from '../data/defaults';
import { submitEnquiry } from '../services/db';
import type { EnquiryFunnel, FloorRecord } from '../types';

interface EnquiryFormProps {
  funnel: EnquiryFunnel;
  floors?: FloorRecord[];
  defaultFloor?: string;
  defaultCategory?: string;
  heading?: string;
  description?: string;
  submitLabel?: string;
  compact?: boolean;
}

const INVESTMENT_CATEGORIES = [
  'Strategic Property Investment',
  'Commercial Real Estate Partnership',
  'Business Expansion Partnership',
  'Corporate Occupancy Partnership',
  'Institutional Partnership',
  'Joint Business Development Opportunity',
];

const PARTNERSHIP_CATEGORIES = [
  'Investors',
  'Entrepreneurs',
  'Corporate Organizations',
  'Educational Institutions',
  'Healthcare Organizations',
  'Strategic Business Partners',
  'Commercial Tenants',
];

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  funnel,
  floors = [],
  defaultFloor = '',
  defaultCategory = '',
  heading,
  description,
  submitLabel,
  compact = false,
}) => {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [preferredFloor, setPreferredFloor] = useState(defaultFloor);
  const [requiredArea, setRequiredArea] = useState('');
  const [expectedDate, setExpectedDate] = useState('');
  const [investmentInterest, setInvestmentInterest] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const categoryOptions =
    funnel === 'commercial'
      ? COMMERCIAL_BUSINESS_CATEGORIES
      : funnel === 'startup'
        ? STARTUP_CATEGORIES
        : funnel === 'investor'
          ? INVESTMENT_CATEGORIES
          : PARTNERSHIP_CATEGORIES;

  const defaultButtonText =
    funnel === 'investor'
      ? "Let's Discuss an Investment Opportunity"
      : funnel === 'commercial'
        ? 'Enquire About Office Space'
        : funnel === 'startup'
          ? 'Start Your Business at Solar Bhavan'
          : 'Submit Partnership Proposal';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (honeypot.trim().length > 0) {
      return;
    }

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please provide a valid contact phone number.');
      return;
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitEnquiry({
        funnel,
        name: cleanName,
        organization,
        phone: cleanPhone,
        email: cleanEmail,
        category,
        preferredFloor,
        requiredArea,
        expectedDate,
        investmentInterest,
        message,
      });
      setSubmittedId(id);
      setName('');
      setOrganization('');
      setPhone('');
      setEmail('');
      setRequiredArea('');
      setExpectedDate('');
      setInvestmentInterest('');
      setMessage('');
    } catch {
      setErrorMsg(
        'We could not save your enquiry right now. Please try again or call 9288221100 directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="border border-[#113224]/20 bg-[#F2F0EA] p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#113224] shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-bold text-[#113224]">Enquiry Saved Successfully</h3>
            <p className="text-sm text-[#4B524E] mt-1 leading-relaxed">
              Thank you for contacting Solar Bhavan. Your enquiry has been recorded in our system
              under reference <span className="font-mono font-medium text-[#161917]">{submittedId}</span>.
              Our team will follow up using your contact details.
            </p>
            <p className="text-xs text-[#5C635F] mt-2">
              For immediate assistance, call 9288221100 or 8330083334.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedId(null)}
          className="px-4 py-2 text-xs font-semibold border border-[#113224] text-[#113224] hover:bg-[#113224] hover:text-[#FAF9F6] transition-colors"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm bg-white border border-[#D4D0C6] text-[#161917] placeholder:text-[#8A8F8C] focus:outline-none focus:border-[#113224] focus:ring-1 focus:ring-[#113224] transition-colors';
  const labelClass = 'block text-xs font-semibold text-[#2D3330] mb-1.5';

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-4' : 'space-y-5'} noValidate>
      {(heading || description) && (
        <div className="mb-2">
          {heading && <h3 className="text-xl font-bold text-[#113224]">{heading}</h3>}
          {description && <p className="text-sm text-[#5C635F] mt-1">{description}</p>}
        </div>
      )}

      {/* Hidden spam honeypot */}
      <input
        type="text"
        name="website_check"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {errorMsg && (
        <div role="alert" className="flex items-start gap-2.5 p-3.5 bg-[#FDF3F2] border border-[#D9827C] text-sm text-[#7A2721]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-4`}>
        <div>
          <label className={labelClass}>
            {funnel === 'commercial' ? 'Contact Person Name *' : 'Full Name *'}
          </label>
          <input
            type="text"
            required
            maxLength={140}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>
            {funnel === 'startup'
              ? 'Proposed Business Name'
              : funnel === 'commercial'
                ? 'Company / Organization'
                : 'Organization'}
          </label>
          <input
            type="text"
            maxLength={160}
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder={funnel === 'startup' ? 'Venture or concept name' : 'Organization name'}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Phone Number *</label>
          <input
            type="tel"
            required
            maxLength={40}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className={`${inputClass} font-mono`}
          />
        </div>
        <div>
          <label className={labelClass}>Email Address</label>
          <input
            type="email"
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            {funnel === 'investor'
              ? 'Investment Category'
              : funnel === 'partnership'
                ? 'Partnership Category'
                : 'Business Category'}
          </label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
            <option value="">Select category</option>
            {categoryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {funnel === 'commercial' && (
          <>
            <div>
              <label className={labelClass}>Preferred Floor</label>
              <select
                value={preferredFloor}
                onChange={(e) => setPreferredFloor(e.target.value)}
                className={inputClass}
              >
                <option value="">Flexible / Any Floor</option>
                {(floors.length ? floors : []).map((f) => (
                  <option key={f.id} value={f.name}>
                    {f.name} — {f.advertisedArea}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Required Area (sq. ft.)</label>
              <input
                type="text"
                maxLength={80}
                value={requiredArea}
                onChange={(e) => setRequiredArea(e.target.value)}
                placeholder="e.g. 2,500–3,000 sq. ft."
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Expected Occupation Date</label>
              <input
                type="text"
                maxLength={60}
                value={expectedDate}
                onChange={(e) => setExpectedDate(e.target.value)}
                placeholder="e.g. Q2 2027 or Flexible"
                className={inputClass}
              />
            </div>
          </>
        )}

        {funnel === 'investor' && (
          <div>
            <label className={labelClass}>Investment Interest / Scope</label>
            <input
              type="text"
              maxLength={140}
              value={investmentInterest}
              onChange={(e) => setInvestmentInterest(e.target.value)}
              placeholder="e.g. Commercial stake, JV discussion"
              className={inputClass}
            />
          </div>
        )}

        {funnel === 'startup' && (
          <div>
            <label className={labelClass}>Estimated Space Requirement</label>
            <input
              type="text"
              maxLength={80}
              value={requiredArea}
              onChange={(e) => setRequiredArea(e.target.value)}
              placeholder="e.g. Team of 5–10 or approx. sq. ft."
              className={inputClass}
            />
          </div>
        )}
      </div>

      <div>
        <label className={labelClass}>
          {funnel === 'startup'
            ? 'Business Proposal & Requirements'
            : funnel === 'partnership'
              ? 'Proposed Collaboration & Message'
              : 'Additional Details / Message'}
        </label>
        <textarea
          rows={compact ? 3 : 4}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your objectives, timeline, or specific questions..."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-7 py-3 text-sm font-semibold bg-[#113224] text-[#FAF9F6] hover:bg-[#184532] disabled:opacity-60 transition-colors cursor-pointer"
      >
        {submitting ? 'Saving Enquiry...' : submitLabel || defaultButtonText}
      </button>
    </form>
  );
};
