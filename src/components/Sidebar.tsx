import React from 'react';
import {
  LayoutDashboard,
  Bot,
  Search,
  Database,
  ShieldCheck,
  Map,
  Target,
  Megaphone,
  Mail,
  GitBranch,
  Inbox,
  FileCheck2,
  GraduationCap,
  CheckSquare,
  BarChart3,
  Calculator,
  Activity,
  FileSpreadsheet,
  Scale,
  Sliders,
  Plug,
  ClipboardList,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NavSectionId } from '../types/pharmawood';
import { PharmawoodLogo } from './PharmawoodLogo';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const {
    activeSection,
    navigate,
    sidebarCollapsed,
    setSidebarCollapsed,
    t,
    inbox,
    registrations,
    tasks,
  } = useApp();

  const unreadInbox = inbox.filter((m) => m.unread).length;
  const pendingRegs = registrations.filter(
    (r) => r.status !== 'Registered' && r.status !== 'Onboarding Completed'
  ).length;
  const openTasks = tasks.filter((tsk) => tsk.status !== 'Completed').length;

  const groups: {
    label: string;
    items: { id: NavSectionId; icon: React.ComponentType<{ className?: string }>; badge?: number }[];
  }[] = [
    {
      label: t.sections.workspace,
      items: [
        { id: 'overview', icon: LayoutDashboard },
        { id: 'command-center', icon: Bot },
        { id: 'discovery', icon: Search },
        { id: 'database', icon: Database },
        { id: 'verification', icon: ShieldCheck },
        { id: 'eu-map', icon: Map },
      ],
    },
    {
      label: t.sections.acquisition,
      items: [
        { id: 'lead-qualification', icon: Target },
        { id: 'campaigns', icon: Megaphone },
        { id: 'email-studio', icon: Mail },
        { id: 'sequences', icon: GitBranch },
        { id: 'ai-inbox', icon: Inbox, badge: unreadInbox },
      ],
    },
    {
      label: t.sections.conversion,
      items: [
        { id: 'registrations', icon: FileCheck2, badge: pendingRegs },
        { id: 'onboarding', icon: GraduationCap },
        { id: 'tasks', icon: CheckSquare, badge: openTasks },
      ],
    },
    {
      label: t.sections.intelligence,
      items: [
        { id: 'analytics', icon: BarChart3 },
        { id: 'planning', icon: Calculator },
        { id: 'deliverability', icon: Activity },
        { id: 'reports', icon: FileSpreadsheet },
      ],
    },
    {
      label: t.sections.configuration,
      items: [
        { id: 'compliance', icon: Scale },
        { id: 'ai-config', icon: Sliders },
        { id: 'integrations', icon: Plug },
        { id: 'audit-logs', icon: ClipboardList },
        { id: 'team', icon: Users },
        { id: 'settings', icon: Settings },
      ],
    },
  ];

  const handleSelect = (id: NavSectionId) => {
    navigate(id);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex flex-col h-full bg-[#2C5058] text-white select-none">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-white/10 shrink-0">
        <PharmawoodLogo variant="light" compact={sidebarCollapsed} />
        <button
          type="button"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="hidden lg:inline-flex items-center justify-center w-7 h-7 rounded-md text-[#D5E4DF] hover:bg-white/10 transition-colors shrink-0"
          title={sidebarCollapsed ? 'Expand navigation' : 'Collapse navigation'}
          aria-label="Toggle sidebar"
        >
          {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-md text-[#D5E4DF] hover:bg-white/10"
          aria-label="Close navigation"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Navigation Links */}
      <nav className="flex-1 overflow-y-auto dark-scroll py-4 px-2.5 space-y-5">
        {groups.map((group) => (
          <div key={group.label}>
            {!sidebarCollapsed && (
              <div className="px-2.5 mb-1.5 text-[11px] font-semibold tracking-wider text-[#D5E4DF]/60">
                {group.label}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                const label = t.nav[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    title={sidebarCollapsed ? label : undefined}
                    className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white/14 text-white border border-[#CBAA60]/40'
                        : 'text-[#D5E4DF]/85 hover:bg-white/8 hover:text-white border border-transparent'
                    } ${sidebarCollapsed ? 'justify-center px-2' : ''}`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#CBAA60]' : 'text-[#D5E4DF]/75'}`} />
                    {!sidebarCollapsed && <span className="truncate flex-1 text-left">{label}</span>}
                    {!sidebarCollapsed && item.badge !== undefined && item.badge > 0 && (
                      <span className="font-mono text-[11px] tabular-nums text-[#CBAA60] font-semibold shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Legal Jurisdiction Marker */}
      {!sidebarCollapsed && (
        <div className="px-4 py-3 border-t border-white/10 text-[11px] text-[#D5E4DF]/70 shrink-0">
          <p className="font-medium text-white/90">Vienna HQ · EU B2B</p>
          <p className="mt-0.5 truncate">Demo Simulation Environment</p>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:block fixed top-0 left-0 bottom-0 z-30 transition-all duration-200 border-r border-[#1F3B42] ${
          sidebarCollapsed ? 'w-[72px]' : 'w-[256px]'
        }`}
      >
        {navContent}
      </aside>

      {/* Mobile Overlay Sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-[#243A40]/50" onClick={onCloseMobile} />
          <aside className="relative w-[264px] max-w-[85vw] h-full z-10 shadow-xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
};
