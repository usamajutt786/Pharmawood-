import React, { useState } from 'react';
import {
  Send,
  Sparkles,
  CheckCircle2,
  UserPlus,
  Ban,
  FileCheck2,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { InboxFolder } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

const FOLDERS: InboxFolder[] = [
  'All Messages',
  'Interested',
  'Registration Requests',
  'Questions',
  'Follow-up Required',
  'Requires Human Review',
  'Not Interested',
  'Unsubscribe Requests',
  'Bounced Emails',
];

export const AIInbox: React.FC = () => {
  const {
    inbox,
    replyToConversation,
    updateConversation,
    convertConversationToLead,
    suppressFromConversation,
    createRegistrationInvite,
    navigate,
    addToast,
  } = useApp();

  const [folder, setFolder] = useState<InboxFolder>('All Messages');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(inbox[0]?.id || '');
  const [replyText, setReplyText] = useState('');
  const [noteText, setNoteText] = useState('');

  const filtered = inbox.filter((m) => {
    if (folder !== 'All Messages' && m.folder !== folder) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        m.pharmacyName.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.intent.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const active = inbox.find((m) => m.id === selectedId) || filtered[0];

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!active || !replyText.trim()) return;
    replyToConversation(active.id, replyText.trim());
    setReplyText('');
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium text-[#647B80]">
          AI Intent Classification · Sentiment Analysis · German &amp; English Pharmacy Replies
        </p>
        <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
          AI Inbox &amp; Response Management
        </h1>
      </div>

      <div className="bg-white border border-[#DEE7E4] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        {/* Column 1: Folders */}
        <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#DEE7E4] p-3 bg-[#EDF3F1]/40 space-y-1">
          <div className="relative mb-2.5">
            <Search className="w-3.5 h-3.5 text-[#647B80] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter inbox..."
              className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-white border border-[#DEE7E4] rounded-lg"
            />
          </div>
          {FOLDERS.map((f) => {
            const count = f === 'All Messages' ? inbox.length : inbox.filter((m) => m.folder === f).length;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFolder(f)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  folder === f ? 'bg-[#2C5058] text-white' : 'text-[#243A40] hover:bg-[#EDF3F1]'
                }`}
              >
                <span className="truncate">{f}</span>
                <span className={`font-mono text-[11px] tabular-nums ${folder === f ? 'text-[#CBAA60]' : 'text-[#647B80]'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Column 2: Conversation List */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#DEE7E4] divide-y divide-[#DEE7E4] max-h-[680px] overflow-y-auto">
          {filtered.map((conv) => (
            <button
              key={conv.id}
              type="button"
              onClick={() => {
                setSelectedId(conv.id);
                updateConversation(conv.id, { unread: false });
              }}
              className={`w-full text-left p-3.5 hover:bg-[#EDF3F1]/45 transition-colors ${
                active?.id === conv.id ? 'bg-[#EDF3F1]/75' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs truncate ${conv.unread ? 'font-bold text-[#243A40]' : 'font-semibold text-[#243A40]'}`}>
                  {conv.pharmacyName}
                </span>
                <span className="font-mono text-[10.5px] text-[#647B80] shrink-0">{conv.lastActivity.slice(5, 16)}</span>
              </div>
              <div className="text-xs text-[#2C5058] font-medium truncate mt-0.5">{conv.subject}</div>
              <div className="flex items-center justify-between gap-2 mt-1.5 text-[11px] text-[#647B80]">
                <span className="truncate">{conv.folder} · {conv.language}</span>
                <StatusBadge label={conv.sentiment} tone={getToneForStatus(conv.sentiment)} showIcon={false} />
              </div>
            </button>
          ))}
        </div>

        {/* Column 3: Selected Thread & AI Analysis */}
        <div className="lg:col-span-5 flex flex-col max-h-[680px]">
          {active ? (
            <>
              <div className="p-4 border-b border-[#DEE7E4] space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-semibold text-[#243A40]">{active.pharmacyName}</h2>
                    <p className="text-[11px] text-[#647B80] font-mono">{active.contactEmail} · {active.country}</p>
                  </div>
                  <StatusBadge label={active.resolved ? 'Resolved' : active.folder} tone={active.resolved ? 'success' : 'info'} />
                </div>

                {/* AI Summary Box */}
                <div className="p-3 rounded-lg bg-[#EDF3F1]/70 border border-[#DEE7E4] text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#2C5058] flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-[#CBAA60]" />
                      AI Classification: {active.intent}
                    </span>
                    <span className="font-mono text-[11px] text-[#27866D]">
                      Score Impact: {active.recommendedScoreDelta >= 0 ? `+${active.recommendedScoreDelta}` : active.recommendedScoreDelta}
                    </span>
                  </div>
                  <p className="text-[#243A40]">{active.aiSummary}</p>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => convertConversationToLead(active.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#2C5058] text-white text-[11px] font-medium"
                  >
                    <UserPlus className="w-3 h-3" /> Convert to Qualified Lead
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      createRegistrationInvite(active.pharmacyId);
                      navigate('registrations');
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DEE7E4] text-[11px] font-medium text-[#243A40] hover:bg-[#EDF3F1]"
                  >
                    <FileCheck2 className="w-3 h-3 text-[#27866D]" /> Create Registration Task
                  </button>
                  <button
                    type="button"
                    onClick={() => updateConversation(active.id, { resolved: !active.resolved })}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DEE7E4] text-[11px] font-medium text-[#243A40]"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#27866D]" /> {active.resolved ? 'Reopen' : 'Mark Resolved'}
                  </button>
                  <button
                    type="button"
                    onClick={() => suppressFromConversation(active.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#C85858]/30 text-[11px] font-medium text-[#C85858]"
                  >
                    <Ban className="w-3 h-3" /> Suppress
                  </button>
                </div>
              </div>

              {/* Message Thread */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#EDF3F1]/25">
                {active.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded-lg border text-xs ${
                      msg.direction === 'inbound'
                        ? 'bg-white border-[#DEE7E4]'
                        : 'bg-[#2C5058]/8 border-[#2C5058]/20 ml-6'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#647B80] mb-1">
                      <span className="font-semibold text-[#243A40]">{msg.sender}</span>
                      <span className="font-mono">{msg.timestamp}</span>
                    </div>
                    <p className="whitespace-pre-wrap text-[#243A40] leading-relaxed">{msg.body}</p>
                  </div>
                ))}

                {active.internalNotes.length > 0 && (
                  <div className="p-2.5 rounded-lg bg-[#CBAA60]/12 border border-[#CBAA60]/30 text-[11px] text-[#243A40]">
                    <strong>Internal Note:</strong> {active.internalNotes[active.internalNotes.length - 1]}
                  </div>
                )}
              </div>

              {/* Reply Composer */}
              <form onSubmit={handleSendReply} className="p-3.5 border-t border-[#DEE7E4] space-y-2 bg-white">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setReplyText(active.suggestedReply)}
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#2C5058] hover:underline"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#CBAA60]" />
                    <span>Insert AI Suggested Reply ({active.language})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!noteText.trim()) {
                        const note = `Follow up scheduled by team (${new Date().toLocaleDateString()})`;
                        updateConversation(active.id, { internalNotes: [...active.internalNotes, note] });
                        addToast('Note Saved', 'Added internal note to thread.', 'info');
                      }
                    }}
                    className="text-[11px] text-[#647B80] hover:text-[#243A40]"
                  >
                    + Quick Internal Note
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write or insert AI-suggested reply (simulated)..."
                  className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg focus:outline-none focus:border-[#2C5058]"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-semibold"
                  >
                    <Send className="w-3.5 h-3.5 text-[#CBAA60]" />
                    <span>Send Simulated Reply</span>
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="p-8 text-center text-xs text-[#647B80]">Select a conversation to view details.</div>
          )}
        </div>
      </div>
    </div>
  );
};
