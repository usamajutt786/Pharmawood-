import React, { useState } from 'react';
import { GitBranch, Plus, ArrowDown, Pause, Play, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SequenceNode } from '../types/pharmawood';
import { StatusBadge } from '../components/StatusBadge';

export const SequenceBuilder: React.FC = () => {
  const { sequences, updateSequence, addToast } = useApp();
  const [selectedId, setSelectedId] = useState(sequences[0]?.id || 'SEQ-01');
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);

  const seq = sequences.find((s) => s.id === selectedId) || sequences[0];

  const addNode = () => {
    const newNode: SequenceNode = {
      id: `N-${Date.now().toString().slice(-4)}`,
      stepNumber: seq.nodes.length + 1,
      type: 'task',
      title: 'Follow-up Specialist Review',
      detail: 'Verify engagement or registration readiness before next step.',
      branch: 'No Response',
    };
    updateSequence(seq.id, { nodes: [...seq.nodes, newNode] });
    addToast('Sequence Step Added', newNode.title, 'success');
  };

  const updateNode = (nodeId: string, patch: Partial<SequenceNode>) => {
    updateSequence(seq.id, {
      nodes: seq.nodes.map((n) => (n.id === nodeId ? { ...n, ...patch } : n)),
    });
  };

  const removeNode = (nodeId: string) => {
    updateSequence(seq.id, {
      nodes: seq.nodes
        .filter((n) => n.id !== nodeId)
        .map((n, i) => ({ ...n, stepNumber: i + 1 })),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">Conditional Multi-Step Workflows · Auto-Halt on Unsubscribe or Registration</p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Outreach Sequence Builder
          </h1>
        </div>
        <button
          type="button"
          onClick={addNode}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold"
        >
          <Plus className="w-3.5 h-3.5 text-[#CBAA60]" />
          <span>Add Sequence Step</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Sequence List */}
        <div className="lg:col-span-4 space-y-2.5">
          {sequences.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedId(s.id)}
              className={`w-full text-left p-4 rounded-xl border transition-colors ${
                s.id === seq.id ? 'bg-white border-[#2C5058] shadow-sm' : 'bg-white/70 border-[#DEE7E4] hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#243A40] truncate">{s.name}</span>
                <StatusBadge label={s.active ? 'Active' : 'Paused'} tone={s.active ? 'success' : 'warning'} showIcon={false} />
              </div>
              <div className="text-[11px] text-[#647B80] mt-1">
                {s.targetMarket} · {s.enrolledCount} enrolled · {s.completionRate}% completion
              </div>
            </button>
          ))}
        </div>

        {/* Visual Sequence Canvas */}
        <div className="lg:col-span-8 bg-white border border-[#DEE7E4] rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DEE7E4]">
            <div>
              <h2 className="text-base font-semibold text-[#243A40] flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-[#2C5058]" />
                <span>{seq.name}</span>
              </h2>
              <p className="text-xs text-[#647B80] mt-0.5">{seq.targetMarket}</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={seq.mode}
                onChange={(e) => updateSequence(seq.id, { mode: e.target.value as typeof seq.mode })}
                className="px-2.5 py-1.5 text-xs border border-[#DEE7E4] rounded-lg bg-white"
              >
                <option value="Simulated Automated (Eligible Only)">Simulated Automated (Eligible Only)</option>
                <option value="Manual Approval">Manual Approval</option>
              </select>
              <button
                type="button"
                onClick={() => updateSequence(seq.id, { active: !seq.active })}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DEE7E4] text-xs font-medium"
              >
                {seq.active ? <Pause className="w-3.5 h-3.5 text-[#D99C35]" /> : <Play className="w-3.5 h-3.5 text-[#27866D]" />}
                <span>{seq.active ? 'Pause' : 'Activate'}</span>
              </button>
            </div>
          </div>

          <div className="max-w-xl mx-auto space-y-2">
            {seq.nodes.map((node, idx) => (
              <React.Fragment key={node.id}>
                <div className="p-4 rounded-xl border border-[#DEE7E4] bg-[#EDF3F1]/40 hover:border-[#466B73] transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 text-[11px] text-[#647B80]">
                        <span className="font-mono font-semibold text-[#2C5058]">STEP {node.stepNumber}</span>
                        <span>·</span>
                        <span className="capitalize">{node.type}</span>
                        {node.branch && (
                          <>
                            <span>·</span>
                            <span className="font-medium text-[#8C6D24]">Branch: {node.branch}</span>
                          </>
                        )}
                      </div>
                      {editingNodeId === node.id ? (
                        <div className="mt-2 space-y-2 text-xs">
                          <input
                            value={node.title}
                            onChange={(e) => updateNode(node.id, { title: e.target.value })}
                            className="w-full px-2.5 py-1.5 border border-[#DEE7E4] rounded bg-white font-semibold"
                          />
                          <input
                            value={node.detail}
                            onChange={(e) => updateNode(node.id, { detail: e.target.value })}
                            className="w-full px-2.5 py-1.5 border border-[#DEE7E4] rounded bg-white"
                          />
                          <div className="flex items-center gap-2">
                            <select
                              value={node.branch || 'All'}
                              onChange={(e) => updateNode(node.id, { branch: e.target.value as SequenceNode['branch'] })}
                              className="px-2 py-1 border border-[#DEE7E4] rounded bg-white"
                            >
                              <option value="All">All</option>
                              <option value="Positive Response">Positive Response</option>
                              <option value="No Response">No Response</option>
                              <option value="Negative / Unsubscribe">Negative / Unsubscribe</option>
                              <option value="Registered">Registered</option>
                              <option value="Bounced">Bounced</option>
                            </select>
                            {node.type === 'wait' && (
                              <input
                                type="number"
                                min={1}
                                max={30}
                                value={node.waitDays || 3}
                                onChange={(e) => updateNode(node.id, { waitDays: Number(e.target.value) })}
                                className="w-20 px-2 py-1 border border-[#DEE7E4] rounded bg-white font-mono"
                              />
                            )}
                            <button
                              type="button"
                              onClick={() => setEditingNodeId(null)}
                              className="px-2.5 py-1 rounded bg-[#2C5058] text-white font-medium"
                            >
                              Done
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="text-xs font-semibold text-[#243A40] mt-1">{node.title}</div>
                          <p className="text-xs text-[#647B80] mt-0.5">{node.detail}</p>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setEditingNodeId(editingNodeId === node.id ? null : node.id)}
                        className="text-[11px] font-medium text-[#2C5058] hover:underline px-2 py-1"
                      >
                        Edit
                      </button>
                      {seq.nodes.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeNode(node.id)}
                          className="p-1 text-[#C85858] hover:bg-[#C85858]/10 rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                {idx < seq.nodes.length - 1 && (
                  <div className="flex justify-center py-0.5">
                    <ArrowDown className="w-4 h-4 text-[#9AB0A9]" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
