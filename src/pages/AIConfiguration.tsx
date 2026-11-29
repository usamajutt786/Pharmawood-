import React, { useState } from 'react';
import { Sliders, Save, RotateCcw, Copy, FlaskConical, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AIConfiguration: React.FC = () => {
  const { agents, updateAgent, runAgentSimulation, addToast } = useApp();
  const [selectedId, setSelectedId] = useState(agents[0]?.id || 'AGT-01');
  const [testOpen, setTestOpen] = useState(false);
  const [samplePharmacy, setSamplePharmacy] = useState('Stadt-Apotheke Mariahilf · Wien · AT · Independent Community Pharmacy');
  const [testResult, setTestResult] = useState('');

  const agent = agents.find((a) => a.id === selectedId) || agents[0];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Agent Configuration Saved', `${agent.name} parameters persisted locally.`, 'success');
  };

  const handleRestoreDefaults = () => {
    updateAgent(agent.id, {
      confidenceThreshold: 88,
      dailyLimit: 400,
      businessHoursOnly: true,
      approvalMode: 'Manual Human Approval',
    });
    addToast('Defaults Restored', `${agent.name} reset to safe European defaults.`, 'info');
  };

  const handleTest = () => {
    runAgentSimulation(agent.id);
    setTestResult(
      `Simulated Output for ${agent.name}\n` +
        `Model: ${agent.model}\n` +
        `Tone: ${agent.tone}\n` +
        `Confidence Threshold: ${agent.confidenceThreshold}%\n` +
        `Input Context: ${samplePharmacy}\n` +
        `Generated Action: Validated compliance & language rule (Formal German Sie for AT/DE). Confidence 94% — Passed.`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            Prompt Editor · Confidence Thresholds · Escalation &amp; Approval Guardrails
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            AI Agent Configuration
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setTestResult('');
            setTestOpen(true);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#CBAA60] hover:bg-[#b8974e] text-[#243A40] text-xs font-semibold"
        >
          <FlaskConical className="w-3.5 h-3.5" />
          <span>Test Agent Configuration</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Agent Selector */}
        <div className="lg:col-span-4 bg-white border border-[#DEE7E4] rounded-xl p-3 space-y-1 h-fit">
          {agents.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setSelectedId(a.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-colors ${
                a.id === agent.id ? 'bg-[#2C5058] text-white' : 'hover:bg-[#EDF3F1] text-[#243A40]'
              }`}
            >
              <div className="font-semibold truncate">{a.order}. {a.name}</div>
              <div className={`text-[11px] truncate ${a.id === agent.id ? 'text-[#D5E4DF]' : 'text-[#647B80]'}`}>
                {a.model} · {a.approvalMode}
              </div>
            </button>
          ))}
        </div>

        {/* Agent Config Form */}
        <form onSubmit={handleSave} className="lg:col-span-8 bg-white border border-[#DEE7E4] rounded-xl p-6 space-y-5 text-xs">
          <div className="flex items-center justify-between border-b border-[#DEE7E4] pb-3">
            <div>
              <h2 className="text-base font-semibold text-[#243A40] flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#2C5058]" />
                <span>{agent.name}</span>
              </h2>
              <p className="text-[#647B80] mt-0.5">{agent.role}</p>
            </div>
            <span className="font-mono text-[#647B80]">{agent.id}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Simulated AI Model</label>
              <select
                value={agent.model}
                onChange={(e) => updateAgent(agent.id, { model: e.target.value })}
                className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white"
              >
                <option>Gemini 2.5 Pro (Simulated)</option>
                <option>Gemini 2.5 Flash (Simulated)</option>
                <option>OpenAI GPT-4o (Illustrative)</option>
                <option>Anthropic Claude 3.7 (Illustrative)</option>
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Communication Tone</label>
              <select
                value={agent.tone}
                onChange={(e) => updateAgent(agent.id, { tone: e.target.value })}
                className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white"
              >
                <option>Formal European Healthcare B2B</option>
                <option>Structured Analytical</option>
                <option>Strict Regulatory</option>
                <option>Supportive Specialist</option>
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Daily Execution Limit</label>
              <input
                type="number"
                value={agent.dailyLimit}
                onChange={(e) => updateAgent(agent.id, { dailyLimit: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Monthly Execution Limit</label>
              <input
                type="number"
                value={agent.monthlyLimit}
                onChange={(e) => updateAgent(agent.id, { monthlyLimit: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Approval Mode</label>
              <select
                value={agent.approvalMode}
                onChange={(e) => updateAgent(agent.id, { approvalMode: e.target.value as typeof agent.approvalMode })}
                className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white"
              >
                <option value="Automatic (Eligible Only)">Automatic (Eligible Only)</option>
                <option value="Manual Human Approval">Manual Human Approval</option>
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">
                Confidence Threshold ({agent.confidenceThreshold}%)
              </label>
              <input
                type="range"
                min={60}
                max={99}
                value={agent.confidenceThreshold}
                onChange={(e) => updateAgent(agent.id, { confidenceThreshold: Number(e.target.value) })}
                className="w-full accent-[#2C5058] mt-2"
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-1">System Instructions &amp; Prompt Guardrails</label>
            <textarea
              rows={4}
              value={agent.systemPrompt}
              onChange={(e) => updateAgent(agent.id, { systemPrompt: e.target.value })}
              className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg leading-relaxed"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={agent.businessHoursOnly}
              onChange={(e) => updateAgent(agent.id, { businessHoursOnly: e.target.checked })}
            />
            <span>Restrict execution to European CET business hours (08:30–17:30)</span>
          </label>

          <div className="pt-3 border-t border-[#DEE7E4] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRestoreDefaults}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DEE7E4] hover:bg-[#EDF3F1] font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restore Defaults</span>
              </button>
              <button
                type="button"
                onClick={() => addToast('Configuration Duplicated', `Cloned settings profile from ${agent.name}.`, 'info')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DEE7E4] hover:bg-[#EDF3F1] font-medium"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Duplicate</span>
              </button>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2C5058] text-white font-semibold"
            >
              <Save className="w-3.5 h-3.5 text-[#CBAA60]" />
              <span>Save Configuration</span>
            </button>
          </div>
        </form>
      </div>

      {testOpen && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-lg w-full p-6 shadow-xl space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#243A40]">Test Agent: {agent.name}</h3>
              <button onClick={() => setTestOpen(false)} className="p-1 text-[#647B80]"><X className="w-4 h-4" /></button>
            </div>
            <div>
              <label className="block font-medium mb-1">Fictional Sample Pharmacy Input</label>
              <input
                value={samplePharmacy}
                onChange={(e) => setSamplePharmacy(e.target.value)}
                className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg"
              />
            </div>
            <button
              type="button"
              onClick={handleTest}
              className="px-4 py-2 rounded-lg bg-[#2C5058] text-white font-semibold"
            >
              Run Simulated Test
            </button>
            {testResult && (
              <pre className="p-3 rounded-lg bg-[#243A40] text-[#D5E4DF] font-mono text-[11px] whitespace-pre-wrap">
                {testResult}
              </pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
