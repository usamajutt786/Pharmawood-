import React, { useState } from 'react';
import { Users, Plus, Trash2, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types/pharmawood';
import { StatusBadge } from '../components/StatusBadge';

export const TeamManagement: React.FC = () => {
  const { team, addTeamMember, updateTeamMember, removeTeamMember, currentRole, switchRole } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'Campaign Manager' as UserRole });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    addTeamMember({
      id: `USR-${String(team.length + 1).padStart(2, '0')}`,
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      status: 'Active',
      assignedCampaigns: 0,
      assignedTasks: 0,
      lastActive: 'Just added',
    });
    setModalOpen(false);
    setForm({ name: '', email: '', role: 'Campaign Manager' });
  };

  const permissionMatrix = [
    { capability: 'Discovery & Database Management', admin: true, mgr: true, comp: false, analyst: false },
    { capability: 'Create & Launch Campaigns', admin: true, mgr: true, comp: false, analyst: false },
    { capability: 'Approve EU Country Policies & Suppression', admin: true, mgr: false, comp: true, analyst: false },
    { capability: 'AI Agent Prompt & Limit Config', admin: true, mgr: false, comp: false, analyst: false },
    { capability: 'Emergency Pause Automation', admin: true, mgr: true, comp: true, analyst: false },
    { capability: 'Analytics, Planning & Report Exports', admin: true, mgr: true, comp: true, analyst: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            Simulated Frontend Access Control · Active Role: {currentRole}
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Team Management &amp; Permissions
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold"
        >
          <Plus className="w-3.5 h-3.5 text-[#CBAA60]" />
          <span>Add Team Member</span>
        </button>
      </div>

      {/* Team Table */}
      <div className="bg-white border border-[#DEE7E4] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                <th className="py-3 px-4 font-semibold">Member</th>
                <th className="py-3 px-4 font-semibold">Role</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold text-right">Campaigns</th>
                <th className="py-3 px-4 font-semibold text-right">Tasks</th>
                <th className="py-3 px-4 font-semibold">Last Active</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DEE7E4]">
              {team.map((m) => (
                <tr key={m.id} className="hover:bg-[#EDF3F1]/40">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {m.avatar ? (
                        <img src={m.avatar} alt={m.name} referrerPolicy="no-referrer" className="w-8 h-8 rounded-lg object-cover shrink-0" />
                      ) : (
                        <div className="w-8 h-8 rounded-lg bg-[#2C5058] text-white font-semibold flex items-center justify-center shrink-0">
                          {m.name.split(' ').map((x) => x[0]).join('').slice(0, 2)}
                        </div>
                      )}
                      <div>
                        <div className="font-semibold text-[#243A40]">{m.name}</div>
                        <div className="font-mono text-[11px] text-[#647B80]">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={m.role}
                      onChange={(e) => updateTeamMember(m.id, { role: e.target.value as UserRole })}
                      className="px-2.5 py-1 border border-[#DEE7E4] rounded bg-white text-xs"
                    >
                      <option value="Administrator">Administrator</option>
                      <option value="Campaign Manager">Campaign Manager</option>
                      <option value="Compliance Reviewer">Compliance Reviewer</option>
                      <option value="Analyst">Analyst</option>
                    </select>
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge label={m.status} tone={m.status === 'Active' ? 'success' : 'neutral'} />
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">{m.assignedCampaigns}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">{m.assignedTasks}</td>
                  <td className="py-3 px-4 text-[#647B80]">{m.lastActive}</td>
                  <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                    <button
                      type="button"
                      onClick={() => switchRole(m.role)}
                      className="text-[#2C5058] hover:underline font-medium"
                    >
                      Simulate Role
                    </button>
                    <button
                      type="button"
                      onClick={() => updateTeamMember(m.id, { status: m.status === 'Active' ? 'Inactive' : 'Active' })}
                      className="text-[#647B80] hover:text-[#243A40]"
                    >
                      {m.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                    {team.length > 1 && (
                      <button onClick={() => removeTeamMember(m.id)} className="p-1 text-[#C85858]">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Permission Matrix */}
      <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
        <h2 className="text-sm font-semibold text-[#243A40] mb-3 flex items-center gap-2">
          <Users className="w-4 h-4 text-[#2C5058]" />
          <span>Simulated Role Permission Matrix</span>
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#DEE7E4] text-[#647B80]">
                <th className="py-2.5 pr-4 font-semibold">Workspace Capability</th>
                <th className="py-2.5 px-4 font-semibold text-center">Administrator</th>
                <th className="py-2.5 px-4 font-semibold text-center">Campaign Manager</th>
                <th className="py-2.5 px-4 font-semibold text-center">Compliance Reviewer</th>
                <th className="py-2.5 px-4 font-semibold text-center">Analyst</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DEE7E4]">
              {permissionMatrix.map((row) => (
                <tr key={row.capability}>
                  <td className="py-2.5 pr-4 font-medium text-[#243A40]">{row.capability}</td>
                  {[row.admin, row.mgr, row.comp, row.analyst].map((allowed, i) => (
                    <td key={i} className="py-2.5 px-4 text-center">
                      {allowed ? (
                        <Check className="w-4 h-4 text-[#27866D] mx-auto" />
                      ) : (
                        <span className="text-[#9AB0A9]">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="bg-white border border-[#DEE7E4] rounded-xl max-w-md w-full p-6 shadow-xl space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#243A40]">Add Demonstration Team Member</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-[#647B80]"><X className="w-4 h-4" /></button>
            </div>
            <div>
              <label className="block font-medium mb-1">Full Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
            </div>
            <div>
              <label className="block font-medium mb-1">Work Email</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg font-mono" />
            </div>
            <div>
              <label className="block font-medium mb-1">Role</label>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white">
                <option value="Administrator">Administrator</option>
                <option value="Campaign Manager">Campaign Manager</option>
                <option value="Compliance Reviewer">Compliance Reviewer</option>
                <option value="Analyst">Analyst</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-[#DEE7E4] rounded-lg">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-[#2C5058] text-white font-semibold rounded-lg">Add Member</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
