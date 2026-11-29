import React, { useState } from 'react';
import {
  FileCheck2,
  Copy,
  RefreshCw,
  Webhook,
  Plus,
  Eye,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RegistrationRecord, RegistrationStatus } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const RegistrationsPage: React.FC = () => {
  const {
    registrations,
    pharmacies,
    createRegistrationInvite,
    updateRegistration,
    simulateRegistrationWebhook,
    addToast,
  } = useApp();

  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedReg, setSelectedReg] = useState<RegistrationRecord | null>(null);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [invitePharmacyId, setInvitePharmacyId] = useState(
    pharmacies.find((p) => p.registrationStatus === 'Not Invited')?.id || pharmacies[0]?.id || ''
  );

  const filtered = registrations.filter((r) => (statusFilter === 'ALL' ? true : r.status === statusFilter));

  const copyLink = (link: string) => {
    navigator.clipboard?.writeText(link).catch(() => {});
    addToast('Registration Link Copied', link, 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            Pharmawood Platform Registration Integration · Simulated Portal &amp; Webhooks
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Pharmacy Registration Management
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => simulateRegistrationWebhook()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#CBAA60] hover:bg-[#b8974e] text-[#243A40] text-xs font-semibold"
          >
            <Webhook className="w-3.5 h-3.5" />
            <span>Simulate Registration Webhook</span>
          </button>
          <button
            type="button"
            onClick={() => setInviteModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5 text-[#CBAA60]" />
            <span>Generate Invitation</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-[#DEE7E4] rounded-xl p-3 flex flex-wrap items-center gap-2">
        {[
          'ALL',
          'Invitation Sent',
          'Registration Started',
          'Information Pending',
          'Verification Pending',
          'Requires Review',
          'Registered',
          'Onboarding Completed',
        ].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              statusFilter === st ? 'bg-[#2C5058] text-white' : 'bg-[#EDF3F1]/60 text-[#243A40] hover:bg-[#EDF3F1]'
            }`}
          >
            {st === 'ALL' ? `All (${registrations.length})` : st}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-[#DEE7E4] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                <th className="py-3 px-3 font-semibold">ID</th>
                <th className="py-3 px-3 font-semibold">Pharmacy</th>
                <th className="py-3 px-3 font-semibold">Country</th>
                <th className="py-3 px-3 font-semibold">Campaign / Source</th>
                <th className="py-3 px-3 font-semibold">Progress</th>
                <th className="py-3 px-3 font-semibold">Owner</th>
                <th className="py-3 px-3 font-semibold">Status</th>
                <th className="py-3 px-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DEE7E4]">
              {filtered.map((reg) => (
                <tr key={reg.id} className="hover:bg-[#EDF3F1]/40">
                  <td className="py-2.5 px-3 font-mono text-[#647B80] whitespace-nowrap">{reg.id}</td>
                  <td className="py-2.5 px-3">
                    <div className="font-semibold text-[#243A40]">{reg.pharmacyName}</div>
                    <div className="text-[11px] font-mono text-[#647B80]">{reg.contactEmail}</div>
                  </td>
                  <td className="py-2.5 px-3">{reg.country}</td>
                  <td className="py-2.5 px-3 text-[#647B80] max-w-[180px] truncate">{reg.campaignName}</td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[#EDF3F1] rounded-full overflow-hidden">
                        <div className="h-full bg-[#27866D]" style={{ width: `${reg.progress}%` }} />
                      </div>
                      <span className="font-mono text-[11px] tabular-nums">{reg.progress}%</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-[#243A40]">{reg.assignedOwner}</td>
                  <td className="py-2.5 px-3">
                    <StatusBadge label={reg.status} tone={getToneForStatus(reg.status)} />
                  </td>
                  <td className="py-2.5 px-3 text-right whitespace-nowrap space-x-1">
                    <button
                      type="button"
                      onClick={() => copyLink(reg.demoInviteLink)}
                      className="p-1.5 rounded hover:bg-[#EDF3F1] text-[#2C5058]"
                      title="Copy Demo Registration Link"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateRegistration(reg.id, { lastInteraction: new Date().toISOString().slice(0, 10) });
                        addToast('Invitation Resent (Simulated)', `Sent reminder to ${reg.contactEmail}.`, 'info');
                      }}
                      className="p-1.5 rounded hover:bg-[#EDF3F1] text-[#2C5058]"
                      title="Resend Invitation"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                    {reg.status !== 'Registered' && reg.status !== 'Onboarding Completed' && (
                      <button
                        type="button"
                        onClick={() => simulateRegistrationWebhook(reg.id)}
                        className="px-2 py-1 rounded bg-[#27866D] text-white text-[11px] font-medium"
                      >
                        Mark Registered
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedReg(reg)}
                      className="p-1.5 rounded hover:bg-[#EDF3F1] text-[#243A40]"
                      title="Review Submitted Info"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generate Invite Modal */}
      {inviteModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#243A40]">Generate Registration Invitation</h3>
              <button onClick={() => setInviteModalOpen(false)} className="p-1 text-[#647B80]"><X className="w-4 h-4" /></button>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#243A40] mb-1">Select Verified Pharmacy</label>
              <select
                value={invitePharmacyId}
                onChange={(e) => setInvitePharmacyId(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
              >
                {pharmacies.slice(0, 50).map((p) => (
                  <option key={p.id} value={p.id}>{p.name} ({p.countryCode})</option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setInviteModalOpen(false)} className="px-4 py-2 text-xs border border-[#DEE7E4] rounded-lg">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  createRegistrationInvite(invitePharmacyId);
                  setInviteModalOpen(false);
                }}
                className="px-4 py-2 text-xs font-semibold bg-[#2C5058] text-white rounded-lg flex items-center gap-1.5"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-[#CBAA60]" />
                <span>Create Demo Invite Link</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inspect Submission Modal */}
      {selectedReg && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-xs text-[#647B80]">{selectedReg.id}</span>
                <h3 className="font-serif text-xl font-semibold text-[#243A40]">{selectedReg.pharmacyName}</h3>
              </div>
              <button onClick={() => setSelectedReg(null)} className="p-1 text-[#647B80]"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-4 rounded-lg bg-[#EDF3F1]/60 border border-[#DEE7E4] space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-[#647B80]">Legal Entity:</span><strong>{selectedReg.submittedInfo.legalEntity}</strong></div>
              <div className="flex justify-between"><span className="text-[#647B80]">License Reference:</span><strong className="font-mono">{selectedReg.submittedInfo.pharmacyLicenseRef}</strong></div>
              <div className="flex justify-between"><span className="text-[#647B80]">VAT Number:</span><strong className="font-mono">{selectedReg.submittedInfo.vatNumber}</strong></div>
              <div className="flex justify-between"><span className="text-[#647B80]">Primary Interest:</span><strong>{selectedReg.submittedInfo.primaryInterest}</strong></div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#243A40] mb-1">Update Registration Status</label>
              <select
                value={selectedReg.status}
                onChange={(e) => {
                  const next = e.target.value as RegistrationStatus;
                  updateRegistration(selectedReg.id, { status: next, progress: next === 'Registered' ? 95 : selectedReg.progress });
                  setSelectedReg({ ...selectedReg, status: next });
                }}
                className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
              >
                <option value="Invitation Sent">Invitation Sent</option>
                <option value="Registration Started">Registration Started</option>
                <option value="Information Pending">Information Pending</option>
                <option value="Verification Pending">Verification Pending</option>
                <option value="Requires Review">Requires Review</option>
                <option value="Registered">Registered</option>
                <option value="Rejected">Rejected</option>
                <option value="Onboarding Completed">Onboarding Completed</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
