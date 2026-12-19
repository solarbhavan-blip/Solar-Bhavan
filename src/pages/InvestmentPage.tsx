import React, { useMemo, useState } from 'react';
import { ArrowRight, Download, Lock, Printer } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { EnquiryForm } from '../components/EnquiryForm';
import type { FloorRecord, PageRoute, SiteSettings } from '../types';

interface InvestmentPageProps {
  settings: SiteSettings;
  floors: FloorRecord[];
  onNavigate: (route: PageRoute) => void;
}

const INVESTMENT_PROPOSITIONS = [
  'Strategic central commercial location on V.H. Road, Palakkad.',
  'Distinctive sustainable, solar-powered commercial building identity.',
  'Approximately 20,000 sq. ft. total building area across four floors.',
  'Practical commercial configuration with two staircases and one lift.',
  'Walkable connectivity to Palakkad Town Railway Station (~150 m) and Bus Stand (~250 m).',
  'Active resident business ecosystem across renewable energy and technology.',
  'Proximity to established educational institutions including Victoria College and Moyan School.',
  'Near government and civic offices supporting steady service-sector demand.',
  'Surrounding commercial activity and proposed children’s park (subject to project confirmation).',
  'Flexible scope for future corporate, institutional, and business development partnerships.',
];

const INVESTMENT_MODELS = [
  'Strategic Property Investment',
  'Commercial Real Estate Partnerships',
  'Business Expansion Partnerships',
  'Corporate Occupancy Partnerships',
  'Institutional Partnerships',
  'Joint Business Development Opportunities',
];

