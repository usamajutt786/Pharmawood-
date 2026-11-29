import React, { useState } from 'react';
import { Plug, CheckCircle2, AlertTriangle, RefreshCw, Unplug, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IntegrationItem } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const IntegrationsHub: React.FC = () => {
  const { integrations, updateIntegration, addToast } = useApp();
  const [catFilter, setCatFilter] = useState('ALL');
  const [modalItem, setModalItem] = useState<IntegrationItem | null>(null);
  const [mockEndpoint, setMockEndpoint] = useState('https://sandbox.provider.example/v1');
  const [mockMode, setMockMode] = useState('EU Sandbox Simulation');

  const categories = [
    'Pharmacy Discovery & Data',
    'Email Verification',
    'Email Outreach',
    'AI Providers',
    'Workflow Automation',
    'Pharmawood Platform',
  ];

  const visible = integrations.filter((i) => (catFilter === 'ALL' ? true : i.category === catFilter));

  const handleTest = (item: IntegrationItem) => {
    const pass = item.id !== 'INT-11' || item.status === 'Connected';
    if (pass) {
      updateIntegration(item.id, { status: 'Connected', lastSynced: new Date().toISOString().slice(0, 16).replace('T', ' ') });
      addToast('Connection Test Passed', `${item.name} responded in simulated sandbox mode.`, 'success');
    } else {
      updateIntegration(item.id, { status: 'Requires Attention' });
      addToast('Connection Test Warning', `${item.name} requires DMARC/policy alignment check.`, 'warning');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            20 Illustrative Ecosystem Connectors · No Live Credentials Collected
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Third-Party Integrations Hub
          </h1>
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
        >
          <option value="ALL">All Categories (20)</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Illustrative Options Notice */}
      <div className="bg-[#EDF3F1] border border-[#DEE7E4] rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-[#2C5058] shrink-0 mt-0.5" />
        <p className="text-xs text-[#243A40]">
          These integrations are illustrative architecture options demonstrating how Pharmawood can compose existing discovery, verification, email, AI, and workflow services. Do not enter real API keys or production secrets in this demonstration environment.
        </p>
      </div>

      {/* Categorized Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {visible.map((item) => (
          <div key={item.id} className="bg-white border border-[#DEE7E4] rounded-xl p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#EDF3F1] text-[#2C5058] flex items-center justify-center shrink-0">
                    <Plug className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#243A40] truncate">{item.name}</h3>
                    <div className="text-[11px] text-[#647B80] truncate">{item.category}</div>
                  </div>
                </div>
                <StatusBadge label={item.status} tone={getToneForStatus(item.status)} />
              </div>

              <p className="text-xs text-[#647B80] mt-3 leading-relaxed">{item.description}</p>

              <div className="mt-3 pt-3 border-t border-[#DEE7E4] grid grid-cols-3 gap-2 text-[11px]">
                <div>
                  <span className="text-[#647B80] block">Last Sync</span>
                  <span className="font-mono text-[#243A40]">{item.lastSynced}</span>
                </div>
                <div>
                  <span className="text-[#647B80] block">Usage</span>
                  <span className="font-mono text-[#243A40]">{item.simulatedUsage}</span>
                </div>
                <div>
                  <span className="text-[#647B80] block">Cost Model</span>
                  <span className="text-[#243A40]">{item.costCategory}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#DEE7E4]">
              <button
                type="button"
                onClick={() => setModalItem(item)}
                className="px-3 py-1.5 rounded-md bg-[#2C5058] text-white text-xs font-medium"
              >
                {item.status === 'Connected' ? 'Configure' : 'Connect'}
              </button>
              <button
                type="button"
                onClick={() => handleTest(item)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs font-medium text-[#243A40]"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Test</span>
              </button>
              {item.status !== 'Disconnected' && (
                <button
                  type="button"
                  onClick={() => {
                    updateIntegration(item.id, { status: 'Disconnected', lastSynced: '—' });
                    addToast('Disconnected', `${item.name} disconnected in demo state.`, 'info');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs text-[#C85858] hover:bg-[#C85858]/10 ml-auto"
                >
                  <Unplug className="w-3 h-3" />
                  <span>Disconnect</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mock Configuration Modal */}
      {modalItem && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-md w-full p-6 shadow-xl space-y-4 text-xs">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[#647B80]">{modalItem.category}</p>
                <h3 className="font-serif text-xl font-semibold text-[#243A40]">Configure {modalItem.name}</h3>
              </div>
              <button onClick={() => setModalItem(null)} className="p-1 text-[#647B80]"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-3 rounded-lg bg-[#EDF3F1]/70 border border-[#DEE7E4] text-[#243A40]">
              Demonstration Notice: Fields below are simulated configuration placeholders. No external API calls are made or credentials stored.
            </div>
            <div>
              <label className="block font-medium mb-1">Simulated Endpoint URL</label>
              <input value={mockEndpoint} onChange={(e) => setMockEndpoint(e.target.value)} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono" />
            </div>
            <div>
              <label className="block font-medium mb-1">Operating Region / Mode</label>
              <select value={mockMode} onChange={(e) => setMockMode(e.target.value)} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white">
                <option>EU Sandbox Simulation</option>
                <option>EU-Central (Frankfurt) Mock Residency</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => setModalItem(null)} className="px-4 py-2 border border-[#DEE7E4] rounded-lg">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  updateIntegration(modalItem.id, {
                    status: 'Connected',
                    lastSynced: new Date().toISOString().slice(0, 16).replace('T', ' '),
                  });
                  addToast('Integration Connected', `${modalItem.name} enabled in demonstration mode.`, 'success');
                  setModalItem(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#27866D] text-white font-semibold"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Save &amp; Connect</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
