import React, { useState } from 'react';
import { Calculator, AlertTriangle } from 'lucide-react';

interface ScenarioPreset {
  name: string;
  discoveryTarget: number;
  verificationVol: number;
  emailTarget: number;
  dailyLimit: number;
  sendingDays: number;
  accounts: number;
  aiCost: number;
  emailCost: number;
  verifyCost: number;
  dataCost: number;
  hostingCost: number;
  autoCost: number;
}

const SCENARIOS: Record<string, ScenarioPreset> = {
  pilot: {
    name: 'Pilot Campaign (500–1,000 Example Target)',
    discoveryTarget: 850,
    verificationVol: 800,
    emailTarget: 650,
    dailyLimit: 35,
    sendingDays: 22,
    accounts: 2,
    aiCost: 45,
    emailCost: 39,
    verifyCost: 24,
    dataCost: 60,
    hostingCost: 25,
    autoCost: 20,
  },
  dach: {
    name: 'Austria & Germany Expansion',
    discoveryTarget: 2500,
    verificationVol: 2400,
    emailTarget: 1800,
    dailyLimit: 85,
    sendingDays: 22,
    accounts: 4,
    aiCost: 110,
    emailCost: 89,
    verifyCost: 65,
    dataCost: 150,
    hostingCost: 45,
    autoCost: 35,
  },
  multiEu: {
    name: 'Multi-Country EU Campaign',
    discoveryTarget: 6000,
    verificationVol: 5500,
    emailTarget: 4000,
    dailyLimit: 180,
    sendingDays: 22,
    accounts: 6,
    aiCost: 240,
    emailCost: 180,
    verifyCost: 140,
    dataCost: 320,
    hostingCost: 80,
    autoCost: 60,
  },
  fullEu: {
    name: 'Full EU Expansion (27 Member States)',
    discoveryTarget: 15000,
    verificationVol: 14000,
    emailTarget: 9500,
    dailyLimit: 420,
    sendingDays: 22,
    accounts: 12,
    aiCost: 520,
    emailCost: 390,
    verifyCost: 310,
    dataCost: 680,
    hostingCost: 150,
    autoCost: 110,
  },
};