export const InvestmentPage: React.FC<InvestmentPageProps> = ({
  settings,
  floors,
  onNavigate,
}) => {
  const [investmentAmount, setInvestmentAmount] = useState<string>('10000000');
  const [monthlyRental, setMonthlyRental] = useState<string>('125000');
  const [annualExpenses, setAnnualExpenses] = useState<string>('120000');
  const [maintenanceCosts, setMaintenanceCosts] = useState<string>('60000');
  const [otherExpenses, setOtherExpenses] = useState<string>('20000');

  const calc = useMemo(() => {
    const inv = Math.max(0, Number(investmentAmount) || 0);
    const rent = Math.max(0, Number(monthlyRental) || 0);
    const opex = Math.max(0, Number(annualExpenses) || 0);
    const maint = Math.max(0, Number(maintenanceCosts) || 0);
    const other = Math.max(0, Number(otherExpenses) || 0);

    const annualGrossIncome = rent * 12;
    const totalAnnualCosts = opex + maint + other;
    const noi = annualGrossIncome - totalAnnualCosts;
    const annualYield = inv > 0 ? (noi / inv) * 100 : 0;
    const paybackYears = noi > 0 && inv > 0 ? inv / noi : 0;

    return {
      inv,
      annualGrossIncome,
      totalAnnualCosts,
      noi,
      annualYield,
      paybackYears,
    };
  }, [investmentAmount, monthlyRental, annualExpenses, maintenanceCosts, otherExpenses]);

  const chartData = [
    { name: 'Annual Gross', amount: calc.annualGrossIncome },
    { name: 'Annual Costs', amount: calc.totalAnnualCosts },
    { name: 'Net Operating', amount: Math.max(0, calc.noi) },
  ];

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  const investorMetrics = [
    { label: 'Property Valuation', value: settings.investorValuation },
    { label: 'Investment Requirement', value: settings.investorRequirement },
    { label: 'Ownership Information', value: settings.investorOwnershipInfo },
    { label: 'Rental Income', value: settings.investorRentalIncome },
    { label: 'Operating Expenses', value: settings.investorOperatingExpenses },
    { label: 'Occupancy', value: settings.investorOccupancy },
    { label: 'Maintenance Costs', value: settings.investorMaintenanceCosts },
    { label: 'Projected Performance', value: settings.investorProjectedPerformance },
  ];

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-[#D4D0C6] text-[#161917] focus:outline-none focus:border-[#113224]';

  return (
    <div className="bg-[#FAF9F6]">
      <section className="bg-[#091B13] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 md:py-24 space-y-6">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#D2B262]">
            Investment Opportunities
          </p>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight max-w-4xl text-white">
            Invest in the Future of Sustainable Commercial Infrastructure.
          </h1>
          <p className="text-base md:text-lg text-[#CED6D1] max-w-2xl leading-relaxed">
            Explore an opportunity to be part of a distinctive commercial property and business
            destination in Palakkad, Kerala.
          </p>
          <div className="flex flex-wrap gap-4 pt-2 no-print">
            <button
              type="button"
              onClick={() => {
                document.getElementById('investor-enquiry-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#D2B262] text-[#091B13] hover:bg-[#DEC37C] transition-colors cursor-pointer"
            >
              <span>Let’s Discuss an Investment Opportunity</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('transparency')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Investor Transparency Centre</span>
            </button>
          </div>
        </div>
      </section>

      {/* 10-Point Investment Proposition */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 border-b border-[#DFDCD3]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Why Consider Solar Bhavan
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
              Ten Core Property Fundamentals
            </h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
            {INVESTMENT_PROPOSITIONS.map((item, idx) => (
              <div key={item} className="pb-4 border-b border-[#DFDCD3] flex gap-3.5 items-start">
                <span className="font-mono text-xs font-semibold text-[#8C7030] pt-0.5 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <p className="text-sm text-[#2D3330] leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Potential Investment Models */}
      <section className="bg-[#F2F0EA] border-b border-[#DFDCD3]">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Potential Structures
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
              Exploratory Partnership &amp; Investment Models
            </h2>
            <p className="text-sm text-[#5C635F] leading-relaxed">
              The frameworks below represent potential avenues for discussion only. No specific
              investment structure is implied to be pre-approved, open, or offered publicly.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INVESTMENT_MODELS.map((model, idx) => (
              <div key={model} className="bg-white border border-[#DFDCD3] p-6 space-y-2">
                <p className="text-xs font-mono text-[#8C7030]">
                  Concept {String(idx + 1).padStart(2, '0')} · For Discussion
                </p>
                <h3 className="font-display text-lg font-bold text-[#113224]">{model}</h3>
                <p className="text-xs text-[#5C635F] leading-relaxed">
                  Subject to due diligence, verified documentation, and formal mutual agreement.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Investor Dashboard (Admin-Editable) */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 border-b border-[#DFDCD3] space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Verified Property Disclosures
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
              Investor Metrics Dashboard
            </h2>
            <p className="text-sm text-[#5C635F]">
              Fields are populated strictly with administrator-verified figures. Blank entries
              indicate information shared directly upon qualified enquiry.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border border-[#113224] text-[#113224] hover:bg-[#F2F0EA] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save Investor Pack PDF</span>
            </button>
            {settings.investorPackUrl && (
              <a
                href={settings.investorPackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#113224] text-white hover:bg-[#184532] transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Investor Pack</span>
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {investorMetrics.map((m) => (
            <div key={m.label} className="bg-white border border-[#DFDCD3] p-5 space-y-1.5">
              <p className="text-xs font-medium text-[#5C635F]">{m.label}</p>
              <p className={`text-sm font-semibold tabular-nums ${m.value ? 'text-[#113224] font-mono' : 'text-[#8A8F8C] italic'}`}>
                {m.value || 'Awaiting verified disclosure'}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Financial Estimator */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 border-b border-[#DFDCD3] space-y-8">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
            Interactive Planning Tool
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
            Illustrative Financial Calculator
          </h2>
          <p className="text-sm text-[#5C635F] leading-relaxed">
            Adjust the illustrative inputs below to model hypothetical annual gross income, net
            operating income, yield, and payback period. These are estimates only — not actual
            property financials or guaranteed returns.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white border border-[#DFDCD3] p-6 md:p-8 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#2D3330] mb-1.5">
                Hypothetical Investment Amount (INR)
              </label>
              <input
                type="number"
                min={0}
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2D3330] mb-1.5">
                Estimated Monthly Rental Income (INR)
              </label>
              <input
                type="number"
                min={0}
                value={monthlyRental}
                onChange={(e) => setMonthlyRental(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2D3330] mb-1.5">
                Annual Operating Expenses (INR)
              </label>
              <input
                type="number"
                min={0}
                value={annualExpenses}
                onChange={(e) => setAnnualExpenses(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#2D3330] mb-1.5">
                  Maintenance Costs (INR/yr)
                </label>
                <input
                  type="number"
                  min={0}
                  value={maintenanceCosts}
                  onChange={(e) => setMaintenanceCosts(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#2D3330] mb-1.5">
                  Other Expenses (INR/yr)
                </label>
                <input
                  type="number"
                  min={0}
                  value={otherExpenses}
                  onChange={(e) => setOtherExpenses(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
            <p className="text-[11px] text-[#7A817D] pt-2 leading-relaxed">
              Disclaimer: Calculations are strictly illustrative user-entered scenarios. Actual
              property revenues, taxes, vacancies, and expenses depend on verified agreements.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#0C241A] text-white p-6 md:p-8 flex flex-col justify-between gap-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="pb-4 border-b border-white/10">
                <p className="text-xs text-[#B7C4BD]">Est. Annual Gross Income</p>
                <p className="font-mono text-xl md:text-2xl font-semibold tabular-nums text-white mt-1">
                  {formatINR(calc.annualGrossIncome)}
                </p>
              </div>
              <div className="pb-4 border-b border-white/10">
                <p className="text-xs text-[#B7C4BD]">Est. Net Operating Income</p>
                <p className="font-mono text-xl md:text-2xl font-semibold tabular-nums text-[#D2B262] mt-1">
                  {formatINR(calc.noi)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#B7C4BD]">Est. Annual Yield</p>
                <p className="font-mono text-xl md:text-2xl font-semibold tabular-nums text-white mt-1">
                  {calc.annualYield.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-xs text-[#B7C4BD]">Est. Payback Period</p>
                <p className="font-mono text-xl md:text-2xl font-semibold tabular-nums text-white mt-1">
                  {calc.paybackYears > 0 ? `${calc.paybackYears.toFixed(1)} yrs` : '—'}
                </p>
              </div>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
                  <XAxis dataKey="name" tick={{ fill: '#C8CFCB', fontSize: 12 }} />
                  <YAxis
                    tick={{ fill: '#C8CFCB', fontSize: 11 }}
                    tickFormatter={(v) => `₹${Math.round(Number(v) / 100000)}L`}
                  />
                  <Tooltip
                    formatter={(value) => formatINR(Number(value))}
                    contentStyle={{
                      backgroundColor: '#091B13',
                      border: '1px solid #D2B262',
                      color: '#FAF9F6',
                    }}
                  />
                  <Bar dataKey="amount" fill="#D2B262" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Investor Enquiry Form */}
      <section id="investor-enquiry-section" className="max-w-[1360px] mx-auto px-5 md:px-10 py-20 no-print">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8C7030]">
              Investor Desk
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#113224]">
              Let’s Discuss an Investment Opportunity.
            </h2>
            <p className="text-sm text-[#4B524E] leading-relaxed">
              Submit your contact details and area of interest. Qualified investors may also be
              granted controlled access to the Investor Trust &amp; Transparency Centre.
            </p>
          </div>
          <div className="lg:col-span-7 bg-white border border-[#DFDCD3] p-6 md:p-10">
            <EnquiryForm funnel="investor" floors={floors} />
          </div>
        </div>
      </section>
    </div>
  );
};
