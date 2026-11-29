import React from 'react';
import {
  Building2,
  ShieldCheck,
  CheckCircle2,
  Mail,
  MessageSquareHeart,
  Target,
  Clock,
  FileCheck2,
  Megaphone,
  TrendingUp,
  ArrowUpRight,
  Search,
  Sparkles,
  Plug,
  AlertTriangle,
  Bot,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';
import { EUMapSvg } from '../components/EUMapSvg';

export const OverviewDashboard: React.FC = () => {
  const {
    t,
    kpis,
    pharmacies,
    countries,
    agents,
    campaigns,
    onboardingCases,
    deliverability,
    auditLogs,
    navigate,
    setSelectedPharmacyId,
    setDatabaseCountryFilter,
    settings,
  } = useApp();

  const kpiCards = [
    { label: t.kpis.discovered, value: kpis.totalDiscovered, trend: '+14.2%', comp: 'vs prior 30d', icon: Building2, target: 'database' as const },
    { label: t.kpis.verified, value: kpis.verifiedContacts, trend: '+11.8%', comp: `${Math.round((kpis.verifiedContacts / Math.max(1, kpis.totalDiscovered)) * 100)}% verified`, icon: ShieldCheck, target: 'verification' as const },
    { label: t.kpis.eligible, value: kpis.eligibleContacts, trend: '+9.4%', comp: 'policy approved', icon: CheckCircle2, target: 'compliance' as const },
    { label: t.kpis.emailsSent, value: kpis.emailsSent, trend: '+18.5%', comp: 'paced warm-up', icon: Mail, target: 'campaigns' as const },
    { label: t.kpis.positiveReplies, value: kpis.positiveResponses, trend: '+22.1%', comp: 'AI classified', icon: MessageSquareHeart, target: 'ai-inbox' as const },
    { label: t.kpis.qualifiedLeads, value: kpis.qualifiedLeads, trend: '+16.0%', comp: 'score ≥ 75', icon: Target, target: 'lead-qualification' as const },
    { label: t.kpis.pendingRegistrations, value: kpis.pendingRegistrations, trend: '-4.0%', comp: 'in verification', icon: Clock, target: 'registrations' as const },
    { label: t.kpis.completedRegistrations, value: kpis.completedRegistrations, trend: '+28.6%', comp: 'verified partners', icon: FileCheck2, target: 'registrations' as const },
    { label: t.kpis.activeCampaigns, value: kpis.activeCampaigns, trend: 'Active', comp: `${campaigns.length} total campaigns`, icon: Megaphone, target: 'campaigns' as const },
    { label: t.kpis.conversionRate, value: `${kpis.conversionRate}%`, trend: '+3.1 pts', comp: 'sent → registered', icon: TrendingUp, target: 'analytics' as const },
  ];

  const funnelData = [
    { stage: 'Discovered', count: kpis.totalDiscovered },
    { stage: 'Verified', count: kpis.verifiedContacts },
    { stage: 'Eligible', count: kpis.eligibleContacts },
    { stage: 'Contacted', count: kpis.emailsSent },
    { stage: 'Positive', count: kpis.positiveResponses },
    { stage: 'Registered', count: kpis.completedRegistrations },
  ];

  const dailyOutreachData = [
    { day: 'Nov 23', sent: 8, replies: 3 },
    { day: 'Nov 24', sent: 11, replies: 5 },
    { day: 'Nov 25', sent: 9, replies: 4 },
    { day: 'Nov 26', sent: 14, replies: 6 },
    { day: 'Nov 27', sent: 12, replies: 5 },
    { day: 'Nov 28', sent: 10, replies: 4 },
    { day: 'Nov 29', sent: 15, replies: 7 },
  ];

  const weeklyRegGrowth = [
    { week: 'W44', registrations: 2, onboarded: 1 },
    { week: 'W45', registrations: 4, onboarded: 2 },
    { week: 'W46', registrations: 6, onboarded: 4 },
    { week: 'W47', registrations: 9, onboarded: 6 },
    { week: 'W48', registrations: kpis.completedRegistrations, onboarded: kpis.onboardingCompleted },
  ];

  const countryDistData = countries
    .slice(0, 7)
    .map((c) => ({ country: c.code, discovered: c.discovered, verified: c.verified, registered: c.registered }));

  const leadBreakdown = [
    { name: 'Hot Lead', value: pharmacies.filter((p) => p.leadClassification === 'Hot Lead').length, color: '#2C5058' },
    { name: 'Warm Lead', value: pharmacies.filter((p) => p.leadClassification === 'Warm Lead').length, color: '#CBAA60' },
    { name: 'Cold Lead', value: pharmacies.filter((p) => p.leadClassification === 'Cold Lead').length, color: '#466B73' },
    { name: 'Review / Unqual.', value: pharmacies.filter((p) => p.leadClassification === 'Requires Review' || p.leadClassification === 'Unqualified').length, color: '#9AB0A9' },
  ];

  const interestedPharmacies = pharmacies
    .filter((p) => p.outreachStatus === 'Interested')
    .slice(0, 5);

  const pendingOnboarding = onboardingCases
    .filter((o) => o.status !== 'Completed')
    .slice(0, 4);

  const monthlyTargetPct = Math.min(
    100,
    Math.round((kpis.totalDiscovered / Math.max(1, settings.monthlyDiscoveryTarget)) * 100)
  );

  return (
    <div className="space-y-6">
      {/* Executive Page Header & Quick Actions */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            Pharmawood B2B Marketplace · Executive Acquisition Command
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40] mt-0.5">
            European Pharmacy Outreach Overview
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('discovery')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Search className="w-3.5 h-3.5 text-[#CBAA60]" />
            <span>Discover New Pharmacies</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('campaigns')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#CBAA60] hover:bg-[#b8974e] text-[#243A40] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Megaphone className="w-3.5 h-3.5" />
            <span>Launch Campaign</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('email-studio')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#DEE7E4] hover:bg-[#EDF3F1] text-[#243A40] text-xs font-medium whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#2C5058]" />
            <span>Generate Email</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('lead-qualification')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#DEE7E4] hover:bg-[#EDF3F1] text-[#243A40] text-xs font-medium whitespace-nowrap"
          >
            <Target className="w-3.5 h-3.5 text-[#2C5058]" />
            <span>Review Qualified Leads</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('registrations')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#DEE7E4] hover:bg-[#EDF3F1] text-[#243A40] text-xs font-medium whitespace-nowrap"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-[#27866D]" />
            <span>View Registrations</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('integrations')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#DEE7E4] hover:bg-[#EDF3F1] text-[#243A40] text-xs font-medium whitespace-nowrap"
          >
            <Plug className="w-3.5 h-3.5 text-[#647B80]" />
            <span>Configure Integrations</span>
          </button>
        </div>
      </div>

      {/* 10 Executive KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => navigate(card.target)}
              className="text-left bg-white border border-[#DEE7E4] hover:border-[#466B73] rounded-xl p-4 transition-colors group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-8 h-8 rounded-lg bg-[#EDF3F1] flex items-center justify-center text-[#2C5058]">
                  <Icon className="w-4 h-4" />
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#647B80] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="mt-3 font-mono text-2xl font-semibold text-[#243A40] tabular-nums">
                {card.value}
              </div>
              <div className="text-xs font-medium text-[#243A40] mt-0.5 truncate">{card.label}</div>
              <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-[#647B80]">
                <span className="font-mono font-semibold text-[#27866D]">{card.trend}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{card.comp}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Primary Charts Row: Funnel + Daily Email + Weekly Registrations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#243A40]">Pharmacy Acquisition Funnel</h2>
              <p className="text-xs text-[#647B80]">Discovery through confirmed registration</p>
            </div>
            <button onClick={() => navigate('analytics')} className="text-xs font-medium text-[#2C5058] hover:underline">
              Details
            </button>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ left: 10, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDF3F1" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#647B80' }} />
                <YAxis dataKey="stage" type="category" width={78} tick={{ fontSize: 11, fill: '#243A40' }} />
                <Tooltip />
                <Bar dataKey="count" fill="#2C5058" radius={[0, 4, 4, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#243A40]">Daily Email Outreach Activity</h2>
              <p className="text-xs text-[#647B80]">Simulated outbound dispatches vs replies</p>
            </div>
            <span className="font-mono text-xs text-[#27866D] tabular-nums">{deliverability.deliveryRate}% delivered</span>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyOutreachData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDF3F1" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#647B80' }} />
                <YAxis tick={{ fontSize: 11, fill: '#647B80' }} />
                <Tooltip />
                <Area type="monotone" dataKey="sent" stroke="#2C5058" fill="#D5E4DF" strokeWidth={2} name="Emails Sent" />
                <Area type="monotone" dataKey="replies" stroke="#CBAA60" fill="#CBAA60" fillOpacity={0.22} strokeWidth={2} name="Replies" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#243A40]">Weekly Registration Growth</h2>
              <p className="text-xs text-[#647B80]">Registrations vs completed onboarding</p>
            </div>
            <span className="font-mono text-xs text-[#2C5058] tabular-nums">{kpis.completedRegistrations} total</span>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyRegGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDF3F1" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#647B80' }} />
                <YAxis tick={{ fontSize: 11, fill: '#647B80' }} />
                <Tooltip />
                <Bar dataKey="registrations" fill="#2C5058" radius={[4, 4, 0, 0]} name="Registered" />
                <Bar dataKey="onboarded" fill="#CBAA60" radius={[4, 4, 0, 0]} name="Onboarded" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Interactive EU Map + Country Distribution + Lead Breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-6 bg-white border border-[#DEE7E4] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-semibold text-[#243A40]">EU Pharmacy Coverage Map</h2>
              <p className="text-xs text-[#647B80]">Click any EU country node to inspect its pharmacy records</p>
            </div>
            <button onClick={() => navigate('eu-map')} className="text-xs font-medium text-[#2C5058] hover:underline">
              Expand Map
            </button>
          </div>
          <EUMapSvg
            countries={countries}
            compact
            onSelectCountry={(c) => {
              setDatabaseCountryFilter(c.code);
              navigate('eu-map');
            }}
          />
        </div>

        <div className="xl:col-span-3 bg-white border border-[#DEE7E4] rounded-xl p-5 flex flex-col">
          <h2 className="text-sm font-semibold text-[#243A40]">Country-Wise Distribution</h2>
          <p className="text-xs text-[#647B80] mb-3">Top 7 active EU markets</p>
          <div className="flex-1 min-h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={countryDistData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDF3F1" />
                <XAxis dataKey="country" tick={{ fontSize: 11, fill: '#243A40' }} />
                <YAxis tick={{ fontSize: 11, fill: '#647B80' }} />
                <Tooltip />
                <Bar dataKey="discovered" fill="#466B73" name="Discovered" radius={[3, 3, 0, 0]} />
                <Bar dataKey="verified" fill="#27866D" name="Verified" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-3 bg-white border border-[#DEE7E4] rounded-xl p-5 flex flex-col">
          <h2 className="text-sm font-semibold text-[#243A40]">Lead Qualification Breakdown</h2>
          <p className="text-xs text-[#647B80] mb-2">Current AI scoring distribution</p>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={leadBreakdown} dataKey="value" nameKey="name" innerRadius={46} outerRadius={72} paddingAngle={2}>
                  {leadBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {leadBreakdown.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-[#243A40]">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </span>
                <span className="font-mono font-semibold tabular-nums text-[#243A40]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Operational Panels: Interested Pharmacies, Active AI Agents, Campaign Performance, Target & Compliance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {/* Recent Interested Pharmacies */}
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[#243A40]">Recent Interested Pharmacies</h2>
            <button onClick={() => navigate('ai-inbox')} className="text-xs font-medium text-[#2C5058] hover:underline">
              Open AI Inbox
            </button>
          </div>
          <div className="divide-y divide-[#DEE7E4]">
            {interestedPharmacies.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedPharmacyId(p.id)}
                className="w-full py-2.5 text-left flex items-center justify-between gap-2 hover:bg-[#EDF3F1]/50 px-1 rounded transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#243A40] truncate">{p.name}</div>
                  <div className="text-[11px] text-[#647B80]">
                    {p.city}, {p.countryCode} · {p.registrationStatus}
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#27866D] tabular-nums shrink-0">
                  {p.leadScore}/100
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Active AI Agents & Tasks */}
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[#243A40]">Active AI Agents</h2>
            <button onClick={() => navigate('command-center')} className="text-xs font-medium text-[#2C5058] hover:underline">
              Command Center
            </button>
          </div>
          <div className="space-y-2.5">
            {agents.slice(0, 5).map((a) => (
              <div key={a.id} className="pb-2.5 border-b border-[#DEE7E4] last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Bot className="w-3.5 h-3.5 text-[#2C5058] shrink-0" />
                    <span className="text-xs font-semibold text-[#243A40] truncate">{a.name}</span>
                  </div>
                  <StatusBadge label={a.status} tone={getToneForStatus(a.status)} showIcon={false} />
                </div>
                <p className="text-[11px] text-[#647B80] truncate mt-1">{a.currentTask}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations & Target Progress */}
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5 space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-[#243A40]">Monthly Discovery Target Progress</span>
              <span className="font-mono font-semibold text-[#2C5058] tabular-nums">
                {kpis.totalDiscovered} / {settings.monthlyDiscoveryTarget} ({monthlyTargetPct}%)
              </span>
            </div>
            <div className="w-full h-2 bg-[#EDF3F1] rounded-full overflow-hidden">
              <div className="h-full bg-[#2C5058] rounded-full" style={{ width: `${monthlyTargetPct}%` }} />
            </div>
          </div>

          <div className="pt-2 border-t border-[#DEE7E4]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#243A40]">Email Deliverability Health</span>
              <button onClick={() => navigate('deliverability')} className="text-xs font-medium text-[#2C5058] hover:underline">
                Diagnostics
              </button>
            </div>
            <div className="flex items-center justify-between text-xs bg-[#EDF3F1]/60 rounded-lg px-3 py-2">
              <span className="flex items-center gap-1.5 text-[#243A40]">
                <Activity className="w-3.5 h-3.5 text-[#27866D]" />
                <span>Readiness Score: <strong className="font-mono">{deliverability.readinessScore}/100</strong></span>
              </span>
              <span className="font-mono text-[#647B80] tabular-nums">Bounce {deliverability.bounceRate}%</span>
            </div>
          </div>

          <div className="pt-2 border-t border-[#DEE7E4]">
            <h3 className="text-xs font-semibold text-[#243A40] mb-2">AI Business Recommendations</h3>
            <ul className="space-y-1.5 text-[11.5px] text-[#647B80]">
              <li className="flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#CBAA60] shrink-0 mt-0.5" />
                <span>Austria shows the highest registration conversion ({Math.round((7 / 28) * 100)}%); expand Vienna &amp; Graz discovery batch.</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-[#D99C35] shrink-0 mt-0.5" />
                <span>Italy Lombardy campaign (CMP-005) awaits Compliance Reviewer sign-off before activation.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Row: Campaign Performance Summary, Pending Onboarding, Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[#243A40]">Campaign Performance Summary</h2>
            <button onClick={() => navigate('campaigns')} className="text-xs font-medium text-[#2C5058] hover:underline">
              All Campaigns
            </button>
          </div>
          <div className="space-y-2.5">
            {campaigns.slice(0, 4).map((c) => (
              <div key={c.id} className="p-2.5 rounded-lg border border-[#DEE7E4] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#243A40] truncate">{c.name}</div>
                  <div className="text-[11px] text-[#647B80] tabular-nums">
                    Sent {c.sentCount} · Positive {c.positiveReplyCount} · Registered {c.registeredCount}
                  </div>
                </div>
                <StatusBadge label={c.status} tone={getToneForStatus(c.status)} showIcon={false} />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[#243A40]">Pending Onboarding Cases</h2>
            <button onClick={() => navigate('onboarding')} className="text-xs font-medium text-[#2C5058] hover:underline">
              Onboarding Desk
            </button>
          </div>
          <div className="space-y-2.5">
            {pendingOnboarding.map((o) => {
              const done = o.steps.filter((s) => s.completed).length;
              return (
                <div key={o.id} className="p-2.5 rounded-lg border border-[#DEE7E4]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#243A40] truncate">{o.pharmacyName}</span>
                    <span className="font-mono text-[11px] text-[#2C5058] tabular-nums shrink-0">{done}/10 steps</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EDF3F1] rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-[#27866D]" style={{ width: `${done * 10}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[#243A40]">AI &amp; Compliance Activity Timeline</h2>
            <button onClick={() => navigate('audit-logs')} className="text-xs font-medium text-[#2C5058] hover:underline">
              Audit Logs
            </button>
          </div>
          <div className="space-y-2.5">
            {auditLogs.slice(0, 5).map((log) => (
              <div key={log.id} className="flex items-start justify-between gap-2 text-xs pb-2 border-b border-[#DEE7E4] last:border-b-0 last:pb-0">
                <div className="min-w-0">
                  <div className="font-medium text-[#243A40] truncate">{log.action}</div>
                  <div className="text-[11px] text-[#647B80] truncate">{log.actor} · {log.entity}</div>
                </div>
                <span className="font-mono text-[10.5px] text-[#647B80] shrink-0 tabular-nums">
                  {log.timestamp.slice(11)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
