import React, { useState, useMemo } from 'react';
import { Sparkles, TrendingUp } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../context/AppContext';

export const AnalyticsPage: React.FC = () => {
  const { pharmacies, campaigns, countries, inbox, kpis } = useApp();
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');

  const filteredPharmacies = useMemo(() => {
    return pharmacies.filter((p) => {
      if (countryFilter !== 'ALL' && p.countryCode !== countryFilter) return false;
      if (typeFilter !== 'ALL' && p.pharmacyType !== typeFilter) return false;
      return true;
    });
  }, [pharmacies, countryFilter, typeFilter]);

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((c) => (countryFilter === 'ALL' ? true : c.targetCountryCode === countryFilter));
  }, [campaigns, countryFilter]);

  const sent = filteredCampaigns.reduce((s, c) => s + c.sentCount, 0);
  const delivered = filteredCampaigns.reduce((s, c) => s + c.deliveredCount, 0);
  const failed = filteredCampaigns.reduce((s, c) => s + c.bouncedCount, 0);
  const responses = filteredCampaigns.reduce((s, c) => s + c.replyCount, 0);
  const positive = filteredCampaigns.reduce((s, c) => s + c.positiveReplyCount, 0);
  const qualified = filteredPharmacies.filter((p) => p.leadScore >= 75).length;
  const registered = filteredCampaigns.reduce((s, c) => s + c.registeredCount, 0);
  const verifiedPct = Math.round(
    (filteredPharmacies.filter((p) => p.verificationStatus === 'Verified').length / Math.max(1, filteredPharmacies.length)) * 100
  );

  // Simulated illustrative unit costs derived from centralized activity
  const estSpend = 1240;
  const costPerQualified = qualified > 0 ? (estSpend / qualified).toFixed(2) : '0.00';
  const costPerReg = registered > 0 ? (estSpend / registered).toFixed(2) : '0.00';

  const trendData = [
    { period: 'Week 1', sent: 12, positive: 5, registered: 2 },
    { period: 'Week 2', sent: 18, positive: 7, registered: 4 },
    { period: 'Week 3', sent: 21, positive: 10, registered: 5 },
    { period: 'Week 4', sent: Math.max(15, sent - 51), positive: Math.max(6, positive - 22), registered: Math.max(3, registered - 11) },
  ];

  const countryConv = countries.slice(0, 6).map((c) => ({
    country: c.code,
    sent: c.emailsSent,
    interested: c.interested,
    registered: c.registered,
  }));

  const responseBreakdown = [
    { name: 'Interested / Reg.', value: inbox.filter((m) => m.folder === 'Interested' || m.folder === 'Registration Requests').length, color: '#27866D' },
    { name: 'Questions / Review', value: inbox.filter((m) => m.folder === 'Questions' || m.folder === 'Requires Human Review' || m.folder === 'Follow-up Required').length, color: '#CBAA60' },
    { name: 'Not Interested', value: inbox.filter((m) => m.folder === 'Not Interested').length, color: '#647B80' },
    { name: 'Opt-out / Bounce', value: inbox.filter((m) => m.folder === 'Unsubscribe Requests' || m.folder === 'Bounced Emails').length, color: '#C85858' },
  ];

  const monthlyTargetVsActual = [
    { metric: 'Discovered', target: 200, actual: filteredPharmacies.length },
    { metric: 'Verified', target: 160, actual: filteredPharmacies.filter((p) => p.verificationStatus === 'Verified').length },
    { metric: 'Emails Sent', target: 120, actual: sent },
    { metric: 'Registered', target: 25, actual: registered },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">Synchronized Cross-Module Metrics · Demonstration Dataset</p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Campaign Analytics &amp; Insights
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
          >
            <option value="ALL">All EU Countries</option>
            {countries.slice(0, 10).map((c) => (
              <option key={c.code} value={c.code}>{c.name}</option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
          >
            <option value="ALL">All Pharmacy Types</option>
            <option value="Independent Community Pharmacy">Independent Community</option>
            <option value="Hospital-Affiliated Pharmacy">Hospital-Affiliated</option>
            <option value="Pharmacy Chain / Group">Chain / Group</option>
            <option value="Compounding Pharmacy">Compounding</option>
          </select>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Discovered', val: filteredPharmacies.length },
          { label: 'Verified %', val: `${verifiedPct}%` },
          { label: 'Emails Sent', val: sent },
          { label: 'Delivered / Failed', val: `${delivered} / ${failed}` },
          { label: 'Responses (Pos.)', val: `${responses} (${positive})` },
          { label: 'Registered', val: registered },
          { label: 'Qualified Leads', val: qualified },
          { label: 'Onboarding Done', val: kpis.onboardingCompleted },
          { label: 'Conversion Rate', val: `${sent > 0 ? ((registered / sent) * 100).toFixed(1) : '0.0'}%` },
          { label: 'Est. Cost / Qual. Lead', val: `€${costPerQualified}` },
          { label: 'Est. Cost / Reg.', val: `€${costPerReg}` },
          { label: 'Eligible Audience', val: filteredPharmacies.filter((p) => p.outreachEligibility === 'Eligible').length },
        ].map((item) => (
          <div key={item.label} className="bg-white border border-[#DEE7E4] rounded-xl p-3.5">
            <div className="text-[11px] text-[#647B80] truncate">{item.label}</div>
            <div className="font-mono text-lg font-semibold text-[#243A40] tabular-nums mt-1">{item.val}</div>
          </div>
        ))}
      </div>

      {/* AI Insights Panel */}
      <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#243A40] mb-3">
          <Sparkles className="w-4 h-4 text-[#CBAA60]" />
          <span>AI Campaign Observations</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-[#EDF3F1]/60 border border-[#DEE7E4]">
            <strong className="text-[#2C5058] block mb-1">Austrian Conversion Lead</strong>
            Austria demonstrates a {countries[0].emailsSent > 0 ? Math.round((countries[0].registered / countries[0].emailsSent) * 100) : 25}% registration conversion rate from outreach, outperforming broader EU pilots.
          </div>
          <div className="p-3 rounded-lg bg-[#EDF3F1]/60 border border-[#DEE7E4]">
            <strong className="text-[#2C5058] block mb-1">German Response Volume</strong>
            Germany (Bavaria &amp; Berlin) generates strong qualified demand with {countries[1].interested} interested pharmacy threads in AI Inbox.
          </div>
          <div className="p-3 rounded-lg bg-[#CBAA60]/12 border border-[#CBAA60]/30">
            <strong className="text-[#8C6D24] block mb-1">Compliance Gate Notice</strong>
            Italy Lombardy Pilot (CMP-005) remains held in Requires Compliance Review pending regional opt-in documentation.
          </div>
          <div className="p-3 rounded-lg bg-[#EDF3F1]/60 border border-[#DEE7E4]">
            <strong className="text-[#2C5058] block mb-1">Onboarding Follow-up</strong>
            {kpis.pendingRegistrations} pharmacies are mid-registration and eligible for automated courtesy reminder sequences.
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[#243A40] mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#2C5058]" />
            <span>Outreach &amp; Conversion Performance Over Time</span>
          </h2>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDF3F1" />
                <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#647B80' }} />
                <YAxis tick={{ fontSize: 11, fill: '#647B80' }} />
                <Tooltip />
                <Area type="monotone" dataKey="sent" stroke="#2C5058" fill="#D5E4DF" name="Emails Sent" />
                <Area type="monotone" dataKey="positive" stroke="#CBAA60" fill="#CBAA60" fillOpacity={0.2} name="Positive Replies" />
                <Area type="monotone" dataKey="registered" stroke="#27866D" fill="#27866D" fillOpacity={0.15} name="Registered" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[#243A40] mb-3">Country-Wise Conversion Comparison</h2>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={countryConv}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDF3F1" />
                <XAxis dataKey="country" tick={{ fontSize: 11, fill: '#243A40' }} />
                <YAxis tick={{ fontSize: 11, fill: '#647B80' }} />
                <Tooltip />
                <Bar dataKey="sent" fill="#466B73" name="Sent" radius={[3, 3, 0, 0]} />
                <Bar dataKey="interested" fill="#CBAA60" name="Interested" radius={[3, 3, 0, 0]} />
                <Bar dataKey="registered" fill="#27866D" name="Registered" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[#243A40] mb-3">Response Classification Breakdown</h2>
          <div className="grid grid-cols-2 items-center gap-4">
            <div className="h-[210px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={responseBreakdown} dataKey="value" nameKey="name" innerRadius={45} outerRadius={75} paddingAngle={2}>
                    {responseBreakdown.map((r) => (
                      <Cell key={r.name} fill={r.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 text-xs">
              {responseBreakdown.map((r) => (
                <div key={r.name} className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: r.color }} />
                    <span>{r.name}</span>
                  </span>
                  <span className="font-mono font-semibold tabular-nums">{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <h2 className="text-sm font-semibold text-[#243A40] mb-3">Monthly Target vs. Achieved Results</h2>
          <div className="h-[210px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTargetVsActual}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDF3F1" />
                <XAxis dataKey="metric" tick={{ fontSize: 11, fill: '#243A40' }} />
                <YAxis tick={{ fontSize: 11, fill: '#647B80' }} />
                <Tooltip />
                <Bar dataKey="target" fill="#D5E4DF" name="Monthly Target" radius={[3, 3, 0, 0]} />
                <Bar dataKey="actual" fill="#2C5058" name="Achieved (Demo)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
