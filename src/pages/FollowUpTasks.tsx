import React, { useState } from 'react';
import { Kanban, Table2, Calendar as CalendarIcon, Plus, Sparkles, CheckCircle2, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FollowUpTask, TaskCategory } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const FollowUpTasks: React.FC = () => {
  const { tasks, pharmacies, addTask, updateTask, deleteTask, addToast } = useApp();
  const [view, setView] = useState<'kanban' | 'table' | 'calendar'>('kanban');
  const [modalOpen, setModalOpen] = useState(false);

  const [newTask, setNewTask] = useState({
    title: '',
    category: 'Interested pharmacy follow-up' as TaskCategory,
    priority: 'High' as FollowUpTask['priority'],
    dueDate: '2026-11-30',
    assignee: 'Clara Hofer',
    pharmacyId: pharmacies[0]?.id || '',
    notes: '',
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const ph = pharmacies.find((p) => p.id === newTask.pharmacyId) || pharmacies[0];
    addTask({
      id: `TSK-${String(tasks.length + 1).padStart(3, '0')}`,
      title: newTask.title || `${newTask.category} — ${ph.name}`,
      category: newTask.category,
      priority: newTask.priority,
      status: 'To Do',
      dueDate: newTask.dueDate,
      assignee: newTask.assignee,
      pharmacyId: ph.id,
      pharmacyName: ph.name,
      notes: newTask.notes || 'Created manually in follow-up workspace.',
    });
    setModalOpen(false);
    setNewTask({ ...newTask, title: '', notes: '' });
  };

  const generateAiSuggestions = () => {
    const interested = pharmacies.find((p) => p.outreachStatus === 'Interested');
    if (!interested) return;
    addTask({
      id: `TSK-AI-${Date.now().toString().slice(-4)}`,
      title: `AI Suggested: Follow up on registration with ${interested.name}`,
      category: 'Registration reminder',
      priority: 'High',
      status: 'To Do',
      dueDate: '2026-11-30',
      assignee: interested.assignedOwner,
      pharmacyId: interested.id,
      pharmacyName: interested.name,
      notes: 'Generated automatically from recent positive AI Inbox classification.',
    });
    addToast('AI Follow-up Task Generated', interested.name, 'success');
  };

  const columns: FollowUpTask['status'][] = ['To Do', 'In Progress', 'Waiting', 'Completed'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">Partner Acquisition &amp; Verification Tasks</p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Follow-up &amp; Task Management
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center p-1 bg-white border border-[#DEE7E4] rounded-lg">
            {[
              { id: 'kanban', label: 'Kanban', icon: Kanban },
              { id: 'table', label: 'Table', icon: Table2 },
              { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setView(v.id as typeof view)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium ${
                    view === v.id ? 'bg-[#2C5058] text-white' : 'text-[#647B80]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{v.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={generateAiSuggestions}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#CBAA60]/60 bg-[#CBAA60]/12 text-xs font-semibold text-[#8C6D24]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Suggest Task</span>
          </button>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5 text-[#CBAA60]" />
            <span>New Task</span>
          </button>
        </div>
      </div>

      {view === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {columns.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col);
            return (
              <div key={col} className="bg-[#EDF3F1]/75 border border-[#DEE7E4] rounded-xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-semibold text-[#243A40]">{col}</span>
                  <span className="font-mono text-xs text-[#2C5058]">{colTasks.length}</span>
                </div>
                <div className="space-y-2.5">
                  {colTasks.map((task) => (
                    <div key={task.id} className="bg-white border border-[#DEE7E4] rounded-lg p-3 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-[#243A40]">{task.title}</span>
                        <StatusBadge
                          label={task.priority}
                          tone={task.priority === 'High' ? 'error' : task.priority === 'Medium' ? 'warning' : 'neutral'}
                          showIcon={false}
                        />
                      </div>
                      <div className="text-[11px] text-[#647B80]">
                        {task.category} · Due <span className="font-mono">{task.dueDate}</span>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#DEE7E4] text-[11px]">
                        <span className="text-[#647B80]">{task.assignee}</span>
                        <div className="flex items-center gap-1">
                          {task.status !== 'Completed' && (
                            <button
                              type="button"
                              onClick={() => updateTask(task.id, { status: 'Completed' })}
                              className="text-[#27866D] hover:underline font-medium"
                            >
                              Complete
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => deleteTask(task.id)}
                            className="p-1 text-[#C85858]"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {view === 'table' && (
        <div className="bg-white border border-[#DEE7E4] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                  <th className="py-3 px-3 font-semibold">Task</th>
                  <th className="py-3 px-3 font-semibold">Category</th>
                  <th className="py-3 px-3 font-semibold">Pharmacy</th>
                  <th className="py-3 px-3 font-semibold">Assignee</th>
                  <th className="py-3 px-3 font-semibold">Due Date</th>
                  <th className="py-3 px-3 font-semibold">Status</th>
                  <th className="py-3 px-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DEE7E4]">
                {tasks.map((t) => (
                  <tr key={t.id} className="hover:bg-[#EDF3F1]/40">
                    <td className="py-2.5 px-3 font-semibold text-[#243A40]">{t.title}</td>
                    <td className="py-2.5 px-3 text-[#647B80]">{t.category}</td>
                    <td className="py-2.5 px-3">{t.pharmacyName}</td>
                    <td className="py-2.5 px-3">{t.assignee}</td>
                    <td className="py-2.5 px-3">
                      <input
                        type="date"
                        value={t.dueDate}
                        onChange={(e) => updateTask(t.id, { dueDate: e.target.value })}
                        className="px-2 py-1 border border-[#DEE7E4] rounded font-mono text-[11px]"
                      />
                    </td>
                    <td className="py-2.5 px-3">
                      <StatusBadge label={t.status} tone={getToneForStatus(t.status)} />
                    </td>
                    <td className="py-2.5 px-3 text-right space-x-1">
                      <button onClick={() => updateTask(t.id, { status: 'Completed' })} className="p-1 text-[#27866D]"><CheckCircle2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => deleteTask(t.id)} className="p-1 text-[#C85858]"><Trash2 className="w-3.5 h-3.5" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {view === 'calendar' && (
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {['2026-11-28', '2026-11-29', '2026-11-30'].map((day) => {
              const dayTasks = tasks.filter((t) => t.dueDate === day);
              return (
                <div key={day} className="border border-[#DEE7E4] rounded-xl p-4 space-y-2.5">
                  <div className="font-mono text-xs font-semibold text-[#2C5058] border-b border-[#DEE7E4] pb-2">
                    {day} ({dayTasks.length} tasks)
                  </div>
                  {dayTasks.map((t) => (
                    <div key={t.id} className="p-2.5 rounded-lg bg-[#EDF3F1]/60 border border-[#DEE7E4] text-xs">
                      <div className="font-semibold text-[#243A40]">{t.title}</div>
                      <div className="text-[11px] text-[#647B80] mt-0.5">{t.assignee} · {t.status}</div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="bg-white border border-[#DEE7E4] rounded-xl max-w-md w-full p-6 shadow-xl space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#243A40]">Create Follow-up Task</h3>
              <button type="button" onClick={() => setModalOpen(false)} className="p-1 text-[#647B80]"><X className="w-4 h-4" /></button>
            </div>
            <div>
              <label className="block font-medium mb-1">Task Title</label>
              <input value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} placeholder="e.g. Confirm license document upload" className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-medium mb-1">Category</label>
                <select value={newTask.category} onChange={(e) => setNewTask({ ...newTask, category: e.target.value as TaskCategory })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white">
                  <option>Interested pharmacy follow-up</option>
                  <option>Registration reminder</option>
                  <option>Business verification</option>
                  <option>Compliance review</option>
                  <option>Email response</option>
                  <option>Onboarding assistance</option>
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Due Date</label>
                <input type="date" value={newTask.dueDate} onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg" />
              </div>
            </div>
            <div>
              <label className="block font-medium mb-1">Pharmacy</label>
              <select value={newTask.pharmacyId} onChange={(e) => setNewTask({ ...newTask, pharmacyId: e.target.value })} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white">
                {pharmacies.slice(0, 30).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-[#DEE7E4] rounded-lg">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-[#2C5058] text-white font-semibold rounded-lg">Create Task</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
