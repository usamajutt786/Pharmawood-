import React, { useState } from 'react';
import { FileSpreadsheet, Download, Printer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { downloadCsv } from '../utils/exportCsv';

const REPORT_TYPES = [
  'Pharmacy Discovery Report',
  'Contact Verification Report',
  'Country Coverage Report',
  'Lead Qualification Report',
  'Campaign Performance Report',
  'Email Deliverability Report',
  'Registration Conversion Report',
  'Onboarding Progress Report',
  'Compliance Audit Report',
  'Monthly Executive Summary',
];

export const ReportsCenter: React.FC = () => {
  const {
    pharmacies,
    countries,
    campaigns,
    registrations,
    onboardingCases,
    auditLogs,
    discoveryJobs,
    deliverability,
    addToast,
  } = useApp();

  const [reportType, setReportType] = useState(REPORT_TYPES[4]);
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [dateRange, setDateRange] = useState('Last 30 Days');

  const getReportData = () => {
    switch (reportType) {
      case 'Pharmacy Discovery Report':
        return {
          headers: ['Job ID', 'Country', 'Region', 'Source', 'Discovered', 'Duplicates', 'Verified', 'Status'],
          rows: discoveryJobs
            .filter((j) => countryFilter === 'ALL' || j.countryCode === countryFilter)
            .map((j) => [j.id, j.country, j.region, j.source, j.recordsDiscovered, j.duplicatesRemoved, j.verifiedContacts, j.status]),
        };
      case 'Country Coverage Report':
        return {
          headers: ['Code', 'Country', 'Priority', 'Est. Market', 'Discovered', 'Verified', 'Eligible', 'Registered', 'Policy'],
          rows: countries
            .filter((c) => countryFilter === 'ALL' || c.code === countryFilter)
            .map((c) => [c.code, c.name, c.priority, c.estimatedTotalPharmacies, c.discovered, c.verified, c.eligible, c.registered, c.policyStatus]),
        };
      case 'Registration Conversion Report':
        return {
          headers: ['Reg ID', 'Pharmacy', 'Country', 'Campaign', 'Date', 'Progress %', 'Status'],
          rows: registrations
            .filter((r) => countryFilter === 'ALL' || r.countryCode === countryFilter)
            .map((r) => [r.id, r.pharmacyName, r.country, r.campaignName, r.registrationDate, r.progress, r.status]),
        };
      case 'Onboarding Progress Report':
        return {
          headers: ['Case ID', 'Pharmacy', 'Country', 'Owner', 'Started', 'Completed Steps', 'Status'],
          rows: onboardingCases
            .filter((o) => countryFilter === 'ALL' || o.countryCode === countryFilter)
            .map((o) => [o.id, o.pharmacyName, o.country, o.assignedOwner, o.startedDate, `${o.steps.filter((s) => s.completed).length}/10`, o.status]),
        };
      case 'Compliance Audit Report':
        return {
          headers: ['Log ID', 'Timestamp', 'Actor', 'Action', 'Entity', 'Previous', 'Updated', 'Result'],
          rows: auditLogs.slice(0, 25).map((a) => [a.id, a.timestamp, a.actor, a.action, a.entity, a.previousStatus, a.updatedStatus, a.result]),
        };
      case 'Email Deliverability Report':
        return {
          headers: ['Check', 'Status', 'Detail', 'Last Checked'],
          rows: deliverability.checks.map((c) => [c.name, c.status, c.detail, c.lastChecked]),
        };
      case 'Contact Verification Report':
      case 'Lead Qualification Report':
        return {
          headers: ['ID', 'Pharmacy', 'Country', 'City', 'Verification', 'Lead Score', 'Classification', 'Eligibility'],
          rows: pharmacies
            .filter((p) => countryFilter === 'ALL' || p.countryCode === countryFilter)
            .slice(0, 40)
            .map((p) => [p.id, p.name, p.country, p.city, p.verificationStatus, p.leadScore, p.leadClassification, p.outreachEligibility]),
        };
      default:
        return {
          headers: ['Campaign ID', 'Campaign Name', 'Country', 'Status', 'Eligible', 'Sent', 'Positive Replies', 'Registered'],
          rows: campaigns
            .filter((c) => countryFilter === 'ALL' || c.targetCountryCode === countryFilter)
            .map((c) => [c.id, c.name, c.targetCountry, c.status, c.eligibleCount, c.sentCount, c.positiveReplyCount, c.registeredCount]),
        };
    }
  };

  const { headers, rows } = getReportData();

  const handleDownloadCsv = () => {
    const slug = reportType.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    downloadCsv(`pharmawood-${slug}.csv`, headers, rows);
    addToast('Report Exported', `Downloaded ${reportType} (${rows.length} rows).`, 'success');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print">
        <div>
          <p className="text-xs font-medium text-[#647B80]">Live CSV Downloads &amp; Printable Executive Reports</p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Reports &amp; Export Center
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DEE7E4] bg-white hover:bg-[#EDF3F1] text-xs font-semibold text-[#243A40]"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-semibold"
          >
            <Download className="w-3.5 h-3.5 text-[#CBAA60]" />
            <span>Download CSV</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Report Selector */}
        <div className="xl:col-span-4 bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-4 no-print h-fit">
          <div>
            <label className="block text-xs font-semibold text-[#243A40] mb-2">Select Report Type</label>
            <div className="space-y-1">
              {REPORT_TYPES.map((rt) => (
                <button
                  key={rt}
                  type="button"
                  onClick={() => setReportType(rt)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2 ${
                    reportType === rt ? 'bg-[#2C5058] text-white' : 'hover:bg-[#EDF3F1] text-[#243A40]'
                  }`}
                >
                  <FileSpreadsheet className={`w-3.5 h-3.5 shrink-0 ${reportType === rt ? 'text-[#CBAA60]' : 'text-[#647B80]'}`} />
                  <span className="truncate">{rt}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#DEE7E4] space-y-3 text-xs">
            <div>
              <label className="block font-medium mb-1">Country Scope</label>
              <select value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white">
                <option value="ALL">All EU Member States</option>
                {countries.slice(0, 10).map((c) => (
                  <option key={c.code} value={c.code}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Reporting Window</label>
              <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
                <option>Q4 2026</option>
                <option>Year to Date</option>
              </select>
            </div>
          </div>
        </div>

        {/* Printable Report Preview */}
        <div className="xl:col-span-8 bg-white border border-[#DEE7E4] rounded-xl p-6 space-y-4">
          <div className="flex items-start justify-between border-b border-[#DEE7E4] pb-4">
            <div>
              <div className="text-xs font-medium text-[#647B80]">
                Pharmawood GmbH · {dateRange} · Demonstration Report
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#243A40] mt-0.5">{reportType}</h2>
            </div>
            <span className="font-mono text-xs text-[#647B80]">{rows.length} rows</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                  {headers.map((h) => (
                    <th key={h} className="py-2.5 px-3 font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DEE7E4]">
                {rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-[#EDF3F1]/35">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-2 px-3 text-[#243A40] whitespace-nowrap">
                        {String(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
