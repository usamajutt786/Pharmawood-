import React, { useState } from 'react';
import { ClipboardList, Bell, Search, CheckCheck, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const AuditLogsPage: React.FC = () => {
  const {
    auditLogs,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    navigate,
  } = useApp();

  const [tab, setTab] = useState<'audit' | 'notifications'>('audit');
  const [query, setQuery] = useState('');
  const [resultFilter, setResultFilter] = useState('ALL');

  const filteredLogs = auditLogs.filter((l) => {
    if (resultFilter !== 'ALL' && l.result !== resultFilter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        l.actor.toLowerCase().includes(q) ||
        l.action.toLowerCase().includes(q) ||
        l.entity.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">Centralized Governance · User &amp; AI Agent Activity Ledger</p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Activity, Audit Logs &amp; Notifications
          </h1>
        </div>
        <div className="flex items-center p-1 bg-white border border-[#DEE7E4] rounded-lg">
          <button
            type="button"
            onClick={() => setTab('audit')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold ${
              tab === 'audit' ? 'bg-[#2C5058] text-white' : 'text-[#647B80]'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Audit Logs ({auditLogs.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('notifications')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold ${
              tab === 'notifications' ? 'bg-[#2C5058] text-white' : 'text-[#647B80]'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Notifications ({notifications.length})</span>
          </button>
        </div>
      </div>

      {tab === 'audit' ? (
        <div className="space-y-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl p-4 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-3.5 h-3.5 text-[#647B80] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search actor, action, or entity..."
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-[#DEE7E4] rounded-lg"
              />
            </div>
            <select
              value={resultFilter}
              onChange={(e) => setResultFilter(e.target.value)}
              className="px-3 py-1.5 text-xs border border-[#DEE7E4] rounded-lg bg-white"
            >
              <option value="ALL">All Results</option>
              <option value="Success">Success</option>
              <option value="Warning">Warning</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>

          <div className="bg-white border border-[#DEE7E4] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                    <th className="py-3 px-3 font-semibold">Timestamp</th>
                    <th className="py-3 px-3 font-semibold">User / Agent</th>
                    <th className="py-3 px-3 font-semibold">Action Performed</th>
                    <th className="py-3 px-3 font-semibold">Entity</th>
                    <th className="py-3 px-3 font-semibold">Previous → Updated</th>
                    <th className="py-3 px-3 font-semibold">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DEE7E4]">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#EDF3F1]/40">
                      <td className="py-2.5 px-3 font-mono text-[#647B80] whitespace-nowrap">{log.timestamp}</td>
                      <td className="py-2.5 px-3 font-semibold text-[#243A40] whitespace-nowrap">{log.actor}</td>
                      <td className="py-2.5 px-3 text-[#243A40]">{log.action}</td>
                      <td className="py-2.5 px-3 font-mono text-[#2C5058]">{log.entity}</td>
                      <td className="py-2.5 px-3 text-[#647B80] whitespace-nowrap">
                        {log.previousStatus} → <strong className="text-[#243A40]">{log.updatedStatus}</strong>
                      </td>
                      <td className="py-2.5 px-3">
                        <StatusBadge label={log.result} tone={getToneForStatus(log.result)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-[#DEE7E4]">
            <h2 className="text-sm font-semibold text-[#243A40]">All System Notifications</h2>
            <button onClick={markAllNotificationsRead} className="inline-flex items-center gap-1 text-xs font-medium text-[#2C5058] hover:underline">
              <CheckCheck className="w-3.5 h-3.5" /> Mark all as read
            </button>
          </div>
          <div className="divide-y divide-[#DEE7E4]">
            {notifications.map((n) => (
              <div key={n.id} className="py-3 flex items-start justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    markNotificationRead(n.id);
                    navigate(n.targetSection);
                  }}
                  className="text-left flex-1 min-w-0"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#243A40]">{n.title}</span>
                    {!n.read && <span className="text-[10.5px] font-semibold text-[#2C5058]">Unread</span>}
                    <span className="text-[11px] text-[#647B80]">· {n.timestamp}</span>
                  </div>
                  <p className="text-xs text-[#647B80] mt-0.5">{n.message}</p>
                </button>
                <button onClick={() => deleteNotification(n.id)} className="p-1.5 text-[#647B80] hover:text-[#C85858]">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
