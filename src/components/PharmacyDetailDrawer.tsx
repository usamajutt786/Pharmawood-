import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Sparkles,
  ShieldAlert,
  Mail,
  Phone,
  Globe,
  MapPin,
  FileCheck2,
  Ban,
  Plus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge, getToneForStatus } from './StatusBadge';

export const PharmacyDetailDrawer: React.FC = () => {
  const {
    selectedPharmacyId,
    setSelectedPharmacyId,
    pharmacies,
    verifyPharmacies,
    updatePharmacy,
    createRegistrationInvite,
    addSuppression,
    navigate,
    addToast,
  } = useApp();

  const [newNote, setNewNote] = useState('');
  const [activeTab, setActiveTab] = useState<'profile' | 'insights' | 'history'>('profile');

  const pharmacy = pharmacies.find((p) => p.id === selectedPharmacyId);
  if (!pharmacy) return null;

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    updatePharmacy(pharmacy.id, { notes: [newNote.trim(), ...pharmacy.notes] });
    setNewNote('');
    addToast('Note Added', `Saved note on ${pharmacy.name}.`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex justify-end">
      <div className="bg-white w-full max-w-2xl h-full shadow-2xl border-l border-[#DEE7E4] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#DEE7E4] flex items-start justify-between gap-4 bg-[#EDF3F1]/50">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#647B80]">
              <span className="font-mono">{pharmacy.id}</span>
              <span>·</span>
              <span>{pharmacy.country}</span>
              <span>·</span>
              <span>{pharmacy.pharmacyType}</span>
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#243A40] mt-0.5 truncate">
              {pharmacy.name}
            </h2>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <StatusBadge label={pharmacy.verificationStatus} tone={getToneForStatus(pharmacy.verificationStatus)} />
              <StatusBadge label={pharmacy.outreachEligibility} tone={getToneForStatus(pharmacy.outreachEligibility)} />
              <StatusBadge label={`Score ${pharmacy.leadScore}/100`} tone={pharmacy.leadScore >= 80 ? 'gold' : 'info'} />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSelectedPharmacyId(null)}
            className="p-1.5 rounded-lg border border-[#DEE7E4] bg-white hover:bg-[#EDF3F1] text-[#243A40]"
            aria-label="Close detail panel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Action Strip */}
        <div className="px-6 py-2.5 border-b border-[#DEE7E4] flex flex-wrap items-center gap-2 bg-white">
          <button
            type="button"
            onClick={() => verifyPharmacies([pharmacy.id])}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-medium"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Verify Contact</span>
          </button>
          <button
            type="button"
            onClick={() => {
              createRegistrationInvite(pharmacy.id);
              setSelectedPharmacyId(null);
              navigate('registrations');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs font-medium text-[#243A40]"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-[#27866D]" />
            <span>Send Registration Invite</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedPharmacyId(null);
              navigate('email-studio');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs font-medium text-[#243A40]"
          >
            <Mail className="w-3.5 h-3.5 text-[#2C5058]" />
            <span>Draft Email</span>
          </button>
          <button
            type="button"
            onClick={() => {
              updatePharmacy(pharmacy.id, { outreachEligibility: 'Do Not Contact' }, 'Marked Do Not Contact');
              addSuppression({
                pharmacyName: pharmacy.name,
                email: pharmacy.email,
                country: pharmacy.country,
                reason: 'Blocked',
                addedBy: 'Workspace User',
              });
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C85858]/30 text-[#C85858] hover:bg-[#C85858]/10 text-xs font-medium ml-auto"
          >
            <Ban className="w-3.5 h-3.5" />
            <span>Do Not Contact</span>
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="px-6 pt-3 border-b border-[#DEE7E4] flex items-center gap-6 text-xs font-semibold">
          {[
            { id: 'profile', label: 'Verified Facts & Contact' },
            { id: 'insights', label: 'AI Qualification & Opportunities' },
            { id: 'history', label: 'Activity Timeline & Notes' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`pb-2.5 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[#2C5058] text-[#2C5058]'
                  : 'border-transparent text-[#647B80] hover:text-[#243A40]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'profile' && (
            <>
              <div className="rounded-lg border border-[#27866D]/25 bg-[#27866D]/5 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#27866D] mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verified Business Information (Source: {pharmacy.dataSource})</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[#647B80]">Register Reference:</span>{' '}
                    <span className="font-mono font-medium text-[#243A40]">{pharmacy.verifiedFacts.registerId}</span>
                  </div>
                  <div>
                    <span className="text-[#647B80]">Operating Model:</span>{' '}
                    <span className="font-medium text-[#243A40]">{pharmacy.verifiedFacts.operatingModel}</span>
                  </div>
                  <div>
                    <span className="text-[#647B80]">Outreach Language:</span>{' '}
                    <span className="font-medium text-[#243A40]">{pharmacy.verifiedFacts.primaryLanguage}</span>
                  </div>
                  <div>
                    <span className="text-[#647B80]">Confidence Score:</span>{' '}
                    <span className="font-mono font-semibold text-[#243A40] tabular-nums">{pharmacy.confidenceScore}%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-[#243A40]">Contact &amp; Location Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#EDF3F1]/40 border border-[#DEE7E4] rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#647B80] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-[#243A40]">{pharmacy.address}</div>
                      <div className="text-[#647B80]">{pharmacy.city}, {pharmacy.region}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Mail className="w-4 h-4 text-[#647B80] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono text-[#243A40] break-all">{pharmacy.email}</div>
                      <div className="text-[#647B80]">{pharmacy.emailVerified ? 'MX & Syntax Verified' : 'Pending Verification'}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#647B80] shrink-0" />
                    <span className="font-mono text-[#243A40]">{pharmacy.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#647B80] shrink-0" />
                    <span className="font-mono text-[#2C5058] truncate">{pharmacy.website}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 border border-[#DEE7E4] rounded-lg">
                  <div className="text-[#647B80]">Pipeline Stage</div>
                  <div className="font-semibold text-[#243A40] mt-1">{pharmacy.pipelineStage}</div>
                </div>
                <div className="p-3 border border-[#DEE7E4] rounded-lg">
                  <div className="text-[#647B80]">Outreach Status</div>
                  <div className="font-semibold text-[#243A40] mt-1">{pharmacy.outreachStatus}</div>
                </div>
                <div className="p-3 border border-[#DEE7E4] rounded-lg">
                  <div className="text-[#647B80]">Registration</div>
                  <div className="font-semibold text-[#243A40] mt-1">{pharmacy.registrationStatus}</div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'insights' && (
            <>
              <div className="rounded-lg border border-[#CBAA60]/40 bg-[#CBAA60]/10 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#8C6D24] mb-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  <span>AI-Inferred Estimates — Not Verified Operational Facts</span>
                </div>
                <p className="text-xs text-[#243A40] leading-relaxed">
                  {pharmacy.aiInferred.summary}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-semibold text-[#243A40] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#CBAA60]" />
                    <span>Lead Score Breakdown ({pharmacy.leadScore}/100 · {pharmacy.leadClassification})</span>
                  </h3>
                </div>
                <div className="space-y-2">
                  {pharmacy.aiInferred.scoreFactors.map((f) => (
                    <div key={f.label} className="p-3 border border-[#DEE7E4] rounded-lg flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold text-[#243A40]">{f.label}</div>
                        <div className="text-[11px] text-[#647B80]">{f.note}</div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#2C5058] tabular-nums shrink-0">
                        +{f.points} pts
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 border border-[#DEE7E4] rounded-lg">
                  <h4 className="text-xs font-semibold text-[#243A40] mb-2">Inferred Medicine Sourcing Needs</h4>
                  <ul className="space-y-1.5 text-xs text-[#647B80] list-disc pl-4">
                    {pharmacy.aiInferred.potentialSourcingNeeds.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 border border-[#DEE7E4] rounded-lg">
                  <h4 className="text-xs font-semibold text-[#243A40] mb-2">Inferred Inventory Opportunities</h4>
                  <ul className="space-y-1.5 text-xs text-[#647B80] list-disc pl-4">
                    {pharmacy.aiInferred.potentialInventoryOpportunities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}

          {activeTab === 'history' && (
            <>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add an internal specialist note..."
                  className="flex-1 px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg focus:outline-none focus:border-[#2C5058]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3 py-2 bg-[#2C5058] text-white text-xs font-semibold rounded-lg"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Note</span>
                </button>
              </form>

              {pharmacy.notes.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-[#243A40]">Internal Notes</h4>
                  {pharmacy.notes.map((n, i) => (
                    <div key={i} className="p-3 rounded-lg bg-[#EDF3F1]/50 border border-[#DEE7E4] text-xs text-[#243A40]">
                      {n}
                    </div>
                  ))}
                </div>
              )}

              <div>
                <h4 className="text-xs font-semibold text-[#243A40] mb-3">Activity &amp; Verification Timeline</h4>
                <div className="space-y-3 border-l border-[#DEE7E4] ml-2 pl-4">
                  {pharmacy.timeline.map((ev) => (
                    <div key={ev.id} className="relative">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#647B80]">
                        <span className="font-semibold text-[#2C5058]">{ev.actor}</span>
                        <span className="font-mono tabular-nums">{ev.date}</span>
                      </div>
                      <div className="text-xs font-semibold text-[#243A40] mt-0.5">{ev.title}</div>
                      <div className="text-xs text-[#647B80]">{ev.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
