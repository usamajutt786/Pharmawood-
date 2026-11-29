import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  Calendar,
  Globe,
  PauseOctagon,
  PlayCircle,
  Menu,
  ChevronDown,
  LogOut,
  Compass,
  CheckCheck,
  Trash2,
  AlertTriangle,
  Bot,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types/pharmawood';

interface TopHeaderProps {
  onOpenMobileNav: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ onOpenMobileNav }) => {
  const {
    t,
    language,
    setLanguage,
    dateRange,
    setDateRange,
    emergencyPaused,
    triggerEmergencyPause,
    resumeAutomation,
    currentRole,
    currentUserEmail,
    switchRole,
    logout,
    pharmacies,
    campaigns,
    registrations,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    navigate,
    setSelectedPharmacyId,
    setGuidedDemoOpen,
    agents,
    team,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [resumeConfirmOpen, setResumeConfirmOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchFocused(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const runningAgentsCount = agents.filter((a) => a.status === 'Running').length;

  const currentUserObj = team.find((m) => m.email === currentUserEmail || m.role === currentRole);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { pharmacies: [], campaigns: [], registrations: [] };
    return {
      pharmacies: pharmacies
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.city.toLowerCase().includes(q) ||
            p.country.toLowerCase().includes(q) ||
            p.email.toLowerCase().includes(q)
        )
        .slice(0, 4),
      campaigns: campaigns
        .filter((c) => c.name.toLowerCase().includes(q) || c.targetCountry.toLowerCase().includes(q))
        .slice(0, 3),
      registrations: registrations
        .filter((r) => r.pharmacyName.toLowerCase().includes(q) || r.id.toLowerCase().includes(q))
        .slice(0, 3),
    };
  }, [searchQuery, pharmacies, campaigns, registrations]);

  const hasResults =
    searchResults.pharmacies.length > 0 ||
    searchResults.campaigns.length > 0 ||
    searchResults.registrations.length > 0;

  return (
    <>
      <header className="sticky top-0 z-20 bg-white border-b border-[#DEE7E4] no-print">
        <div className="h-16 px-4 lg:px-6 flex items-center justify-between gap-3">
          {/* Left: Mobile Trigger + Global Search */}
          <div className="flex items-center gap-3 flex-1 min-w-0 max-w-xl">
            <button
              type="button"
              onClick={onOpenMobileNav}
              className="lg:hidden p-2 rounded-lg border border-[#DEE7E4] text-[#243A40] hover:bg-[#EDF3F1] shrink-0"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="relative flex-1 min-w-0" ref={searchRef}>
              <Search className="w-4 h-4 text-[#647B80] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder={t.searchPlaceholder}
                className="w-full pl-9 pr-3 py-1.5 text-[13px] bg-[#EDF3F1]/70 border border-[#DEE7E4] rounded-lg focus:outline-none focus:bg-white focus:border-[#2C5058] text-[#243A40] placeholder:text-[#647B80]"
              />
              {searchFocused && searchQuery.trim() !== '' && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[#DEE7E4] rounded-xl shadow-lg p-3 z-40 max-h-[380px] overflow-y-auto">
                  {!hasResults ? (
                    <p className="text-xs text-[#647B80] py-4 text-center">
                      No matching pharmacies, campaigns, or registrations found.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {searchResults.pharmacies.length > 0 && (
                        <div>
                          <div className="text-[11px] font-semibold text-[#647B80] px-2 mb-1">
                            Pharmacies &amp; Leads
                          </div>
                          {searchResults.pharmacies.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => {
                                setSelectedPharmacyId(p.id);
                                navigate('database');
                                setSearchFocused(false);
                              }}
                              className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#EDF3F1] flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-[#243A40] truncate">{p.name}</div>
                                <div className="text-[11px] text-[#647B80] truncate">
                                  {p.city}, {p.country} · Score {p.leadScore}/100
                                </div>
                              </div>
                              <span className="text-[11px] font-medium text-[#2C5058] shrink-0">
                                {p.verificationStatus}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                      {searchResults.campaigns.length > 0 && (
                        <div>
                          <div className="text-[11px] font-semibold text-[#647B80] px-2 mb-1">Campaigns</div>
                          {searchResults.campaigns.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => {
                                navigate('campaigns');
                                setSearchFocused(false);
                              }}
                              className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#EDF3F1] flex items-center justify-between gap-2"
                            >
                              <span className="text-xs font-medium text-[#243A40] truncate">{c.name}</span>
                              <span className="text-[11px] text-[#647B80] shrink-0">{c.status}</span>
                            </button>
                          ))}
                        </div>
                      )}
                      {searchResults.registrations.length > 0 && (
                        <div>
                          <div className="text-[11px] font-semibold text-[#647B80] px-2 mb-1">Registrations</div>
                          {searchResults.registrations.map((r) => (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => {
                                navigate('registrations');
                                setSearchFocused(false);
                              }}
                              className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-[#EDF3F1] flex items-center justify-between gap-2"
                            >
                              <span className="text-xs font-medium text-[#243A40] truncate">{r.pharmacyName}</span>
                              <span className="text-[11px] text-[#27866D] shrink-0">{r.status}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Guided Demo Trigger */}
            <button
              type="button"
              onClick={() => setGuidedDemoOpen(true)}
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#CBAA60]/60 bg-[#CBAA60]/12 hover:bg-[#CBAA60]/22 text-xs font-semibold text-[#243A40] transition-colors whitespace-nowrap shrink-0"
            >
              <Compass className="w-3.5 h-3.5 text-[#8C6D24]" />
              <span>{t.guidedDemo}</span>
            </button>

            {/* AI Agent Operational Status */}
            <button
              type="button"
              onClick={() => navigate('command-center')}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#DEE7E4] bg-[#EDF3F1]/60 hover:bg-[#EDF3F1] text-xs font-medium text-[#243A40] whitespace-nowrap shrink-0"
              title="Open AI Command Center"
            >
              <Bot className={`w-3.5 h-3.5 ${emergencyPaused ? 'text-[#C85858]' : 'text-[#27866D]'}`} />
              <span className="tabular-nums">
                {emergencyPaused ? 'AI Paused' : `${runningAgentsCount}/12 Agents Active`}
              </span>
            </button>

            {/* Demo Mode Text Indicator */}
            <span className="hidden 2xl:inline-block text-[11.5px] font-medium text-[#647B80] px-1 whitespace-nowrap">
              {t.demoModeBadge}
            </span>

            {/* Date Range Selector */}
            <div className="hidden sm:flex items-center border border-[#DEE7E4] rounded-lg px-2 py-1 bg-white">
              <Calendar className="w-3.5 h-3.5 text-[#647B80] mr-1.5 shrink-0" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value as '7d' | '30d' | '90d' | 'ytd')}
                aria-label="Date range"
                className="text-xs font-medium text-[#243A40] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
                <option value="ytd">Year to Date</option>
              </select>
            </div>

            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'de' : 'en')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs font-semibold text-[#243A40] whitespace-nowrap shrink-0"
              title="Switch English / Deutsch"
            >
              <Globe className="w-3.5 h-3.5 text-[#2C5058]" />
              <span>{language.toUpperCase()}</span>
            </button>

            {/* Notification Center */}
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 rounded-lg border border-[#DEE7E4] hover:bg-[#EDF3F1] text-[#243A40]"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#C85858] text-white text-[10px] font-mono font-semibold flex items-center justify-center tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-[360px] max-w-[92vw] bg-white border border-[#DEE7E4] rounded-xl shadow-xl z-40 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#DEE7E4] flex items-center justify-between">
                    <div>
                      <h3 className="text-xs font-semibold text-[#243A40]">Notifications</h3>
                      <p className="text-[11px] text-[#647B80]">{unreadCount} unread updates</p>
                    </div>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2C5058] hover:underline"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      <span>Mark all read</span>
                    </button>
                  </div>
                  <div className="max-h-[340px] overflow-y-auto divide-y divide-[#DEE7E4]">
                    {notifications.slice(0, 12).map((n) => (
                      <div
                        key={n.id}
                        className={`px-4 py-2.5 flex items-start gap-2.5 hover:bg-[#EDF3F1]/50 ${
                          !n.read ? 'bg-[#EDF3F1]/35' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            markNotificationRead(n.id);
                            navigate(n.targetSection);
                            setNotifOpen(false);
                          }}
                          className="flex-1 text-left min-w-0"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#243A40] truncate">{n.title}</span>
                            <span className="text-[10.5px] text-[#647B80] shrink-0">{n.timestamp}</span>
                          </div>
                          <p className="text-[11.5px] text-[#647B80] mt-0.5 line-clamp-2">{n.message}</p>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteNotification(n.id)}
                          className="p-1 text-[#647B80] hover:text-[#C85858] shrink-0"
                          aria-label="Delete notification"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2 border-t border-[#DEE7E4] bg-[#EDF3F1]/40 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        navigate('audit-logs');
                        setNotifOpen(false);
                      }}
                      className="text-xs font-medium text-[#2C5058] hover:underline"
                    >
                      View All Notifications &amp; Audit Logs
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Emergency Pause Button */}
            {emergencyPaused ? (
              <button
                type="button"
                onClick={() => setResumeConfirmOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#27866D] hover:bg-[#1f6d58] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                <PlayCircle className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.resumeAutomation}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={triggerEmergencyPause}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C85858] hover:bg-[#b34949] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                title="Immediately pause all simulated campaigns and AI tasks"
              >
                <PauseOctagon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.emergencyPause}</span>
              </button>
            )}

            {/* User Profile & Role Switcher */}
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-lg border border-[#DEE7E4] hover:bg-[#EDF3F1] transition-colors"
              >
                {currentUserObj?.avatar ? (
                  <img
                    src={currentUserObj.avatar}
                    alt={currentUserObj.name}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-md object-cover shrink-0"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-md bg-[#2C5058] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                    {currentRole.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="hidden md:block text-left leading-tight">
                  <div className="text-xs font-semibold text-[#243A40] truncate max-w-[110px]">
                    {currentUserObj?.name || 'Demo User'}
                  </div>
                  <div className="text-[10.5px] text-[#647B80] truncate">{currentRole}</div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#647B80]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-[#DEE7E4] rounded-xl shadow-xl p-2 z-40">
                  <div className="px-2.5 py-2 border-b border-[#DEE7E4]">
                    <p className="text-xs font-semibold text-[#243A40]">{currentUserObj?.name || 'Demo User'}</p>
                    <p className="text-[11px] text-[#647B80] truncate">{currentUserEmail}</p>
                  </div>
                  <div className="py-1.5">
                    <div className="px-2.5 py-1 text-[10.5px] font-semibold text-[#647B80]">
                      Switch Demonstration Role
                    </div>
                    {(['Administrator', 'Campaign Manager', 'Compliance Reviewer', 'Analyst'] as UserRole[]).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          switchRole(r);
                          setProfileOpen(false);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between ${
                          currentRole === r
                            ? 'bg-[#EDF3F1] text-[#2C5058] font-semibold'
                            : 'text-[#243A40] hover:bg-[#EDF3F1]/60'
                        }`}
                      >
                        <span>{r}</span>
                        {currentRole === r && <span className="text-[10px] text-[#27866D]">Active</span>}
                      </button>
                    ))}
                  </div>
                  <div className="pt-1 border-t border-[#DEE7E4]">
                    <button
                      type="button"
                      onClick={logout}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-[#C85858] hover:bg-[#C85858]/10 flex items-center gap-2 font-medium"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out to Auth Screen</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Emergency Paused Alert Bar */}
        {emergencyPaused && (
          <div className="bg-[#C85858]/12 border-t border-[#C85858]/25 px-4 lg:px-6 py-2 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[#8E3535]">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{t.systemPausedBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setResumeConfirmOpen(true)}
              className="px-3 py-1 rounded-md bg-[#2C5058] text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              Confirm Resume
            </button>
          </div>
        )}
      </header>

      {/* Resume Confirmation Modal */}
      {resumeConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-md w-full p-6 shadow-xl">
            <h3 className="font-serif text-xl font-semibold text-[#243A40]">
              Confirm Resuming AI Automation
            </h3>
            <p className="text-xs text-[#647B80] mt-2 leading-relaxed">
              Resuming will re-enable simulated AI agent pipelines. Paused campaigns can then be individually resumed after compliance verification.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setResumeConfirmOpen(false)}
                className="px-4 py-2 text-xs font-medium text-[#647B80] border border-[#DEE7E4] rounded-lg hover:bg-[#EDF3F1]"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  resumeAutomation();
                  setResumeConfirmOpen(false);
                }}
                className="px-4 py-2 text-xs font-semibold bg-[#27866D] hover:bg-[#1f6d58] text-white rounded-lg"
              >
                Confirm &amp; Resume
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
