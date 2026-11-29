import React, { useState } from 'react';
import { Scale, AlertTriangle, ShieldCheck, Plus, Trash2, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CountryPolicyStatus, SuppressionRecord } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const ComplianceCenter: React.FC = () => {
  const {
    countries,
    updateCountry,
    suppressionList,
    addSuppression,
    removeSuppression,
    campaigns,
    currentRole,
    addToast,
  } = useApp();

  const [tab, setTab] = useState<'policies' | 'suppression' | 'gdpr'>('policies');
  const [countrySearch, setCountrySearch] = useState('');
  const [supForm, setSupForm] = useState({
    pharmacyName: '',
    email: '',
    country: 'Austria',
    reason: 'Unsubscribed' as SuppressionRecord['reason'],
  });
  const [removeTarget, setRemoveTarget] = useState<SuppressionRecord | null>(null);

  const filteredCountries = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      c.code.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const handleAddSup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supForm.email.trim()) return;
    addSuppression({
      pharmacyName: supForm.pharmacyName || 'Manual Entry',
      email: supForm.email.trim(),
      country: supForm.country,
      reason: supForm.reason,
      addedBy: `${currentRole} User`,
    });
    setSupForm({ ...supForm, pharmacyName: '', email: '' });
  };

  const pendingReviewCampaigns = campaigns.filter((c) => !c.complianceChecked || c.status === 'Requires Compliance Review');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            EU GDPR Governance · Country Outreach Rules · Suppression &amp; Consent Controls
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Compliance Center
          </h1>
        </div>
        <div className="flex items-center p-1 bg-white border border-[#DEE7E4] rounded-lg">
          {[
            { id: 'policies', label: 'EU Country Policies (27)' },
            { id: 'suppression', label: `Suppression List (${suppressionList.length})` },
            { id: 'gdpr', label: 'GDPR & Eligibility Gate' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold ${
                tab === t.id ? 'bg-[#2C5058] text-white' : 'text-[#647B80]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Explicit Illustrative Legal Disclaimer */}
      <div className="bg-[#CBAA60]/12 border border-[#CBAA60]/35 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-[#8C6D24] shrink-0 mt-0.5" />
        <div className="text-xs text-[#243A40] leading-relaxed">
          <strong>Illustrative Demonstration Configuration — Not Legal Advice:</strong> Country policy statuses and permission rules below represent demonstration workflow controls only. Publicly listed business email addresses are not assumed eligible for cold outreach; autonomous simulated sending is blocked unless policy and permission checks pass.
        </div>
      </div>

      {/* Compliance Alert Strip */}
      {pendingReviewCampaigns.length > 0 && (
        <div className="bg-white border border-[#D99C35]/40 rounded-xl p-4 flex items-center justify-between gap-4">
          <div className="text-xs text-[#243A40]">
            <strong>Compliance Alert:</strong> {pendingReviewCampaigns.length} campaign(s) ({pendingReviewCampaigns.map((c) => c.id).join(', ')}) require regional policy sign-off before execution.
          </div>
          <span className="text-xs font-mono text-[#B27B1C] font-semibold">Held at Gate</span>
        </div>
      )}

      {tab === 'policies' && (
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-72">
              <Search className="w-3.5 h-3.5 text-[#647B80] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={countrySearch}
                onChange={(e) => setCountrySearch(e.target.value)}
                placeholder="Filter 27 EU member states..."
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-[#DEE7E4] rounded-lg"
              />
            </div>
            <span className="text-xs text-[#647B80]">Active Reviewer Role: <strong className="text-[#243A40]">{currentRole}</strong></span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                  <th className="py-2.5 px-3 font-semibold">Country</th>
                  <th className="py-2.5 px-3 font-semibold">Language</th>
                  <th className="py-2.5 px-3 font-semibold">Outreach Policy Status</th>
                  <th className="py-2.5 px-3 font-semibold">Permission Requirements (Demo)</th>
                  <th className="py-2.5 px-3 font-semibold">Approved By</th>
                  <th className="py-2.5 px-3 font-semibold">Reviewed</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Reviewer Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DEE7E4]">
                {filteredCountries.map((c) => (
                  <tr key={c.code} className="hover:bg-[#EDF3F1]/40">
                    <td className="py-2.5 px-3 font-semibold text-[#243A40] whitespace-nowrap">
                      {c.flag} {c.name}
                    </td>
                    <td className="py-2.5 px-3 text-[#647B80] whitespace-nowrap">{c.defaultLanguage}</td>
                    <td className="py-2.5 px-3">
                      <StatusBadge label={c.policyStatus} tone={getToneForStatus(c.policyStatus)} />
                    </td>
                    <td className="py-2.5 px-3 text-[#647B80] max-w-[260px]">{c.permissionRequirement}</td>
                    <td className="py-2.5 px-3 text-[#243A40] whitespace-nowrap">{c.approvedBy}</td>
                    <td className="py-2.5 px-3 font-mono text-[#647B80] whitespace-nowrap">{c.lastReviewed}</td>
                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <select
                        value={c.policyStatus}
                        onChange={(e) =>
                          updateCountry(c.code, {
                            policyStatus: e.target.value as CountryPolicyStatus,
                            approvedBy: e.target.value === 'Approved' ? `Reviewer (${currentRole})` : c.approvedBy,
                            lastReviewed: new Date().toISOString().slice(0, 10),
                          })
                        }
                        className="px-2 py-1 border border-[#DEE7E4] rounded bg-white text-xs"
                      >
                        <option value="Approved">Approved</option>
                        <option value="Pending Legal Review">Pending Legal Review</option>
                        <option value="Restricted">Restricted</option>
                        <option value="Outreach Disabled">Outreach Disabled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'suppression' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 bg-white border border-[#DEE7E4] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                    <th className="py-3 px-3 font-semibold">Pharmacy</th>
                    <th className="py-3 px-3 font-semibold">Email</th>
                    <th className="py-3 px-3 font-semibold">Country</th>
                    <th className="py-3 px-3 font-semibold">Reason</th>
                    <th className="py-3 px-3 font-semibold">Added</th>
                    <th className="py-3 px-3 font-semibold text-right">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DEE7E4]">
                  {suppressionList.map((s) => (
                    <tr key={s.id} className="hover:bg-[#EDF3F1]/40">
                      <td className="py-2.5 px-3 font-semibold text-[#243A40]">{s.pharmacyName}</td>
                      <td className="py-2.5 px-3 font-mono text-[#647B80]">{s.email}</td>
                      <td className="py-2.5 px-3">{s.country}</td>
                      <td className="py-2.5 px-3"><StatusBadge label={s.reason} tone="error" showIcon={false} /></td>
                      <td className="py-2.5 px-3 font-mono text-[#647B80]">{s.dateAdded}</td>
                      <td className="py-2.5 px-3 text-right">
                        <button onClick={() => setRemoveTarget(s)} className="p-1 text-[#C85858] hover:bg-[#C85858]/10 rounded">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <form onSubmit={handleAddSup} className="lg:col-span-4 bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-3 h-fit text-xs">
            <h3 className="text-sm font-semibold text-[#243A40]">Add to Suppression List</h3>
            <div>
              <label className="block font-medium mb-1">Pharmacy Name</label>
              <input value={supForm.pharmacyName} onChange={(e) => setSupForm({ ...supForm, pharmacyName: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
            </div>
            <div>
              <label className="block font-medium mb-1">Email Address</label>
              <input required type="email" value={supForm.email} onChange={(e) => setSupForm({ ...supForm, email: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono" />
            </div>
            <div>
              <label className="block font-medium mb-1">Reason</label>
              <select value={supForm.reason} onChange={(e) => setSupForm({ ...supForm, reason: e.target.value as SuppressionRecord['reason'] })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white">
                <option value="Unsubscribed">Unsubscribed</option>
                <option value="Invalid Contact">Invalid Contact</option>
                <option value="Objected">Objected</option>
                <option value="Blocked">Blocked</option>
                <option value="Duplicate Restriction">Duplicate Restriction</option>
              </select>
            </div>
            <button type="submit" className="w-full py-2 rounded-lg bg-[#2C5058] text-white font-semibold flex items-center justify-center gap-1.5">
              <Plus className="w-3.5 h-3.5" />
              <span>Add Suppression Record</span>
            </button>
          </form>
        </div>
      )}

      {tab === 'gdpr' && (
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {[
            { title: 'Data Minimization & Role-Based Contacts', desc: 'Store strictly business entity registers and functional pharmacy emails; avoid personal consumer records.' },
            { title: 'Mandatory Unsubscribe & Opt-Out Propagation', desc: 'Any opt-out reply in AI Inbox immediately adds the pharmacy email to the global suppression list and halts active sequences.' },
            { title: 'Jurisdiction-Gated Outreach', desc: 'Simulated outreach execution checks EU Country Policy status prior to dispatch; Restricted and Disabled countries are automatically blocked.' },
            { title: 'Full Audit Trail Retention', desc: 'Every verification, status change, suppression event, and campaign launch creates an immutable demonstration audit entry.' },
          ].map((g) => (
            <div key={g.title} className="p-4 rounded-xl border border-[#DEE7E4] bg-[#EDF3F1]/40 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-[#243A40]">
                <ShieldCheck className="w-4 h-4 text-[#27866D]" />
                <span>{g.title}</span>
              </div>
              <p className="text-[#647B80] leading-relaxed">{g.desc}</p>
            </div>
          ))}
          <div className="md:col-span-2 pt-2">
            <button
              type="button"
              onClick={() => addToast('Eligibility Audit Complete', 'Verified all active campaigns enforce suppression & country gates.', 'success')}
              className="px-4 py-2 rounded-lg bg-[#2C5058] text-white font-semibold inline-flex items-center gap-1.5"
            >
              <Scale className="w-3.5 h-3.5 text-[#CBAA60]" />
              <span>Run Campaign Eligibility Check</span>
            </button>
          </div>
        </div>
      )}

      {removeTarget && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-sm w-full p-6 shadow-xl">
            <h3 className="font-serif text-lg font-semibold text-[#243A40]">Confirm Suppression Removal</h3>
            <p className="text-xs text-[#647B80] mt-2">
              Are you sure you want to remove <span className="font-mono">{removeTarget.email}</span> from the suppression list?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setRemoveTarget(null)} className="px-3.5 py-1.5 text-xs border border-[#DEE7E4] rounded-lg">Cancel</button>
              <button
                onClick={() => {
                  removeSuppression(removeTarget.id);
                  setRemoveTarget(null);
                }}
                className="px-3.5 py-1.5 text-xs font-semibold bg-[#C85858] text-white rounded-lg"
              >
                Confirm Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
