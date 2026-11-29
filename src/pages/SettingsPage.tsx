import React, { useState } from 'react';
import { Save, RotateCcw, Settings as SettingsIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, language, setLanguage, resetDemoData } = useApp();
  const [form, setForm] = useState(settings);
  const [resetModal, setResetModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <p className="text-xs font-medium text-[#647B80]">Organization Profile · Localization · Local Browser Persistence</p>
        <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
          Application Settings
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-6 space-y-4 text-xs">
          <h2 className="text-sm font-semibold text-[#243A40] flex items-center gap-2 border-b border-[#DEE7E4] pb-3">
            <SettingsIcon className="w-4 h-4 text-[#2C5058]" />
            <span>Organization &amp; Sender Defaults</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Organization Name</label>
              <input value={form.organizationName} onChange={(e) => setForm({ ...form, organizationName: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
            </div>
            <div>
              <label className="block font-medium mb-1">Legal Entity</label>
              <input value={form.legalEntity} onChange={(e) => setForm({ ...form, legalEntity: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
            </div>
            <div>
              <label className="block font-medium mb-1">Headquarters</label>
              <input value={form.headquarters} onChange={(e) => setForm({ ...form, headquarters: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
            </div>
            <div>
              <label className="block font-medium mb-1">Primary Outreach Domain (Demo)</label>
              <input value={form.primaryDomain} onChange={(e) => setForm({ ...form, primaryDomain: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono" />
            </div>
            <div>
              <label className="block font-medium mb-1">Default Sender Name</label>
              <input value={form.defaultSenderName} onChange={(e) => setForm({ ...form, defaultSenderName: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
            </div>
            <div>
              <label className="block font-medium mb-1">Default Reply-To</label>
              <input value={form.defaultReplyTo} onChange={(e) => setForm({ ...form, defaultReplyTo: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#DEE7E4] rounded-xl p-6 space-y-4 text-xs">
          <h2 className="text-sm font-semibold text-[#243A40] border-b border-[#DEE7E4] pb-3">
            Language, Limits &amp; Compliance Automation
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-medium mb-1">Interface Language</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'en' | 'de')}
                className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white"
              >
                <option value="en">English (EN)</option>
                <option value="de">Deutsch (DE)</option>
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Default Daily Sending Limit</label>
              <input type="number" value={form.dailySendingLimit} onChange={(e) => setForm({ ...form, dailySendingLimit: Number(e.target.value) })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono" />
            </div>
            <div>
              <label className="block font-medium mb-1">Monthly Discovery Target</label>
              <input type="number" value={form.monthlyDiscoveryTarget} onChange={(e) => setForm({ ...form, monthlyDiscoveryTarget: Number(e.target.value) })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono" />
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.businessHoursOnly} onChange={(e) => setForm({ ...form, businessHoursOnly: e.target.checked })} /> Restrict simulated outreach to CET business hours</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.autoRequireComplianceReview} onChange={(e) => setForm({ ...form, autoRequireComplianceReview: e.target.checked })} /> Require Compliance Review before launching new country campaigns</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.notifyOnPositiveReply} onChange={(e) => setForm({ ...form, notifyOnPositiveReply: e.target.checked })} /> Notify team immediately on positive AI Inbox classification</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={form.notifyOnRegistration} onChange={(e) => setForm({ ...form, notifyOnRegistration: e.target.checked })} /> Notify team on simulated registration completion webhook</label>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setResetModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#C85858]/40 text-[#C85858] hover:bg-[#C85858]/10 text-xs font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-semibold"
          >
            <Save className="w-3.5 h-3.5 text-[#CBAA60]" />
            <span>Save Settings</span>
          </button>
        </div>
      </form>

      {resetModal && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-md w-full p-6 shadow-xl">
            <h3 className="font-serif text-xl font-semibold text-[#243A40]">Reset All Demonstration Data?</h3>
            <p className="text-xs text-[#647B80] mt-2 leading-relaxed">
              This will restore the initial 150 pharmacies, 27 EU country datasets, campaigns, inbox threads, and audit logs to their original demonstration state.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setResetModal(false)} className="px-4 py-2 text-xs border border-[#DEE7E4] rounded-lg">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  setResetModal(false);
                }}
                className="px-4 py-2 text-xs font-semibold bg-[#C85858] text-white rounded-lg"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
