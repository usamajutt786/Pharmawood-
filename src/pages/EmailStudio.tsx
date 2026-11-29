import React, { useState, useMemo } from 'react';
import { Sparkles, Monitor, Smartphone, Save, RefreshCw, Languages } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const EmailStudio: React.FC = () => {
  const { pharmacies, templates, updateTemplate, addTemplate, addToast } = useApp();

  const [selectedTemplateId, setSelectedTemplateId] = useState(templates[0]?.id || 'TPL-01');
  const [selectedPharmacyId, setSelectedPharmacyId] = useState(pharmacies[0]?.id || '');
  const [tone, setTone] = useState('Formal European Healthcare B2B');
  const [contextNote, setContextNote] = useState('Focus on peer medicine shortage resolution and voluntary stock balancing without claiming guaranteed supply.');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');

  const currentTpl = templates.find((t) => t.id === selectedTemplateId) || templates[0];
  const currentPharmacy = pharmacies.find((p) => p.id === selectedPharmacyId) || pharmacies[0];

  const [subject, setSubject] = useState(currentTpl.subject);
  const [body, setBody] = useState(currentTpl.body);
  const [language, setLanguage] = useState<'German (Formal Sie)' | 'English'>(currentTpl.language);

  const selectTemplate = (id: string) => {
    setSelectedTemplateId(id);
    const tpl = templates.find((t) => t.id === id);
    if (tpl) {
      setSubject(tpl.subject);
      setBody(tpl.body);
      setLanguage(tpl.language);
    }
  };

  const handlePharmacyChange = (id: string) => {
    setSelectedPharmacyId(id);
    const ph = pharmacies.find((p) => p.id === id);
    if (ph) {
      const ruleLang = ph.countryCode === 'AT' || ph.countryCode === 'DE' ? 'German (Formal Sie)' : 'English';
      setLanguage(ruleLang);
    }
  };

  const renderMerged = (text: string) => {
    if (!currentPharmacy) return text;
    return text
      .replace(/\{\{pharmacy_name\}\}/g, currentPharmacy.name)
      .replace(/\{\{city\}\}/g, currentPharmacy.city)
      .replace(/\{\{country\}\}/g, currentPharmacy.country)
      .replace(/\{\{registration_link\}\}/g, `https://portal.pharmawood.example/register/${currentPharmacy.id.toLowerCase()}`);
  };

  const mergedSubject = useMemo(() => renderMerged(subject), [subject, currentPharmacy]);
  const mergedBody = useMemo(() => renderMerged(body), [body, currentPharmacy]);

  const runAiAction = (action: 'generate' | 'shorten' | 'formal' | 'subject' | 'de' | 'en' | 'followup') => {
    const isDe = action === 'de' || (action !== 'en' && language === 'German (Formal Sie)');
    if (action === 'de') {
      setLanguage('German (Formal Sie)');
      setSubject('B2B-Apothekennetzwerk Pharmawood: Beschaffung & Bestandsaustausch – {{pharmacy_name}}');
      setBody(`Sehr geehrte Damen und Herren der {{pharmacy_name}},

als österreichischer B2B-Marktplatz verbindet Pharmawood zugelassene Apotheken in {{country}}, um bei Lieferengpässen schneller reagieren und verfügbare Bestände sicher austauschen zu können.

Gerne laden wir {{pharmacy_name}} in {{city}} zur unverbindlichen Prüfung unseres Partnerportals ein: {{registration_link}}

Mit freundlichen Grüßen
Ihr Pharmawood Team`);
      addToast('Translated to Formal German (Sie)', 'Applied Austria/Germany communication standard.', 'success');
      return;
    }
    if (action === 'en') {
      setLanguage('English');
      setSubject('Pharmawood B2B Pharmacy Marketplace Invitation – {{pharmacy_name}}');
      setBody(`Dear {{pharmacy_name}} Team,

Pharmawood is an Austria-based B2B pharmaceutical marketplace connecting verified European pharmacies to resolve supply shortages and balance available inventory safely.

We invite {{pharmacy_name}} in {{city}} to review our verification and registration process: {{registration_link}}

Kind regards,
Pharmawood European Partner Team`);
      addToast('Translated to English', 'Applied EU standard English B2B tone.', 'success');
      return;
    }
    if (action === 'shorten') {
      setBody(
        isDe
          ? `Sehr geehrte Damen und Herren der {{pharmacy_name}},\n\nüber Pharmawood vernetzen sich zugelassene Apotheken in {{country}} direkt bei Lieferengpässen und Bestandsausgleich.\n\nRegistrierungszugang für {{city}}: {{registration_link}}\n\nMit freundlichen Grüßen\nPharmawood Team`
          : `Dear {{pharmacy_name}} Team,\n\nPharmawood connects licensed pharmacies across {{country}} to address medicine shortages and share available inventory safely.\n\nPortal link: {{registration_link}}\n\nKind regards,\nPharmawood Team`
      );
      addToast('Email Shortened', 'Condensed message while keeping personalization variables.', 'info');
      return;
    }
    if (action === 'subject') {
      setSubject(
        isDe
          ? 'Einladung für {{pharmacy_name}}: B2B-Unterstützung bei Arzneimittel-Engpässen'
          : 'Partner Invitation for {{pharmacy_name}}: European B2B Pharmacy Network'
      );
      addToast('Subject Improved', 'Updated subject line with clear B2B relevance.', 'success');
      return;
    }
    if (action === 'followup') {
      setSubject(isDe ? 'Kurze Rückfrage: {{pharmacy_name}} & Pharmawood' : 'Follow-up: Pharmawood registration for {{pharmacy_name}}');
      setBody(
        isDe
          ? `Sehr geehrte Damen und Herren der {{pharmacy_name}},\n\nwir wollten uns kurz erkundigen, ob unsere Einführung zum Pharmawood-Apothekennetzwerk für Ihr Team in {{city}} von Interesse war. Gerne beantworten wir offene Fragen vorab.\n\nRegistrierungsportal: {{registration_link}}\n\nFreundliche Grüße\nPharmawood Partnerbetreuung`
          : `Dear {{pharmacy_name}} Team,\n\nFollowing up briefly on our introduction to Pharmawood's European pharmacy network. Please let us know if your team in {{city}} would like documentation or onboarding support.\n\nPortal: {{registration_link}}\n\nBest regards,\nPharmawood Partner Team`
      );
      addToast('Follow-up Generated', 'Drafted courteous follow-up email.', 'success');
      return;
    }
    // generate / formal
    setBody(
      isDe
        ? `Sehr geehrte Damen und Herren der {{pharmacy_name}},\n\nim Namen von Pharmawood (Wien) möchten wir Ihnen unsere B2B-Plattform für zugelassene Apotheken in {{country}} vorstellen. Unser Netzwerk unterstützt Apotheken dabei, bei regionalen Lieferengpässen geordnet anzufragen und verfügbare Lagerbestände qualitätsgesichert weiterzugeben.\n\n${contextNote ? `Hinweis: ${contextNote}\n\n` : ''}Unverbindlicher Registrierungszugang: {{registration_link}}\n\nMit vorzüglicher Hochachtung\nIhr Pharmawood Partner-Team`
        : `Dear {{pharmacy_name}} Team,\n\nOn behalf of Pharmawood (Vienna), we would like to introduce our European B2B marketplace designed exclusively for verified licensed pharmacies in {{country}}.\n\nExplore our registration and compliance process: {{registration_link}}\n\nYours sincerely,\nPharmawood European Partner Team`
    );
    addToast('AI Email Generated', `Updated in ${isDe ? 'Formal German (Sie)' : 'English'}.`, 'success');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            Formal German (Sie) for AT/DE · English Default for Other EU Markets
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            AI Email Personalization Studio &amp; Templates
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => updateTemplate(currentTpl.id, { subject, body, language, lastUpdated: new Date().toISOString().slice(0, 10) })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold"
          >
            <Save className="w-3.5 h-3.5 text-[#CBAA60]" />
            <span>Save Template</span>
          </button>
          <button
            type="button"
            onClick={() =>
              addTemplate({
                id: `TPL-${String(templates.length + 1).padStart(2, '0')}`,
                name: `Custom Draft (${currentPharmacy?.countryCode || 'EU'})`,
                category: 'Custom',
                language,
                objective: 'Custom B2B Outreach',
                subject,
                body,
                lastUpdated: new Date().toISOString().slice(0, 10),
              })
            }
            className="px-3.5 py-2 rounded-lg border border-[#DEE7E4] bg-white hover:bg-[#EDF3F1] text-xs font-medium text-[#243A40]"
          >
            Save as New Template
          </button>
        </div>
      </div>

      {/* Split-Screen Studio */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left Configuration & AI Controls */}
        <div className="xl:col-span-5 bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#243A40] mb-1">Template Library (12 Templates)</label>
            <select
              value={selectedTemplateId}
              onChange={(e) => selectTemplate(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
            >
              {templates.map((t) => (
                <option key={t.id} value={t.id}>{t.name} — {t.category}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243A40] mb-1">Preview Target Pharmacy</label>
            <select
              value={selectedPharmacyId}
              onChange={(e) => handlePharmacyChange(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
            >
              {pharmacies.slice(0, 40).map((p) => (
                <option key={p.id} value={p.id}>{p.name} ({p.city}, {p.countryCode})</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-medium mb-1">Language Rule</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'German (Formal Sie)' | 'English')}
                className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white"
              >
                <option value="German (Formal Sie)">German (Formal Sie)</option>
                <option value="English">English</option>
              </select>
            </div>
            <div>
              <label className="block font-medium mb-1">Tone</label>
              <select value={tone} onChange={(e) => setTone(e.target.value)} className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white">
                <option>Formal European Healthcare B2B</option>
                <option>Concise Executive</option>
                <option>Consultative Onboarding</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243A40] mb-1">AI Instructions / Guardrails</label>
            <textarea
              rows={2}
              value={contextNote}
              onChange={(e) => setContextNote(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg"
            />
          </div>

          <div className="pt-2 border-t border-[#DEE7E4]">
            <div className="text-xs font-semibold text-[#243A40] mb-2">Simulated AI Drafting Actions</div>
            <div className="flex flex-wrap gap-1.5">
              <button type="button" onClick={() => runAiAction('generate')} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#2C5058] text-white text-xs font-medium">
                <Sparkles className="w-3 h-3 text-[#CBAA60]" /> Generate Email
              </button>
              <button type="button" onClick={() => runAiAction('formal')} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs">
                <RefreshCw className="w-3 h-3" /> Make More Professional
              </button>
              <button type="button" onClick={() => runAiAction('shorten')} className="px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs">
                Shorten
              </button>
              <button type="button" onClick={() => runAiAction('subject')} className="px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs">
                Improve Subject
              </button>
              <button type="button" onClick={() => runAiAction('de')} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs">
                <Languages className="w-3 h-3" /> German (Sie)
              </button>
              <button type="button" onClick={() => runAiAction('en')} className="px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs">
                Translate English
              </button>
              <button type="button" onClick={() => runAiAction('followup')} className="px-2.5 py-1.5 rounded-md border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs">
                Generate Follow-up
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-[#DEE7E4]">
            <div className="text-[11px] font-medium text-[#647B80] mb-1.5">Click to insert dynamic variables:</div>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
              {['{{pharmacy_name}}', '{{city}}', '{{country}}', '{{registration_link}}'].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setBody((prev) => `${prev} ${v}`)}
                  className="px-2 py-1 rounded bg-[#EDF3F1] hover:bg-[#D5E4DF] text-[#2C5058]"
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Editor & Live Desktop/Mobile Preview */}
        <div className="xl:col-span-7 space-y-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-3">
            <div>
              <label className="block text-xs font-medium text-[#243A40] mb-1">Subject Template</label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#243A40] mb-1">Email Body Template</label>
              <textarea
                rows={7}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg leading-relaxed"
              />
            </div>
          </div>

          <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-sm font-semibold text-[#243A40]">Live Personalization Preview</h2>
                <p className="text-[11px] text-[#647B80]">
                  To: <span className="font-mono">{currentPharmacy?.email}</span>
                </p>
              </div>
              <div className="flex items-center p-1 bg-[#EDF3F1] rounded-lg">
                <button
                  type="button"
                  onClick={() => setPreviewMode('desktop')}
                  className={`p-1.5 rounded ${previewMode === 'desktop' ? 'bg-white shadow-sm text-[#2C5058]' : 'text-[#647B80]'}`}
                  title="Desktop preview"
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('mobile')}
                  className={`p-1.5 rounded ${previewMode === 'mobile' ? 'bg-white shadow-sm text-[#2C5058]' : 'text-[#647B80]'}`}
                  title="Mobile preview"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className={`mx-auto border border-[#DEE7E4] rounded-xl p-5 bg-[#EDF3F1]/30 transition-all ${previewMode === 'mobile' ? 'max-w-[340px]' : 'w-full'}`}>
              <div className="text-xs font-semibold text-[#243A40] pb-3 border-b border-[#DEE7E4]">
                {mergedSubject}
              </div>
              <div className="mt-3 text-xs text-[#243A40] whitespace-pre-wrap leading-relaxed">
                {mergedBody}
              </div>
              <div className="mt-5 pt-3 border-t border-[#DEE7E4] text-[10.5px] text-[#647B80]">
                Pharmawood GmbH · Wien, Österreich · <span className="underline">Unsubscribe / Abmelden</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
