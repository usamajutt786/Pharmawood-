import React, { useState } from 'react';
import {
  Plus,
  Play,
  Pause,
  Copy,
  Trash2,
  Send,
  LayoutGrid,
  Table2,
  CheckCircle2,
  AlertTriangle,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Campaign } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const CampaignsPage: React.FC = () => {
  const {
    campaigns,
    countries,
    pharmacies,
    templates,
    suppressionList,
    addCampaign,
    updateCampaign,
    deleteCampaign,
    simulateCampaignTick,
    emergencyPaused,
    addToast,
  } = useApp();

  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [wizardOpen, setWizardOpen] = useState(false);
  const [step, setStep] = useState(1);

  const [draft, setDraft] = useState({
    name: 'Austria Regional Pharmacy Acquisition Wave 2',
    description: 'Introduce Pharmawood B2B medicine sourcing & stock balancing to verified Austrian pharmacies.',
    objective: 'Medicine Sourcing & Registration',
    targetCountryCode: 'AT',
    owner: 'Clara Hofer',
    minLeadScore: 60,
    onlyVerified: true,
    excludeSuppressed: true,
    excludeContacted: true,
    templateId: templates[0]?.id || 'TPL-01',
    subject: templates[0]?.subject || '',
    senderName: 'Clara Hofer | Pharmawood',
    replyTo: 'partners-at@pharmawood.example',
    startDate: '2026-12-01',
    startTime: '09:00',
    dailyLimit: 25,
    monthlyTarget: 200,
    businessHoursOnly: true,
  });

  const targetCountry = countries.find((c) => c.code === draft.targetCountryCode) || countries[0];
  const recommendedLang = targetCountry.code === 'AT' || targetCountry.code === 'DE' ? 'German (Formal Sie)' : 'English';

  const eligibleAudience = pharmacies.filter((p) => {
    if (p.countryCode !== draft.targetCountryCode) return false;
    if (draft.onlyVerified && p.verificationStatus !== 'Verified') return false;
    if (p.leadScore < draft.minLeadScore) return false;
    if (p.outreachEligibility !== 'Eligible') return false;
    if (draft.excludeSuppressed && suppressionList.some((s) => s.email === p.email)) return false;
    if (draft.excludeContacted && p.outreachStatus !== 'Not Contacted') return false;
    return true;
  });

  const complianceChecks = [
    { label: 'Country Policy Approved', ok: targetCountry.policyStatus === 'Approved', detail: `${targetCountry.name}: ${targetCountry.policyStatus}` },
    { label: 'Approved Outreach Eligibility Only', ok: eligibleAudience.length > 0, detail: `${eligibleAudience.length} eligible contacts selected` },
    { label: 'Suppression & Unsubscribe Excluded', ok: draft.excludeSuppressed, detail: `${suppressionList.length} suppressed contacts blocked` },
    { label: 'Unsubscribe Link & Sender Identity Verified', ok: Boolean(draft.replyTo && draft.senderName), detail: draft.replyTo },
  ];

  const allComplianceOk = complianceChecks.every((c) => c.ok);

  const handleLaunchCampaign = () => {
    const newCamp: Campaign = {
      id: `CMP-${String(campaigns.length + 1).padStart(3, '0')}`,
      name: draft.name,
      description: draft.description,
      objective: draft.objective,
      targetCountry: targetCountry.name,
      targetCountryCode: targetCountry.code,
      owner: draft.owner,
      status: allComplianceOk && !emergencyPaused ? 'Running' : 'Requires Compliance Review',
      language: recommendedLang,
      templateId: draft.templateId,
      subject: draft.subject,
      senderName: draft.senderName,
      replyTo: draft.replyTo,
      startDate: draft.startDate,
      dailyLimit: draft.dailyLimit,
      monthlyTarget: draft.monthlyTarget,
      audienceCount: pharmacies.filter((p) => p.countryCode === targetCountry.code).length,
      eligibleCount: eligibleAudience.length,
      sentCount: 0,
      deliveredCount: 0,
      bouncedCount: 0,
      replyCount: 0,
      positiveReplyCount: 0,
      qualifiedCount: 0,
      registeredCount: 0,
      complianceChecked: allComplianceOk,
    };
    addCampaign(newCamp);
    setWizardOpen(false);
    setStep(1);
  };

  const filtered = campaigns.filter((c) => (statusFilter === 'ALL' ? true : c.status === statusFilter));

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">Simulated B2B Email Campaigns · Eligibility-Gated Execution</p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Campaign Management
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center p-1 bg-white border border-[#DEE7E4] rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium ${
                viewMode === 'cards' ? 'bg-[#2C5058] text-white' : 'text-[#647B80]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium ${
                viewMode === 'table' ? 'bg-[#2C5058] text-white' : 'text-[#647B80]'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
          >
            <option value="ALL">All Statuses</option>
            <option value="Running">Running</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Paused">Paused</option>
            <option value="Draft">Draft</option>
            <option value="Completed">Completed</option>
            <option value="Requires Compliance Review">Requires Compliance Review</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setStep(1);
              setWizardOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-semibold"
          >
            <Plus className="w-4 h-4 text-[#CBAA60]" />
            <span>Create Campaign</span>
          </button>
        </div>
      </div>

      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((c) => {
            const pct = c.eligibleCount > 0 ? Math.min(100, Math.round((c.sentCount / c.eligibleCount) * 100)) : 0;
            return (
              <div key={c.id} className="bg-white border border-[#DEE7E4] rounded-xl p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-[#647B80]">{c.id} · {c.targetCountry} · {c.language}</div>
                      <h3 className="text-base font-semibold text-[#243A40] mt-0.5 truncate">{c.name}</h3>
                    </div>
                    <StatusBadge label={c.status} tone={getToneForStatus(c.status)} />
                  </div>
                  <p className="text-xs text-[#647B80] mt-1.5 line-clamp-2">{c.description}</p>

                  <div className="mt-4 grid grid-cols-4 gap-2 text-center bg-[#EDF3F1]/55 border border-[#DEE7E4] rounded-lg p-2.5 text-xs">
                    <div>
                      <div className="font-mono font-semibold text-[#243A40] tabular-nums">{c.eligibleCount}</div>
                      <div className="text-[10.5px] text-[#647B80]">Eligible</div>
                    </div>
                    <div>
                      <div className="font-mono font-semibold text-[#2C5058] tabular-nums">{c.sentCount}</div>
                      <div className="text-[10.5px] text-[#647B80]">Sent</div>
                    </div>
                    <div>
                      <div className="font-mono font-semibold text-[#27866D] tabular-nums">{c.positiveReplyCount}</div>
                      <div className="text-[10.5px] text-[#647B80]">Positive</div>
                    </div>
                    <div>
                      <div className="font-mono font-semibold text-[#8C6D24] tabular-nums">{c.registeredCount}</div>
                      <div className="text-[10.5px] text-[#647B80]">Registered</div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex justify-between text-[11px] text-[#647B80] mb-1">
                      <span>Sending Progress</span>
                      <span className="font-mono tabular-nums">{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#EDF3F1] rounded-full overflow-hidden">
                      <div className="h-full bg-[#2C5058]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#DEE7E4] flex flex-wrap items-center gap-2">
                  {c.status === 'Running' ? (
                    <>
                      <button
                        type="button"
                        disabled={emergencyPaused}
                        onClick={() => simulateCampaignTick(c.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#2C5058] text-white text-xs font-medium disabled:opacity-40"
                      >
                        <Send className="w-3 h-3 text-[#CBAA60]" />
                        <span>Simulate Batch Send</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => updateCampaign(c.id, { status: 'Paused' })}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#DEE7E4] text-xs font-medium text-[#243A40]"
                      >
                        <Pause className="w-3 h-3" />
                        <span>Pause</span>
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      disabled={emergencyPaused || !c.complianceChecked}
                      onClick={() => updateCampaign(c.id, { status: 'Running' })}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#27866D] disabled:opacity-40 text-white text-xs font-medium"
                      title={!c.complianceChecked ? 'Requires Compliance Review first' : 'Resume / Start Campaign'}
                    >
                      <Play className="w-3 h-3" />
                      <span>{c.complianceChecked ? 'Start / Resume' : 'Needs Review'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      addCampaign({
                        ...c,
                        id: `CMP-${String(campaigns.length + 1).padStart(3, '0')}`,
                        name: `${c.name} (Copy)`,
                        status: 'Draft',
                        sentCount: 0,
                        deliveredCount: 0,
                        replyCount: 0,
                        positiveReplyCount: 0,
                        registeredCount: 0,
                      });
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#DEE7E4] text-xs text-[#647B80] hover:text-[#243A40]"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Duplicate</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCampaign(c.id)}
                    className="p-1.5 rounded-md text-[#C85858] hover:bg-[#C85858]/10 ml-auto"
                    title="Delete Campaign"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-[#DEE7E4] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                  <th className="py-3 px-3 font-semibold">Campaign</th>
                  <th className="py-3 px-3 font-semibold">Market</th>
                  <th className="py-3 px-3 font-semibold">Owner</th>
                  <th className="py-3 px-3 font-semibold">Status</th>
                  <th className="py-3 px-3 font-semibold text-right">Eligible</th>
                  <th className="py-3 px-3 font-semibold text-right">Sent</th>
                  <th className="py-3 px-3 font-semibold text-right">Positive</th>
                  <th className="py-3 px-3 font-semibold text-right">Registered</th>
                  <th className="py-3 px-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DEE7E4]">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-[#EDF3F1]/40">
                    <td className="py-2.5 px-3 font-semibold text-[#243A40]">{c.name}</td>
                    <td className="py-2.5 px-3">{c.targetCountry}</td>
                    <td className="py-2.5 px-3 text-[#647B80]">{c.owner}</td>
                    <td className="py-2.5 px-3"><StatusBadge label={c.status} tone={getToneForStatus(c.status)} /></td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums">{c.eligibleCount}</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums">{c.sentCount}</td>
                    <td className="py-2.5 px-3 text-right font-mono text-[#27866D] tabular-nums">{c.positiveReplyCount}</td>
                    <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums">{c.registeredCount}</td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => simulateCampaignTick(c.id)}
                        disabled={emergencyPaused || c.status !== 'Running'}
                        className="px-2.5 py-1 rounded bg-[#2C5058] disabled:opacity-40 text-white font-medium"
                      >
                        Send Batch
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 6-Step Campaign Creation Wizard */}
      {wizardOpen && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-2xl w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-[#DEE7E4] pb-3">
              <div>
                <p className="text-xs font-medium text-[#647B80]">Step {step} of 6 · Guided Campaign Setup</p>
                <h3 className="font-serif text-xl font-semibold text-[#243A40]">
                  {step === 1 && 'Campaign Information'}
                  {step === 2 && 'Audience & Eligibility Selection'}
                  {step === 3 && 'Email Personalization & Language'}
                  {step === 4 && 'Scheduling & Throttling'}
                  {step === 5 && 'Compliance Gate Review'}
                  {step === 6 && 'Review & Launch Simulation'}
                </h3>
              </div>
              <button onClick={() => setWizardOpen(false)} className="p-1 text-[#647B80]"><X className="w-4 h-4" /></button>
            </div>

            {step === 1 && (
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-medium mb-1">Campaign Name</label>
                  <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
                </div>
                <div>
                  <label className="block font-medium mb-1">Objective</label>
                  <input value={draft.objective} onChange={(e) => setDraft({ ...draft, objective: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-medium mb-1">Target Country</label>
                    <select
                      value={draft.targetCountryCode}
                      onChange={(e) => setDraft({ ...draft, targetCountryCode: e.target.value })}
                      className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white"
                    >
                      {countries.map((c) => (
                        <option key={c.code} value={c.code}>{c.flag} {c.name} ({c.policyStatus})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Campaign Owner</label>
                    <input value={draft.owner} onChange={(e) => setDraft({ ...draft, owner: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
                  </div>
                </div>
                <div>
                  <label className="block font-medium mb-1">Description</label>
                  <textarea rows={2} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-lg bg-[#EDF3F1]/70 border border-[#DEE7E4] flex items-center justify-between">
                  <span>Matching Eligible Pharmacies in {targetCountry.name}:</span>
                  <span className="font-mono text-lg font-semibold text-[#2C5058]">{eligibleAudience.length}</span>
                </div>
                <div>
                  <label className="block font-medium mb-1">Minimum Lead Score ({draft.minLeadScore})</label>
                  <input type="range" min={0} max={90} value={draft.minLeadScore} onChange={(e) => setDraft({ ...draft, minLeadScore: Number(e.target.value) })} className="w-full accent-[#2C5058]" />
                </div>
                <label className="flex items-center gap-2"><input type="checkbox" checked={draft.onlyVerified} onChange={(e) => setDraft({ ...draft, onlyVerified: e.target.checked })} /> Only include Verified business contacts</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={draft.excludeSuppressed} onChange={(e) => setDraft({ ...draft, excludeSuppressed: e.target.checked })} /> Exclude unsubscribed &amp; suppression list</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={draft.excludeContacted} onChange={(e) => setDraft({ ...draft, excludeContacted: e.target.checked })} /> Exclude previously contacted pharmacies</label>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3 text-xs">
                <div className="p-2.5 rounded-lg bg-[#EDF3F1]/60 border border-[#DEE7E4]">
                  Language Rule Applied: <strong>{recommendedLang}</strong>
                </div>
                <div>
                  <label className="block font-medium mb-1">Email Template</label>
                  <select
                    value={draft.templateId}
                    onChange={(e) => {
                      const tpl = templates.find((t) => t.id === e.target.value);
                      setDraft({ ...draft, templateId: e.target.value, subject: tpl?.subject || draft.subject });
                    }}
                    className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white"
                  >
                    {templates.map((t) => (
                      <option key={t.id} value={t.id}>{t.name} ({t.language})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium mb-1">Subject Line</label>
                  <input value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-medium mb-1">Sender Name</label>
                    <input value={draft.senderName} onChange={(e) => setDraft({ ...draft, senderName: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Reply-To Address</label>
                    <input value={draft.replyTo} onChange={(e) => setDraft({ ...draft, replyTo: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-medium mb-1">Start Date</label>
                    <input type="date" value={draft.startDate} onChange={(e) => setDraft({ ...draft, startDate: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
                  </div>
                  <div>
                    <label className="block font-medium mb-1">Daily Sending Limit</label>
                    <input type="number" value={draft.dailyLimit} onChange={(e) => setDraft({ ...draft, dailyLimit: Number(e.target.value) })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono" />
                  </div>
                </div>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={draft.businessHoursOnly} onChange={(e) => setDraft({ ...draft, businessHoursOnly: e.target.checked })} />
                  <span>Restrict simulated delivery to European business hours (08:30–17:30 CET)</span>
                </label>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-2.5 text-xs">
                {complianceChecks.map((chk) => (
                  <div key={chk.label} className="p-3 rounded-lg border border-[#DEE7E4] flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-[#243A40]">{chk.label}</div>
                      <div className="text-[#647B80]">{chk.detail}</div>
                    </div>
                    {chk.ok ? (
                      <CheckCircle2 className="w-4 h-4 text-[#27866D] shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-[#C85858] shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            )}

            {step === 6 && (
              <div className="space-y-3 text-xs bg-[#EDF3F1]/60 p-4 rounded-lg border border-[#DEE7E4]">
                <div className="flex justify-between"><span className="text-[#647B80]">Campaign:</span><strong>{draft.name}</strong></div>
                <div className="flex justify-between"><span className="text-[#647B80]">Market &amp; Language:</span><strong>{targetCountry.name} ({recommendedLang})</strong></div>
                <div className="flex justify-between"><span className="text-[#647B80]">Eligible Audience:</span><strong className="font-mono">{eligibleAudience.length} pharmacies</strong></div>
                <div className="flex justify-between"><span className="text-[#647B80]">Compliance Status:</span><strong>{allComplianceOk ? 'Approved for Simulation' : 'Requires Compliance Review'}</strong></div>
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-[#DEE7E4]">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => s - 1)}
                className="px-4 py-2 text-xs border border-[#DEE7E4] rounded-lg disabled:opacity-40"
              >
                Back
              </button>
              {step < 6 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className="px-4 py-2 text-xs font-semibold bg-[#2C5058] text-white rounded-lg"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (!allComplianceOk) {
                      addToast('Queued for Compliance Review', 'Country policy or audience gate requires review.', 'warning');
                    }
                    handleLaunchCampaign();
                  }}
                  className="px-4 py-2 text-xs font-semibold bg-[#27866D] text-white rounded-lg"
                >
                  Launch Simulated Campaign
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
