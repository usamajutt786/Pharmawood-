import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  MessageSquare,
  Send,
  ShieldAlert,
  BookOpen,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { KnowledgeArticle } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const OnboardingPage: React.FC = () => {
  const {
    onboardingCases,
    knowledgeBase,
    toggleOnboardingStep,
    addOnboardingChatMessage,
    escalateOnboardingCase,
    addKnowledgeArticle,
    updateKnowledgeArticle,
    deleteKnowledgeArticle,
    addToast,
  } = useApp();

  const [tab, setTab] = useState<'assistant' | 'kb'>('assistant');
  const [selectedCaseId, setSelectedCaseId] = useState(onboardingCases[0]?.id || '');
  const [chatInput, setChatInput] = useState('');

  // Knowledge Base state
  const [kbSearch, setKbSearch] = useState('');
  const [kbCat, setKbCat] = useState('ALL');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<KnowledgeArticle['category']>('Frequently Asked Questions');
  const [newContent, setNewContent] = useState('');

  const activeCase = onboardingCases.find((o) => o.id === selectedCaseId) || onboardingCases[0];

  const handleChatSend = (questionText?: string) => {
    const q = (questionText ?? chatInput).trim();
    if (!q || !activeCase) return;
    addOnboardingChatMessage(activeCase.id, 'pharmacy', q);
    if (!questionText) setChatInput('');

    const lower = q.toLowerCase();
    const needsEscalation =
      lower.includes('license') ||
      lower.includes('legal') ||
      lower.includes('gdp') ||
      lower.includes('regulatory') ||
      lower.includes('narcotic') ||
      lower.includes('eligible');

    setTimeout(() => {
      if (needsEscalation) {
        escalateOnboardingCase(activeCase.id);
        addOnboardingChatMessage(
          activeCase.id,
          'specialist',
          'Human Escalation Triggered: Questions regarding pharmaceutical trade licensing, GDP rules, or national eligibility require specialist compliance review and cannot be approved autonomously by the AI assistant. A Pharmawood Compliance Reviewer has been notified.'
        );
      } else {
        const approvedArticles = knowledgeBase.filter((k) => k.status === 'Approved');
        const matched =
          approvedArticles.find(
            (k) =>
              lower.includes(k.category.toLowerCase()) ||
              (lower.includes('medsupply') && k.category === 'MedSupply') ||
              (lower.includes('stock') && k.category === 'Available Stock') ||
              (lower.includes('sourc') && k.category === 'Medicine Sourcing') ||
              (lower.includes('register') && k.category === 'Pharmacy Registration') ||
              (lower.includes('contact') && k.category === 'Contact and Support')
          ) || approvedArticles[0];

        addOnboardingChatMessage(
          activeCase.id,
          'ai',
          `[Grounded in Approved KB: "${matched?.title}"] ${matched?.content || 'Please contact onboarding@pharmawood.example for assistance.'}`
        );
      }
    }, 250);
  };

  const quickQuestions = [
    'What is Pharmawood?',
    'How does medicine sourcing work?',
    'How can my pharmacy offer available stock?',
    'What is MedSupply?',
    'Can you approve our cross-border licensing eligibility?',
  ];

  const filteredKb = knowledgeBase.filter((k) => {
    if (kbCat !== 'ALL' && k.category !== kbCat) return false;
    if (kbSearch.trim() && !k.title.toLowerCase().includes(kbSearch.toLowerCase()) && !k.content.toLowerCase().includes(kbSearch.toLowerCase())) {
      return false;
    }
    return true;
  });

  const handleAddKb = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    addKnowledgeArticle({
      id: `KB-${String(knowledgeBase.length + 1).padStart(2, '0')}`,
      title: newTitle.trim(),
      category: newCategory,
      status: 'Draft',
      language: 'English',
      summary: newContent.trim().slice(0, 90),
      content: newContent.trim(),
      lastUpdated: new Date().toISOString().slice(0, 10),
    });
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            AI-Assisted Onboarding · Grounded in Approved Knowledge Base Only
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Pharmacy Onboarding &amp; Knowledge Base
          </h1>
        </div>

        <div className="flex items-center p-1 bg-white border border-[#DEE7E4] rounded-lg">
          <button
            type="button"
            onClick={() => setTab('assistant')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold ${
              tab === 'assistant' ? 'bg-[#2C5058] text-white' : 'text-[#647B80]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Onboarding Assistant ({onboardingCases.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('kb')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold ${
              tab === 'kb' ? 'bg-[#2C5058] text-white' : 'text-[#647B80]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Knowledge Base ({knowledgeBase.length})</span>
          </button>
        </div>
      </div>

      {tab === 'assistant' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Case List */}
          <div className="lg:col-span-3 bg-white border border-[#DEE7E4] rounded-xl divide-y divide-[#DEE7E4] max-h-[640px] overflow-y-auto">
            {onboardingCases.map((c) => {
              const done = c.steps.filter((s) => s.completed).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCaseId(c.id)}
                  className={`w-full text-left p-3.5 hover:bg-[#EDF3F1]/45 ${
                    activeCase?.id === c.id ? 'bg-[#EDF3F1]/80' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#243A40] truncate">{c.pharmacyName}</span>
                    <span className="font-mono text-[11px] text-[#2C5058] shrink-0">{done}/10</span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px] text-[#647B80]">
                    <span>{c.country}</span>
                    <StatusBadge label={c.status} tone={getToneForStatus(c.status)} showIcon={false} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* 10-Step Checklist */}
          {activeCase && (
            <div className="lg:col-span-4 bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-2 border-b border-[#DEE7E4] pb-3">
                <div>
                  <h2 className="text-sm font-semibold text-[#243A40]">{activeCase.pharmacyName}</h2>
                  <p className="text-[11px] text-[#647B80]">Owner: {activeCase.assignedOwner}</p>
                </div>
                <StatusBadge label={activeCase.status} tone={getToneForStatus(activeCase.status)} />
              </div>

              <div className="space-y-2">
                {activeCase.steps.map((step) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => toggleOnboardingStep(activeCase.id, step.id)}
                    className="w-full text-left flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#EDF3F1]/60 text-xs"
                  >
                    {step.completed ? (
                      <CheckSquare className="w-4 h-4 text-[#27866D] shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-[#9AB0A9] shrink-0" />
                    )}
                    <span className={step.completed ? 'text-[#243A40] font-medium' : 'text-[#647B80]'}>
                      {step.label}
                    </span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => escalateOnboardingCase(activeCase.id)}
                className="w-full py-2 px-3 rounded-lg border border-[#D99C35]/40 bg-[#D99C35]/10 text-[#8C6D24] text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Escalate Eligibility / Licensing to Specialist</span>
              </button>
            </div>
          )}

          {/* Grounded AI Onboarding Chat */}
          {activeCase && (
            <div className="lg:col-span-5 bg-white border border-[#DEE7E4] rounded-xl flex flex-col max-h-[640px]">
              <div className="p-4 border-b border-[#DEE7E4]">
                <h2 className="text-sm font-semibold text-[#243A40]">AI Onboarding Chat Simulator</h2>
                <p className="text-[11px] text-[#647B80]">
                  Uses approved Knowledge Base content only. Never approves trade eligibility autonomously.
                </p>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#EDF3F1]/30">
                {activeCase.chatTranscript.map((m) => (
                  <div
                    key={m.id}
                    className={`p-3 rounded-lg text-xs border ${
                      m.sender === 'pharmacy'
                        ? 'bg-white border-[#DEE7E4] mr-6'
                        : m.sender === 'specialist'
                        ? 'bg-[#CBAA60]/15 border-[#CBAA60]/40 ml-4'
                        : 'bg-[#2C5058] text-white border-[#2C5058] ml-6'
                    }`}
                  >
                    <div className="flex justify-between text-[10.5px] opacity-75 mb-1">
                      <span className="font-semibold uppercase">{m.sender === 'ai' ? 'Pharmawood AI Assistant' : m.sender}</span>
                      <span className="font-mono">{m.timestamp}</span>
                    </div>
                    <p className="leading-relaxed">{m.text}</p>
                  </div>
                ))}
              </div>

              <div className="p-3 border-t border-[#DEE7E4] space-y-2">
                <div className="flex flex-wrap gap-1">
                  {quickQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleChatSend(q)}
                      className="px-2 py-1 rounded bg-[#EDF3F1] hover:bg-[#D5E4DF] text-[11px] text-[#243A40]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleChatSend();
                  }}
                  className="flex gap-2"
                >
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Simulate a pharmacy onboarding question..."
                    className="flex-1 px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Knowledge Base Tab */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white border border-[#DEE7E4] rounded-xl p-4 flex flex-wrap items-center gap-2.5">
              <input
                value={kbSearch}
                onChange={(e) => setKbSearch(e.target.value)}
                placeholder="Search Knowledge Base..."
                className="flex-1 min-w-[200px] px-3 py-1.5 text-xs border border-[#DEE7E4] rounded-lg"
              />
              <select
                value={kbCat}
                onChange={(e) => setKbCat(e.target.value)}
                className="px-3 py-1.5 text-xs border border-[#DEE7E4] rounded-lg bg-white"
              >
                <option value="ALL">All Categories</option>
                <option value="About Pharmawood">About Pharmawood</option>
                <option value="Pharmacy Registration">Pharmacy Registration</option>
                <option value="Platform Features">Platform Features</option>
                <option value="Medicine Sourcing">Medicine Sourcing</option>
                <option value="Available Stock">Available Stock</option>
                <option value="MedSupply">MedSupply</option>
                <option value="Frequently Asked Questions">Frequently Asked Questions</option>
                <option value="Compliance Information">Compliance Information</option>
                <option value="Contact and Support">Contact and Support</option>
              </select>
              <button
                type="button"
                onClick={() => addToast('Document Simulated', 'Simulated PDF guideline ingested as Draft article.', 'info')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DEE7E4] text-xs font-medium hover:bg-[#EDF3F1]"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Simulate Doc Upload</span>
              </button>
            </div>

            <div className="space-y-3">
              {filteredKb.map((art) => (
                <div key={art.id} className="bg-white border border-[#DEE7E4] rounded-xl p-4 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[11px] text-[#647B80]">{art.category} · {art.language} · Updated {art.lastUpdated}</div>
                      <h3 className="text-sm font-semibold text-[#243A40] mt-0.5">{art.title}</h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          updateKnowledgeArticle(art.id, { status: art.status === 'Approved' ? 'Draft' : 'Approved' })
                        }
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
                          art.status === 'Approved' ? 'bg-[#27866D]/15 text-[#27866D]' : 'bg-[#D99C35]/15 text-[#8C6D24]'
                        }`}
                      >
                        {art.status}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteKnowledgeArticle(art.id)}
                        className="p-1 text-[#C85858] hover:bg-[#C85858]/10 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-[#647B80] leading-relaxed">{art.content}</p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddKb} className="lg:col-span-4 bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-3 h-fit">
            <h3 className="text-sm font-semibold text-[#243A40]">Add Knowledge Article</h3>
            <p className="text-[11px] text-[#647B80]">New articles start as Draft until approved for AI assistant use.</p>
            <div>
              <label className="block text-xs font-medium mb-1">Title</label>
              <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg" required />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Category</label>
              <select value={newCategory} onChange={(e) => setNewCategory(e.target.value as KnowledgeArticle['category'])} className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white">
                <option value="About Pharmawood">About Pharmawood</option>
                <option value="Pharmacy Registration">Pharmacy Registration</option>
                <option value="Platform Features">Platform Features</option>
                <option value="Medicine Sourcing">Medicine Sourcing</option>
                <option value="Available Stock">Available Stock</option>
                <option value="MedSupply">MedSupply</option>
                <option value="Frequently Asked Questions">Frequently Asked Questions</option>
                <option value="Compliance Information">Compliance Information</option>
                <option value="Contact and Support">Contact and Support</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Approved Guidance Content</label>
              <textarea rows={5} value={newContent} onChange={(e) => setNewContent(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg" required />
            </div>
            <button type="submit" className="w-full py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold flex items-center justify-center gap-1.5">
              <Plus className="w-3.5 h-3.5" />
              <span>Save Draft Article</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