export const OutreachPlanning: React.FC = () => {
  const [scenarioKey, setScenarioKey] = useState<string>('pilot');
  const [inputs, setInputs] = useState<ScenarioPreset>(SCENARIOS.pilot);

  const selectScenario = (key: string) => {
    setScenarioKey(key);
    setInputs(SCENARIOS[key]);
  };

  const monthlyOutreachCapacity = inputs.dailyLimit * inputs.sendingDays * inputs.accounts;
  const estimatedEligibleVolume = Math.round(inputs.verificationVol * 0.78);
  const campaignDurationDays = Math.ceil(inputs.emailTarget / Math.max(1, inputs.dailyLimit * inputs.accounts));
  const totalMonthlyExpense =
    inputs.aiCost +
    inputs.emailCost +
    inputs.verifyCost +
    inputs.dataCost +
    inputs.hostingCost +
    inputs.autoCost;
  const costPerVerifiedContact =
    inputs.verificationVol > 0 ? (totalMonthlyExpense / inputs.verificationVol).toFixed(3) : '0.000';

  const updateNum = (field: keyof ScenarioPreset, val: number) => {
    setInputs((prev) => ({ ...prev, [field]: Math.max(0, val) }));
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#647B80]">
          Illustrative Capacity &amp; Cost Estimator · Editable Planning Inputs
        </p>
        <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
          Monthly Outreach Planning &amp; Cost Estimator
        </h1>
      </div>

      {/* Explicit Planning Disclaimer */}
      <div className="bg-[#CBAA60]/12 border border-[#CBAA60]/35 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-[#8C6D24] shrink-0 mt-0.5" />
        <p className="text-xs text-[#243A40]">
          <strong>Planning Notice:</strong> The 500–1,000 pharmacy pilot figure is an illustrative monthly planning example, not a guaranteed volume. Actual outreach capacity depends on lawful country contact eligibility, verified data quality, provider policies, and domain warm-up limits. All vendor prices below are editable illustrative inputs.
        </p>
      </div>

      {/* Scenario Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {Object.entries(SCENARIOS).map(([key, sc]) => (
          <button
            key={key}
            type="button"
            onClick={() => selectScenario(key)}
            className={`text-left p-4 rounded-xl border transition-colors ${
              scenarioKey === key ? 'bg-[#2C5058] text-white border-[#2C5058]' : 'bg-white border-[#DEE7E4] text-[#243A40] hover:border-[#466B73]'
            }`}
          >
            <div className="text-xs font-semibold">{sc.name}</div>
            <div className={`text-[11px] mt-1 font-mono ${scenarioKey === key ? 'text-[#CBAA60]' : 'text-[#647B80]'}`}>
              Target: {sc.discoveryTarget.toLocaleString()} discoveries
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Editable Inputs */}
        <div className="xl:col-span-7 bg-white border border-[#DEE7E4] rounded-xl p-6 space-y-5">
          <h2 className="text-sm font-semibold text-[#243A40] flex items-center gap-2 border-b border-[#DEE7E4] pb-3">
            <Calculator className="w-4 h-4 text-[#2C5058]" />
            <span>Volume &amp; Illustrative Expense Inputs</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {[
              { label: 'Monthly Discovery Target', field: 'discoveryTarget' as const },
              { label: 'Contact Verification Volume', field: 'verificationVol' as const },
              { label: 'Monthly Email Target', field: 'emailTarget' as const },
              { label: 'Daily Limit per Sending Account', field: 'dailyLimit' as const },
              { label: 'Sending Days / Month', field: 'sendingDays' as const },
              { label: 'Number of Sending Accounts', field: 'accounts' as const },
              { label: 'AI API Usage Estimate (€/mo)', field: 'aiCost' as const },
              { label: 'Email Provider Cost (€/mo)', field: 'emailCost' as const },
              { label: 'Verification Provider Cost (€/mo)', field: 'verifyCost' as const },
              { label: 'Data Provider Cost (€/mo)', field: 'dataCost' as const },
              { label: 'Hosting & Infrastructure (€/mo)', field: 'hostingCost' as const },
              { label: 'Automation Service Cost (€/mo)', field: 'autoCost' as const },
            ].map((item) => (
              <div key={item.field}>
                <label className="block font-medium text-[#243A40] mb-1">{item.label}</label>
                <input
                  type="number"
                  min={0}
                  value={inputs[item.field]}
                  onChange={(e) => updateNum(item.field, Number(e.target.value))}
                  className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Calculated Outputs */}
        <div className="xl:col-span-5 space-y-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl p-6 space-y-4">
            <h2 className="text-sm font-semibold text-[#243A40] border-b border-[#DEE7E4] pb-3">
              Calculated Capacity &amp; Expense Summary
            </h2>
            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-lg bg-[#EDF3F1]/70 border border-[#DEE7E4] flex items-center justify-between">
                <span className="text-[#647B80]">Estimated Monthly Outreach Capacity</span>
                <span className="font-mono text-lg font-semibold text-[#2C5058] tabular-nums">
                  {monthlyOutreachCapacity.toLocaleString()} emails
                </span>
              </div>
              <div className="p-3.5 rounded-lg bg-[#EDF3F1]/70 border border-[#DEE7E4] flex items-center justify-between">
                <span className="text-[#647B80]">Estimated Eligible Contact Volume (~78%)</span>
                <span className="font-mono text-lg font-semibold text-[#27866D] tabular-nums">
                  {estimatedEligibleVolume.toLocaleString()} contacts
                </span>
              </div>
              <div className="p-3.5 rounded-lg border border-[#DEE7E4] flex items-center justify-between">
                <span className="text-[#647B80]">Estimated Campaign Duration</span>
                <span className="font-mono text-base font-semibold text-[#243A40] tabular-nums">
                  {campaignDurationDays} sending days
                </span>
              </div>
              <div className="p-3.5 rounded-lg border border-[#DEE7E4] flex items-center justify-between">
                <span className="text-[#647B80]">Estimated Operating Expenses</span>
                <span className="font-mono text-xl font-semibold text-[#243A40] tabular-nums">
                  €{totalMonthlyExpense.toLocaleString()} / mo
                </span>
              </div>
              <div className="p-3.5 rounded-lg border border-[#DEE7E4] flex items-center justify-between">
                <span className="text-[#647B80]">Estimated Cost per Verified Contact</span>
                <span className="font-mono text-base font-semibold text-[#8C6D24] tabular-nums">
                  €{costPerVerifiedContact}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
