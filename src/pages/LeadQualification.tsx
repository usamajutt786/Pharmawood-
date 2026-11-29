import React, { useState } from 'react';
import {
  Kanban,
  Table2,
  Sliders,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Sparkles,
  FileCheck2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Pharmacy, PipelineStage } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

const PIPELINE_STAGES: PipelineStage[] = [
  'Discovered',
  'Verified',
  'Outreach Eligible',
  'Contacted',
  'Responded',
  'Qualified',
  'Registration Pending',
  'Registered',
  'Onboarded',
];

export const LeadQualification: React.FC = () => {
  const {
    pharmacies,
    scoringWeights,
    recalculateLeadScores,
    movePharmacyStage,
    updatePharmacy,
    createRegistrationInvite,
    setSelectedPharmacyId,
    navigate,
    addToast,
  } = useApp();

  const [viewMode, setViewMode] = useState<'kanban' | 'table'>('kanban');
  const [classFilter, setClassFilter] = useState('ALL');
  const [weightsOpen, setWeightsOpen] = useState(false);
  const [localWeights, setLocalWeights] = useState(scoringWeights);
  const [explainLead, setExplainLead] = useState<Pharmacy | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const leads = pharmacies.filter((p) =>
    classFilter === 'ALL' ? p.leadScore >= 50 : p.leadClassification === classFilter
  );

  const handleDrop = (stage: PipelineStage) => {
    if (!draggedId) return;
    movePharmacyStage(draggedId, stage);
    addToast('Stage Updated', `Moved pharmacy to ${stage}.`, 'success');
    setDraggedId(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            AI Scoring Engine &amp; 9-Stage European Pharmacy Pipeline
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Lead Qualification &amp; Pipeline
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center p-1 bg-white border border-[#DEE7E4] rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('kanban')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium ${
                viewMode === 'kanban' ? 'bg-[#2C5058] text-white' : 'text-[#647B80] hover:text-[#243A40]'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" />
              <span>Kanban</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium ${
                viewMode === 'table' ? 'bg-[#2C5058] text-white' : 'text-[#647B80] hover:text-[#243A40]'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
          </div>

          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
          >
            <option value="ALL">All Classifications ({pharmacies.filter((p) => p.leadScore >= 50).length})</option>
            <option value="Hot Lead">Hot Lead (≥82)</option>
            <option value="Warm Lead">Warm Lead (65–81)</option>
            <option value="Cold Lead">Cold Lead</option>
            <option value="Requires Review">Requires Review</option>
            <option value="Unqualified">Unqualified</option>
          </select>

          <button
            type="button"
            onClick={() => setWeightsOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DEE7E4] bg-white hover:bg-[#EDF3F1] text-xs font-medium text-[#243A40]"
          >
            <Sliders className="w-3.5 h-3.5 text-[#2C5058]" />
            <span>Scoring Weights</span>
          </button>

          <button
            type="button"
            onClick={() => recalculateLeadScores()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-semibold"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#CBAA60]" />
            <span>Recalculate Scores</span>
          </button>
        </div>
      </div>

      {viewMode === 'kanban' ? (
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-3 min-w-[1620px]">
            {PIPELINE_STAGES.map((stage) => {
              const stageLeads = leads.filter((l) => l.pipelineStage === stage);
              return (
                <div
                  key={stage}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDrop(stage)}
                  className="w-[240px] shrink-0 bg-[#EDF3F1]/75 border border-[#DEE7E4] rounded-xl p-3 flex flex-col max-h-[650px]"
                >
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-xs font-semibold text-[#243A40] truncate">{stage}</span>
                    <span className="font-mono text-xs font-semibold text-[#2C5058] tabular-nums">
                      {stageLeads.length}
                    </span>
                  </div>
                  <div className="space-y-2.5 overflow-y-auto flex-1 pr-0.5">
                    {stageLeads.slice(0, 14).map((lead) => (
                      <div
                        key={lead.id}
                        draggable
                        onDragStart={() => setDraggedId(lead.id)}
                        className="bg-white border border-[#DEE7E4] hover:border-[#466B73] rounded-lg p-3 cursor-grab active:cursor-grabbing space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedPharmacyId(lead.id)}
                            className="text-xs font-semibold text-[#243A40] hover:underline text-left line-clamp-2"
                          >
                            {lead.name}
                          </button>
                          <span className="font-mono text-xs font-bold text-[#2C5058] tabular-nums shrink-0">
                            {lead.leadScore}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#647B80]">
                          {lead.city}, {lead.countryCode} · {lead.leadClassification}
                        </div>
                        <div className="flex items-center justify-between pt-1 border-t border-[#DEE7E4]">
                          <button
                            type="button"
                            onClick={() => setExplainLead(lead)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2C5058] hover:underline"
                          >
                            <Sparkles className="w-3 h-3 text-[#CBAA60]" />
                            <span>AI Score</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              createRegistrationInvite(lead.id);
                              navigate('registrations');
                            }}
                            className="text-[11px] font-medium text-[#27866D] hover:underline"
                          >
                            Invite
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#DEE7E4] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                  <th className="py-3 px-3 font-semibold">Pharmacy</th>
                  <th className="py-3 px-3 font-semibold">Market</th>
                  <th className="py-3 px-3 font-semibold text-right">Lead Score</th>
                  <th className="py-3 px-3 font-semibold">Classification</th>
                  <th className="py-3 px-3 font-semibold">Pipeline Stage</th>
                  <th className="py-3 px-3 font-semibold">AI Explanation</th>
                  <th className="py-3 px-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DEE7E4]">
                {leads.slice(0, 40).map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#EDF3F1]/40">
                    <td className="py-2.5 px-3 font-semibold text-[#243A40]">
                      <button type="button" onClick={() => setSelectedPharmacyId(lead.id)} className="hover:underline text-left">
                        {lead.name}
                      </button>
                    </td>
                    <td className="py-2.5 px-3 text-[#647B80]">{lead.city}, {lead.country}</td>
                    <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums">{lead.leadScore}/100</td>
                    <td className="py-2.5 px-3">
                      <StatusBadge label={lead.leadClassification} tone={getToneForStatus(lead.leadClassification)} />
                    </td>
                    <td className="py-2.5 px-3">
                      <select
                        value={lead.pipelineStage}
                        onChange={(e) => movePharmacyStage(lead.id, e.target.value as PipelineStage)}
                        className="px-2 py-1 border border-[#DEE7E4] rounded bg-white text-xs"
                      >
                        {PIPELINE_STAGES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2.5 px-3">
                      <button
                        type="button"
                        onClick={() => setExplainLead(lead)}
                        className="inline-flex items-center gap-1 text-[#2C5058] hover:underline font-medium"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#CBAA60]" />
                        <span>Inspect Score</span>
                      </button>
                    </td>
                    <td className="py-2.5 px-3 text-right whitespace-nowrap space-x-1">
                      <button
                        type="button"
                        onClick={() => {
                          updatePharmacy(lead.id, { leadClassification: 'Hot Lead', pipelineStage: 'Qualified' }, 'Approved lead');
                          addToast('Lead Approved', `${lead.name} marked Qualified.`, 'success');
                        }}
                        className="p-1 text-[#27866D] hover:bg-[#EDF3F1] rounded"
                        title="Approve Lead"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updatePharmacy(lead.id, { leadClassification: 'Unqualified' }, 'Rejected lead');
                          addToast('Lead Rejected', `${lead.name} marked Unqualified.`, 'warning');
                        }}
                        className="p-1 text-[#C85858] hover:bg-[#EDF3F1] rounded"
                        title="Reject Lead"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          createRegistrationInvite(lead.id);
                          navigate('onboarding');
                        }}
                        className="p-1 text-[#2C5058] hover:bg-[#EDF3F1] rounded"
                        title="Send to Registration & Onboarding"
                      >
                        <FileCheck2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* AI Score Explanation Modal */}
      {explainLead && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-[#647B80]">{explainLead.country} · {explainLead.pharmacyType}</p>
                <h3 className="font-serif text-xl font-semibold text-[#243A40]">
                  Lead Score: {explainLead.leadScore}/100
                </h3>
              </div>
              <button onClick={() => setExplainLead(null)} className="p-1 text-[#647B80]"><X className="w-4 h-4" /></button>
            </div>
            <p className="text-xs text-[#647B80]">{explainLead.aiInferred.summary}</p>
            <div className="space-y-2">
              {explainLead.aiInferred.scoreFactors.map((f) => (
                <div key={f.label} className="p-2.5 rounded-lg border border-[#DEE7E4] flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-semibold text-[#243A40]">{f.label}</div>
                    <div className="text-[11px] text-[#647B80]">{f.note}</div>
                  </div>
                  <span className="font-mono font-semibold text-[#27866D]">+{f.points}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  createRegistrationInvite(explainLead.id);
                  setExplainLead(null);
                  navigate('registrations');
                }}
                className="px-4 py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold"
              >
                Send Registration Invite
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Configurable Scoring Weights Modal */}
      {weightsOpen && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#243A40]">Configure Lead Scoring Weights</h3>
              <button onClick={() => setWeightsOpen(false)} className="p-1 text-[#647B80]"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-3 text-xs">
              {([
                { key: 'businessRelevance', label: 'Business Relevance & Pharmacy Type' },
                { key: 'businessVerification', label: 'Business & Register Verification' },
                { key: 'sourcingNeedSignal', label: 'Potential Sourcing / Stock Fit' },
                { key: 'engagementBehavior', label: 'Engagement & Reply Behavior' },
                { key: 'contactQuality', label: 'Contact Data Completeness' },
              ] as const).map((item) => (
                <div key={item.key}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium text-[#243A40]">{item.label}</span>
                    <span className="font-mono font-semibold">{localWeights[item.key]}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={50}
                    value={localWeights[item.key]}
                    onChange={(e) => setLocalWeights({ ...localWeights, [item.key]: Number(e.target.value) })}
                    className="w-full accent-[#2C5058]"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setWeightsOpen(false)} className="px-4 py-2 text-xs border border-[#DEE7E4] rounded-lg">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  recalculateLeadScores(localWeights);
                  setWeightsOpen(false);
                }}
                className="px-4 py-2 text-xs font-semibold bg-[#2C5058] text-white rounded-lg"
              >
                Apply &amp; Recalculate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
