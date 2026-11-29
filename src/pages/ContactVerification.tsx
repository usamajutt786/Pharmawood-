import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const ContactVerification: React.FC = () => {
  const { pharmacies, verifyPharmacies, updatePharmacy, setSelectedPharmacyId, addToast } = useApp();
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = pharmacies.filter((p) =>
    statusFilter === 'ALL' ? true : p.verificationStatus === statusFilter
  );

  const counts = {
    Verified: pharmacies.filter((p) => p.verificationStatus === 'Verified').length,
    Pending: pharmacies.filter((p) => p.verificationStatus === 'Pending').length,
    RequiresReview: pharmacies.filter((p) => p.verificationStatus === 'Requires Review').length,
    Invalid: pharmacies.filter((p) => p.verificationStatus === 'Invalid').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">Contact Enrichment &amp; Technical Validation</p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Contact Verification Queue
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => {
                verifyPharmacies(selected);
                setSelected([]);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#CBAA60]" />
              <span>Verify Selected ({selected.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              const pendingIds = pharmacies.filter((p) => p.verificationStatus === 'Pending').slice(0, 10).map((p) => p.id);
              if (pendingIds.length === 0) {
                addToast('Queue Clear', 'No pending contacts to verify.', 'info');
                return;
              }
              verifyPharmacies(pendingIds);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs font-semibold text-[#243A40]"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#2C5058]" />
            <span>Verify Next 10 Pending</span>
          </button>
        </div>
      </div>

      {/* Explicit Legal Disclaimer Banner */}
      <div className="bg-[#CBAA60]/12 border border-[#CBAA60]/35 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-[#8C6D24] shrink-0 mt-0.5" />
        <div className="text-xs text-[#243A40]">
          <strong>Verification vs. Marketing Permission:</strong> Technical verification of an email address, website, or business register entry does not automatically establish legal permission for direct marketing outreach. Outreach eligibility is separately governed by the Compliance Center country policy rules.
        </div>
      </div>

      {/* Status Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        {[
          { label: 'Verified Contacts', val: counts.Verified, filter: 'Verified' },
          { label: 'Pending Checks', val: counts.Pending, filter: 'Pending' },
          { label: 'Requires Review', val: counts.RequiresReview, filter: 'Requires Review' },
          { label: 'Invalid / Bounced', val: counts.Invalid, filter: 'Invalid' },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setStatusFilter(statusFilter === item.filter ? 'ALL' : item.filter)}
            className={`text-left p-4 rounded-xl border transition-colors ${
              statusFilter === item.filter ? 'bg-[#EDF3F1] border-[#2C5058]' : 'bg-white border-[#DEE7E4]'
            }`}
          >
            <div className="font-mono text-2xl font-semibold text-[#243A40] tabular-nums">{item.val}</div>
            <div className="text-xs font-medium text-[#647B80] mt-0.5">{item.label}</div>
          </button>
        ))}
      </div>

      {/* Verification Table */}
      <div className="bg-white border border-[#DEE7E4] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                <th className="py-3 px-3 w-9">
                  <input
                    type="checkbox"
                    onChange={(e) =>
                      setSelected(e.target.checked ? filtered.slice(0, 25).map((x) => x.id) : [])
                    }
                  />
                </th>
                <th className="py-3 px-3 font-semibold">Pharmacy</th>
                <th className="py-3 px-3 font-semibold">Email Check</th>
                <th className="py-3 px-3 font-semibold">Website</th>
                <th className="py-3 px-3 font-semibold">Business ID</th>
                <th className="py-3 px-3 font-semibold">Source Reliability</th>
                <th className="py-3 px-3 font-semibold text-right">Confidence</th>
                <th className="py-3 px-3 font-semibold">Status</th>
                <th className="py-3 px-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DEE7E4]">
              {filtered.slice(0, 25).map((p) => (
                <tr key={p.id} className="hover:bg-[#EDF3F1]/40">
                  <td className="py-2.5 px-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(p.id)}
                      onChange={(e) =>
                        setSelected((prev) =>
                          e.target.checked ? [...prev, p.id] : prev.filter((id) => id !== p.id)
                        )
                      }
                    />
                  </td>
                  <td className="py-2.5 px-3">
                    <button
                      type="button"
                      onClick={() => setSelectedPharmacyId(p.id)}
                      className="font-semibold text-[#243A40] hover:underline text-left"
                    >
                      {p.name}
                    </button>
                    <div className="text-[11px] text-[#647B80] font-mono">{p.email}</div>
                  </td>
                  <td className="py-2.5 px-3">{p.emailVerified ? 'MX Valid' : 'Unchecked'}</td>
                  <td className="py-2.5 px-3">{p.websiteVerified ? 'HTTP 200' : 'Pending'}</td>
                  <td className="py-2.5 px-3 font-mono text-[#647B80]">{p.verifiedFacts.registerId}</td>
                  <td className="py-2.5 px-3 text-[#243A40]">{p.sourceReliability}</td>
                  <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums">{p.confidenceScore}%</td>
                  <td className="py-2.5 px-3">
                    <StatusBadge label={p.verificationStatus} tone={getToneForStatus(p.verificationStatus)} />
                  </td>
                  <td className="py-2.5 px-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => verifyPharmacies([p.id])}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#2C5058] text-white font-medium mr-1"
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verify</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updatePharmacy(p.id, { verificationStatus: 'Requires Review' }, 'Flagged for manual review')}
                      className="px-2 py-1 rounded border border-[#DEE7E4] text-[#647B80] hover:text-[#243A40]"
                    >
                      Flag
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
