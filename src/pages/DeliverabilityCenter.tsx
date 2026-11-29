import React, { useState } from 'react';
import { Activity, ShieldCheck, Send, RefreshCw, PauseOctagon, AlertTriangle } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useApp } from '../context/AppContext';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const DeliverabilityCenter: React.FC = () => {
  const {
    deliverability,
    runDeliverabilityDiagnostics,
    updateDeliverability,
    triggerEmergencyPause,
    navigate,
    addToast,
  } = useApp();

  const [testEmail, setTestEmail] = useState('qa-inbox@pharmawood.example');

  const bounceChartData = [
    { day: 'Mon', delivered: 24, bounced: 1 },
    { day: 'Tue', delivered: 28, bounced: 0 },
    { day: 'Wed', delivered: 31, bounced: 1 },
    { day: 'Thu', delivered: 26, bounced: 1 },
    { day: 'Fri', delivered: 29, bounced: 0 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            Sending Infrastructure Diagnostics · Dedicated Domain Warm-up &amp; Bounce Protection
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Email Deliverability Center
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={runDeliverabilityDiagnostics}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#CBAA60]" />
            <span>Run Diagnostics &amp; Check DNS</span>
          </button>
          <button
            type="button"
            onClick={triggerEmergencyPause}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#C85858]/40 text-[#C85858] hover:bg-[#C85858]/10 text-xs font-semibold"
          >
            <PauseOctagon className="w-3.5 h-3.5" />
            <span>Pause Outreach</span>
          </button>
        </div>
      </div>

      {/* Important Deliverability Disclaimer */}
      <div className="bg-[#CBAA60]/12 border border-[#CBAA60]/35 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-[#8C6D24] shrink-0 mt-0.5" />
        <p className="text-xs text-[#243A40]">
          <strong>Important Notice:</strong> Passing simulated SPF, DKIM, and DMARC checks demonstrates technical readiness only and does not guarantee inbox placement across recipient mail providers. Paced sending limits and strict suppression hygiene remain essential.
        </p>
      </div>

      {/* Top Readiness & Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-4">
          <div className="text-xs text-[#647B80]">Readiness Score</div>
          <div className="font-mono text-2xl font-semibold text-[#27866D] tabular-nums mt-1">
            {deliverability.readinessScore}/100
          </div>
          <div className="text-[11px] text-[#647B80] mt-1">{deliverability.domain}</div>
        </div>
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-4">
          <div className="text-xs text-[#647B80]">Delivery Rate</div>
          <div className="font-mono text-2xl font-semibold text-[#243A40] tabular-nums mt-1">{deliverability.deliveryRate}%</div>
          <div className="text-[11px] text-[#27866D] mt-1">Healthy range</div>
        </div>
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-4">
          <div className="text-xs text-[#647B80]">Total Bounce Rate</div>
          <div className="font-mono text-2xl font-semibold text-[#243A40] tabular-nums mt-1">{deliverability.bounceRate}%</div>
          <div className="text-[11px] text-[#647B80] mt-1">Hard {deliverability.hardBounceRate}% · Soft {deliverability.softBounceRate}%</div>
        </div>
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-4">
          <div className="text-xs text-[#647B80]">Spam Complaints</div>
          <div className="font-mono text-2xl font-semibold text-[#243A40] tabular-nums mt-1">{deliverability.spamComplaintRate}%</div>
          <div className="text-[11px] text-[#27866D] mt-1">Below 0.1% threshold</div>
        </div>
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-4">
          <div className="text-xs text-[#647B80]">Unsubscribe Rate</div>
          <div className="font-mono text-2xl font-semibold text-[#243A40] tabular-nums mt-1">{deliverability.unsubscribeRate}%</div>
          <div className="text-[11px] text-[#647B80] mt-1">Auto-suppressed</div>
        </div>
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-4">
          <div className="text-xs text-[#647B80]">Daily Limit Usage</div>
          <div className="font-mono text-2xl font-semibold text-[#2C5058] tabular-nums mt-1">
            {deliverability.dailyUsed}/{deliverability.dailyLimit}
          </div>
          <input
            type="number"
            min={20}
            max={500}
            value={deliverability.dailyLimit}
            onChange={(e) => updateDeliverability({ dailyLimit: Number(e.target.value) })}
            className="mt-1 w-20 px-1.5 py-0.5 text-[11px] font-mono border border-[#DEE7E4] rounded"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Authentication & Policy Checklist */}
        <div className="xl:col-span-7 bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#243A40] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2C5058]" />
              <span>Authentication &amp; Infrastructure Checklist</span>
            </h2>
            <button onClick={() => navigate('compliance')} className="text-xs font-medium text-[#2C5058] hover:underline">
              Review Suppression List
            </button>
          </div>
          <div className="divide-y divide-[#DEE7E4]">
            {deliverability.checks.map((chk) => (
              <div key={chk.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-semibold text-[#243A40]">{chk.name}</div>
                  <div className="text-[11px] text-[#647B80]">{chk.detail}</div>
                </div>
                <StatusBadge label={chk.status} tone={getToneForStatus(chk.status)} />
              </div>
            ))}
          </div>
        </div>

        {/* Chart, Test Email, and Bounce Logs */}
        <div className="xl:col-span-5 space-y-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
            <h2 className="text-sm font-semibold text-[#243A40] mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#2C5058]" />
              <span>Delivery vs. Bounce Volume</span>
            </h2>
            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={bounceChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EDF3F1" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#647B80' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#647B80' }} />
                  <Tooltip />
                  <Bar dataKey="delivered" fill="#2C5058" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="bounced" fill="#C85858" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-[#243A40]">Send Simulated Test Email</h3>
            <div className="flex gap-2">
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs border border-[#DEE7E4] rounded-lg font-mono"
              />
              <button
                type="button"
                onClick={() => addToast('Simulated Test Sent', `Diagnostic email logged for ${testEmail} (SPF/DKIM pass).`, 'success')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2C5058] text-white text-xs font-semibold"
              >
                <Send className="w-3.5 h-3.5 text-[#CBAA60]" />
                <span>Send Test</span>
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-2.5">
            <h3 className="text-sm font-semibold text-[#243A40]">Recent Bounce Logs</h3>
            {deliverability.bounceLogs.map((b) => (
              <div key={b.id} className="p-2.5 rounded-lg border border-[#DEE7E4] text-xs">
                <div className="flex justify-between font-semibold text-[#243A40]">
                  <span>{b.pharmacyName}</span>
                  <StatusBadge label={b.type} tone={b.type === 'Hard Bounce' ? 'error' : 'warning'} showIcon={false} />
                </div>
                <div className="font-mono text-[11px] text-[#647B80] mt-0.5">{b.email}</div>
                <div className="text-[11px] text-[#647B80] mt-0.5">{b.reason}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
