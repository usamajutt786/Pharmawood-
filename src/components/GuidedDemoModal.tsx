import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NavSectionId } from '../types/pharmawood';

export const GuidedDemoModal: React.FC = () => {
  const { guidedDemoOpen, setGuidedDemoOpen, navigate, simulateRegistrationWebhook, simulateCampaignTick } = useApp();
  const [completedSteps, setCompletedSteps] = useState<number[]>([1, 2]);

  if (!guidedDemoOpen) return null;

  const steps: { num: number; title: string; detail: string; target: NavSectionId; quickTrigger?: () => void }[] = [
    { num: 1, title: 'Administrator Login & Executive Overview', detail: 'Review live KPIs, funnel charts, and monthly targets.', target: 'overview' },
    { num: 2, title: 'Start Pharmacy Discovery Job for Austria', detail: 'Configure Austria discovery job & watch live simulated extraction.', target: 'discovery' },
    { num: 3, title: 'Enrich & Verify Discovered Contacts', detail: 'Verify business emails, websites, and register matches.', target: 'verification' },
    { num: 4, title: 'Inspect Pharmacy Database & AI Insights', detail: 'View separated verified facts vs AI-inferred sourcing insights.', target: 'database' },
    { num: 5, title: 'Lead Qualification & Scoring Pipeline', detail: 'Inspect 0–100 score explanations and drag leads across stages.', target: 'lead-qualification' },
    { num: 6, title: 'Compliance & EU Country Policy Check', detail: 'Verify Austria/Germany B2B rules and suppression list.', target: 'compliance' },
    { num: 7, title: 'Create & Launch Austrian Outreach Campaign', detail: 'Use the 6-step wizard & simulate sending formal German emails.', target: 'campaigns', quickTrigger: () => simulateCampaignTick('CMP-001') },
    { num: 8, title: 'Personalize Formal German (Sie) Emails', detail: 'Preview dynamic variables and AI tone refinement.', target: 'email-studio' },
    { num: 9, title: 'Review AI Inbox Classification & Replies', detail: 'See positive Austrian replies and convert to Qualified Leads.', target: 'ai-inbox' },
    { num: 10, title: 'Simulate Registration Webhook Event', detail: 'Trigger registration completion & auto-sync KPIs.', target: 'registrations', quickTrigger: () => simulateRegistrationWebhook() },
    { num: 11, title: 'Complete Onboarding & Grounded AI Chat', detail: 'Walk through the 10-step onboarding checklist & escalation rules.', target: 'onboarding' },
    { num: 12, title: 'Export Campaign Performance CSV / PDF', detail: 'Generate and download real frontend CSV or printable report.', target: 'reports' },
  ];

  const toggleStep = (num: number) => {
    setCompletedSteps((prev) => (prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]));
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex justify-end">
      <div className="bg-white w-full max-w-lg h-full shadow-2xl border-l border-[#DEE7E4] flex flex-col">
        <div className="px-6 py-4 border-b border-[#DEE7E4] flex items-center justify-between bg-[#2C5058] text-white">
          <div>
            <p className="text-[11px] font-medium text-[#CBAA60]">Stakeholder Demonstration Scenario</p>
            <h2 className="font-serif text-xl font-semibold">End-to-End Austrian Acquisition Flow</h2>
          </div>
          <button
            type="button"
            onClick={() => setGuidedDemoOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white"
            aria-label="Close guided demo"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-2.5">
          {steps.map((step) => {
            const done = completedSteps.includes(step.num);
            return (
              <div
                key={step.num}
                className={`p-3.5 rounded-lg border transition-colors ${
                  done ? 'bg-[#EDF3F1]/60 border-[#27866D]/30' : 'bg-white border-[#DEE7E4]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleStep(step.num)}
                    className="flex items-start gap-2.5 text-left flex-1 min-w-0"
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-[11px] font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5 ${
                        done ? 'bg-[#27866D] text-white' : 'bg-[#EDF3F1] text-[#243A40] border border-[#DEE7E4]'
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : step.num}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[#243A40]">{step.title}</p>
                      <p className="text-xs text-[#647B80] mt-0.5">{step.detail}</p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {step.quickTrigger && (
                      <button
                        type="button"
                        onClick={() => {
                          step.quickTrigger?.();
                          if (!done) toggleStep(step.num);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#CBAA60]/20 hover:bg-[#CBAA60]/30 text-[#8C6D24] text-[11px] font-semibold"
                        title="Trigger simulated step event"
                      >
                        <Play className="w-3 h-3" />
                        <span>Run</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        navigate(step.target);
                        if (!done) toggleStep(step.num);
                        setGuidedDemoOpen(false);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#2C5058] hover:bg-[#234148] text-white text-[11px] font-medium"
                    >
                      <span>Open</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
