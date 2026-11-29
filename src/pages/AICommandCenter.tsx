import React, { useState } from 'react';
import {
  Bot,
  Play,
  Pause,
  RotateCw,
  Sliders,
  Terminal,
  FlaskConical,
  ArrowRight,
  PauseOctagon,
  PlayCircle,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AIAgent } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const AICommandCenter: React.FC = () => {
  const {
    agents,
    emergencyPaused,
    startAllAutomation,
    triggerEmergencyPause,
    resumeAutomation,
    updateAgent,
    runAgentSimulation,
    navigate,
    addToast,
  } = useApp();

  const [selectedAgent, setSelectedAgent] = useState<AIAgent | null>(null);
  const [modalMode, setModalMode] = useState<'logs' | 'test' | null>(null);
  const [testInput, setTestInput] = useState('Apotheke zum Goldenen Adler, Wien, Austria');
  const [testOutput, setTestOutput] = useState('');
  const [resumeConfirm, setResumeConfirm] = useState(false);

  const workflowStages = [
    'Pharmacy Discovery',
    'Contact Enrichment',
    'Verification',
    'Lead Qualification',
    'Compliance Validation',
    'Email Personalization',
    'Outreach',
    'Response Classification',
    'Registration',
    'Onboarding',
    'Analytics',
  ];

  const handleRunTest = () => {
    if (!selectedAgent) return;
    runAgentSimulation(selectedAgent.id);
    setTestOutput(
      `[Simulated ${selectedAgent.name} Output]\nInput Entity: ${testInput}\nModel: ${selectedAgent.model}\nResult: Processed with ${selectedAgent.successRate}% historical confidence.\nAction Taken: Verified policy compliance and structured output ready for next stage.`
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Global Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">Multi-Agent Orchestration · Simulated Automation Control</p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            AI Command Center
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {emergencyPaused ? (
            <button
              type="button"
              onClick={() => setResumeConfirm(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#27866D] hover:bg-[#1f6d58] text-white text-xs font-semibold"
            >
              <PlayCircle className="w-4 h-4" />
              <span>Confirm &amp; Resume Automation</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={startAllAutomation}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-semibold"
              >
                <Play className="w-3.5 h-3.5 text-[#CBAA60]" />
                <span>Start Automation</span>
              </button>
              <button
                type="button"
                onClick={triggerEmergencyPause}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C85858] hover:bg-[#b04848] text-white text-xs font-semibold"
              >
                <PauseOctagon className="w-3.5 h-3.5" />
                <span>Emergency Stop</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Connected AI Workflow Pipeline Diagram */}
      <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-[#243A40]">Connected Acquisition Pipeline</h2>
            <p className="text-xs text-[#647B80]">End-to-end automated flow with compliance gates prior to outreach</p>
          </div>
          <span className="text-xs font-mono text-[#2C5058]">
            {emergencyPaused ? 'PIPELINE HALTED' : `${agents.filter((a) => a.status === 'Running').length} STAGES ACTIVE`}
          </span>
        </div>
        <div className="overflow-x-auto pb-2">
          <div className="flex items-center gap-1.5 min-w-[980px]">
            {workflowStages.map((stage, idx) => {
              const matchingAgent = agents[Math.min(idx, agents.length - 1)];
              const isRunning = !emergencyPaused && matchingAgent?.status === 'Running';
              return (
                <React.Fragment key={stage}>
                  <div
                    className={`flex-1 min-w-[105px] p-2.5 rounded-lg border text-center transition-colors ${
                      isRunning
                        ? 'bg-[#EDF3F1] border-[#2C5058] text-[#243A40]'
                        : 'bg-white border-[#DEE7E4] text-[#647B80]'
                    }`}
                  >
                    <div className="text-[10.5px] font-mono text-[#647B80]">{String(idx + 1).padStart(2, '0')}</div>
                    <div className="text-[11.5px] font-semibold text-[#243A40] mt-0.5 leading-tight">{stage}</div>
                    <div className={`text-[10px] mt-1 font-medium ${isRunning ? 'text-[#27866D]' : 'text-[#647B80]'}`}>
                      {emergencyPaused ? 'Paused' : isRunning ? 'Active' : 'Ready'}
                    </div>
                  </div>
                  {idx < workflowStages.length - 1 && (
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 ${isRunning ? 'text-[#CBAA60]' : 'text-[#C4D3CE]'}`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* 12 AI Agent Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="bg-white border border-[#DEE7E4] rounded-xl p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#2C5058] text-[#CBAA60] flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#243A40] truncate">{agent.name}</h3>
                    <p className="text-[11.5px] text-[#647B80] truncate">{agent.role}</p>
                  </div>
                </div>
                <StatusBadge label={agent.status} tone={getToneForStatus(agent.status)} />
              </div>

              <div className="mt-3 p-2.5 rounded-lg bg-[#EDF3F1]/60 border border-[#DEE7E4] text-xs text-[#243A40]">
                <span className="text-[11px] font-medium text-[#647B80] block mb-0.5">Current Task</span>
                <span className="line-clamp-2">{agent.currentTask}</span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <span className="text-[11px] text-[#647B80] block">Completed</span>
                  <span className="font-mono font-semibold text-[#243A40] tabular-nums">{agent.tasksCompleted}</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#647B80] block">Success Rate</span>
                  <span className="font-mono font-semibold text-[#27866D] tabular-nums">{agent.successRate}%</span>
                </div>
                <div>
                  <span className="text-[11px] text-[#647B80] block">API Units</span>
                  <span className="font-mono font-semibold text-[#243A40] tabular-nums">{agent.apiUsageUnits.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-3">
                <div className="flex items-center justify-between text-[11px] text-[#647B80] mb-1">
                  <span>Last: <span className="font-mono">{agent.lastExecution}</span></span>
                  <span className="font-mono tabular-nums">{agent.progress}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#EDF3F1] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${agent.status === 'Paused' ? 'bg-[#D99C35]' : 'bg-[#2C5058]'}`}
                    style={{ width: `${agent.progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#DEE7E4] flex flex-wrap items-center gap-1.5">
              {agent.status === 'Running' ? (
                <button
                  type="button"
                  onClick={() => {
                    updateAgent(agent.id, { status: 'Paused' });
                    addToast(`${agent.name} Paused`, 'Simulated execution paused.', 'warning');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] text-[11.5px] font-medium text-[#243A40]"
                >
                  <Pause className="w-3 h-3" />
                  <span>Pause</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={emergencyPaused}
                  onClick={() => runAgentSimulation(agent.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#2C5058] disabled:opacity-40 text-white text-[11.5px] font-medium"
                >
                  <Play className="w-3 h-3" />
                  <span>Start</span>
                </button>
              )}
              <button
                type="button"
                disabled={emergencyPaused}
                onClick={() => runAgentSimulation(agent.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] disabled:opacity-40 text-[11.5px] font-medium text-[#243A40]"
              >
                <RotateCw className="w-3 h-3" />
                <span>Restart</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('ai-config')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] text-[11.5px] font-medium text-[#243A40]"
              >
                <Sliders className="w-3 h-3" />
                <span>Configure</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedAgent(agent);
                  setModalMode('logs');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] text-[11.5px] font-medium text-[#243A40]"
              >
                <Terminal className="w-3 h-3" />
                <span>Activity</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedAgent(agent);
                  setTestOutput('');
                  setModalMode('test');
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#CBAA60]/50 bg-[#CBAA60]/12 hover:bg-[#CBAA60]/22 text-[11.5px] font-semibold text-[#8C6D24] ml-auto"
              >
                <FlaskConical className="w-3 h-3" />
                <span>Run Test</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Agent Activity / Test Modal */}
      {selectedAgent && modalMode && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="text-[11px] font-medium text-[#647B80]">{selectedAgent.id} · {selectedAgent.model}</p>
                <h3 className="font-serif text-xl font-semibold text-[#243A40]">
                  {selectedAgent.name} — {modalMode === 'logs' ? 'Execution Activity' : 'Run Simulation Test'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="p-1.5 rounded-lg hover:bg-[#EDF3F1] text-[#647B80]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modalMode === 'logs' ? (
              <div className="space-y-2.5 max-h-72 overflow-y-auto">
                {selectedAgent.recentLogs.map((l, i) => (
                  <div key={i} className="p-3 rounded-lg border border-[#DEE7E4] bg-[#EDF3F1]/40 text-xs">
                    <div className="flex items-center justify-between text-[11px] text-[#647B80] mb-1">
                      <span className="font-mono">{l.timestamp}</span>
                      <StatusBadge label={l.outcome} tone={getToneForStatus(l.outcome)} showIcon={false} />
                    </div>
                    <p className="text-[#243A40]">{l.message}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-[#243A40] mb-1">Sample Pharmacy Context</label>
                  <input
                    type="text"
                    value={testInput}
                    onChange={(e) => setTestInput(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleRunTest}
                  disabled={emergencyPaused}
                  className="px-4 py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold disabled:opacity-50"
                >
                  Execute Simulated Test
                </button>
                {testOutput && (
                  <pre className="p-3 rounded-lg bg-[#243A40] text-[#D5E4DF] font-mono text-[11.5px] whitespace-pre-wrap">
                    {testOutput}
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Resume Confirmation */}
      {resumeConfirm && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-md w-full p-6 shadow-xl">
            <h3 className="font-serif text-xl font-semibold text-[#243A40]">Confirm Resume Automation</h3>
            <p className="text-xs text-[#647B80] mt-2">
              This will restore active execution status for automated agents across the pipeline.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setResumeConfirm(false)}
                className="px-4 py-2 text-xs border border-[#DEE7E4] rounded-lg text-[#647B80]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resumeAutomation();
                  setResumeConfirm(false);
                }}
                className="px-4 py-2 text-xs font-semibold bg-[#27866D] text-white rounded-lg"
              >
                Confirm Resume
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
