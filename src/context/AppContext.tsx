import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  AppLanguage,
  UserRole,
  NavSectionId,
  Pharmacy,
  EUCountryData,
  AIAgent,
  DiscoveryJob,
  Campaign,
  EmailTemplate,
  OutreachSequence,
  InboxConversation,
  RegistrationRecord,
  OnboardingCase,
  KnowledgeArticle,
  FollowUpTask,
  SuppressionRecord,
  IntegrationItem,
  NotificationItem,
  AuditLogEntry,
  TeamMember,
  ScoringWeights,
  AppSettings,
  DeliverabilityState,
  PipelineStage,
  VerificationStatus,
} from '../types/pharmawood';
import { EU_COUNTRIES_INITIAL } from '../data/countries';
import { generateMockPharmacies } from '../data/mockPharmacies';
import {
  INITIAL_AGENTS,
  INITIAL_DISCOVERY_JOBS,
  INITIAL_TEMPLATES,
  INITIAL_CAMPAIGNS,
  INITIAL_SEQUENCES,
  generateInitialInbox,
  generateInitialRegistrations,
  generateInitialOnboarding,
  INITIAL_KNOWLEDGE_BASE,
  generateInitialTasks,
  INITIAL_SUPPRESSION,
  INITIAL_INTEGRATIONS,
  INITIAL_NOTIFICATIONS,
  INITIAL_AUDIT_LOGS,
  INITIAL_TEAM,
  INITIAL_SETTINGS,
  INITIAL_DELIVERABILITY,
} from '../data/mockData';
import { translations, TranslationBundle } from '../i18n/translations';

const STORAGE_KEY = 'pharmawood_platform_state_v1';

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface PersistedState {
  isAuthenticated: boolean;
  currentRole: UserRole;
  currentUserEmail: string;
  language: AppLanguage;
  activeSection: NavSectionId;
  dateRange: '7d' | '30d' | '90d' | 'ytd';
  emergencyPaused: boolean;
  pharmacies: Pharmacy[];
  countries: EUCountryData[];
  agents: AIAgent[];
  discoveryJobs: DiscoveryJob[];
  campaigns: Campaign[];
  templates: EmailTemplate[];
  sequences: OutreachSequence[];
  inbox: InboxConversation[];
  registrations: RegistrationRecord[];
  onboardingCases: OnboardingCase[];
  knowledgeBase: KnowledgeArticle[];
  tasks: FollowUpTask[];
  suppressionList: SuppressionRecord[];
  integrations: IntegrationItem[];
  notifications: NotificationItem[];
  auditLogs: AuditLogEntry[];
  team: TeamMember[];
  scoringWeights: ScoringWeights;
  settings: AppSettings;
  deliverability: DeliverabilityState;
  savedPharmacyFilters: { id: string; name: string; country: string; status: string }[];
}

function buildDefaultState(): PersistedState {
  const pharmacies = generateMockPharmacies();
  return {
    isAuthenticated: false,
    currentRole: 'Administrator',
    currentUserEmail: 'm.gruber@pharmawood.example',
    language: 'en',
    activeSection: 'overview',
    dateRange: '30d',
    emergencyPaused: false,
    pharmacies,
    countries: EU_COUNTRIES_INITIAL,
    agents: INITIAL_AGENTS,
    discoveryJobs: INITIAL_DISCOVERY_JOBS,
    campaigns: INITIAL_CAMPAIGNS,
    templates: INITIAL_TEMPLATES,
    sequences: INITIAL_SEQUENCES,
    inbox: generateInitialInbox(pharmacies),
    registrations: generateInitialRegistrations(pharmacies),
    onboardingCases: generateInitialOnboarding(pharmacies),
    knowledgeBase: INITIAL_KNOWLEDGE_BASE,
    tasks: generateInitialTasks(pharmacies),
    suppressionList: INITIAL_SUPPRESSION,
    integrations: INITIAL_INTEGRATIONS,
    notifications: INITIAL_NOTIFICATIONS,
    auditLogs: INITIAL_AUDIT_LOGS,
    team: INITIAL_TEAM,
    scoringWeights: {
      businessRelevance: 25,
      businessVerification: 25,
      sourcingNeedSignal: 20,
      engagementBehavior: 20,
      contactQuality: 10,
    },
    settings: INITIAL_SETTINGS,
    deliverability: INITIAL_DELIVERABILITY,
    savedPharmacyFilters: [
      { id: 'FLT-1', name: 'Austria Eligible Targets', country: 'AT', status: 'Eligible' },
      { id: 'FLT-2', name: 'Germany Hot Leads', country: 'DE', status: 'Verified' },
    ],
  };
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (parsed && Array.isArray(parsed.pharmacies) && parsed.pharmacies.length >= 100) {
        return parsed;
      }
    }
  } catch {
    // ignore corrupted storage
  }
  return buildDefaultState();
}

interface AppContextValue extends PersistedState {
  t: TranslationBundle;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  selectedPharmacyId: string | null;
  setSelectedPharmacyId: (id: string | null) => void;
  databaseCountryFilter: string;
  setDatabaseCountryFilter: (code: string) => void;
  toasts: ToastMessage[];
  addToast: (title: string, message?: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
  guidedDemoOpen: boolean;
  setGuidedDemoOpen: (v: boolean) => void;
  // Auth & Navigation
  login: (email: string, role: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  setLanguage: (lang: AppLanguage) => void;
  navigate: (section: NavSectionId) => void;
  setDateRange: (range: '7d' | '30d' | '90d' | 'ytd') => void;
  // Global Automation Control
  triggerEmergencyPause: () => void;
  resumeAutomation: () => void;
  startAllAutomation: () => void;
  // Audit helper
  logAudit: (actor: string, action: string, entity: string, prev: string, next: string, result?: 'Success' | 'Blocked' | 'Warning') => void;
  // Pharmacy & Discovery Actions
  addDiscoveredPharmacies: (newPharmacies: Pharmacy[], job: DiscoveryJob) => void;
  addPharmacy: (pharmacy: Pharmacy) => void;
  updatePharmacy: (id: string, patch: Partial<Pharmacy>, auditNote?: string) => void;
  deletePharmacy: (id: string) => void;
  verifyPharmacies: (ids: string[]) => void;
  movePharmacyStage: (id: string, stage: PipelineStage) => void;
  recalculateLeadScores: (weights?: ScoringWeights) => void;
  addSavedFilter: (name: string, country: string, status: string) => void;
  // Country Actions
  updateCountry: (code: string, patch: Partial<EUCountryData>) => void;
  // Agent Actions
  updateAgent: (id: string, patch: Partial<AIAgent>) => void;
  runAgentSimulation: (id: string) => void;
  // Campaign & Template Actions
  addCampaign: (campaign: Campaign) => void;
  updateCampaign: (id: string, patch: Partial<Campaign>) => void;
  deleteCampaign: (id: string) => void;
  simulateCampaignTick: (id: string) => void;
  addTemplate: (tpl: EmailTemplate) => void;
  updateTemplate: (id: string, patch: Partial<EmailTemplate>) => void;
  // Sequence Actions
  updateSequence: (id: string, patch: Partial<OutreachSequence>) => void;
  // Inbox Actions
  replyToConversation: (id: string, body: string) => void;
  updateConversation: (id: string, patch: Partial<InboxConversation>) => void;
  convertConversationToLead: (id: string) => void;
  suppressFromConversation: (id: string, reason?: SuppressionRecord['reason']) => void;
  // Registration Actions
  createRegistrationInvite: (pharmacyId: string, campaignId?: string) => RegistrationRecord | null;
  updateRegistration: (id: string, patch: Partial<RegistrationRecord>) => void;
  simulateRegistrationWebhook: (id?: string) => void;
  // Onboarding & KB Actions
  toggleOnboardingStep: (caseId: string, stepId: string) => void;
  addOnboardingChatMessage: (caseId: string, sender: 'pharmacy' | 'ai' | 'specialist', text: string) => void;
  escalateOnboardingCase: (caseId: string) => void;
  addKnowledgeArticle: (article: KnowledgeArticle) => void;
  updateKnowledgeArticle: (id: string, patch: Partial<KnowledgeArticle>) => void;
  deleteKnowledgeArticle: (id: string) => void;
  // Tasks
  addTask: (task: FollowUpTask) => void;
  updateTask: (id: string, patch: Partial<FollowUpTask>) => void;
  deleteTask: (id: string) => void;
  // Compliance & Suppression
  addSuppression: (record: Omit<SuppressionRecord, 'id' | 'dateAdded'>) => void;
  removeSuppression: (id: string) => void;
  // Deliverability
  runDeliverabilityDiagnostics: () => void;
  updateDeliverability: (patch: Partial<DeliverabilityState>) => void;
  // Integrations
  updateIntegration: (id: string, patch: Partial<IntegrationItem>) => void;
  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;
  // Team & Settings
  addTeamMember: (member: TeamMember) => void;
  updateTeamMember: (id: string, patch: Partial<TeamMember>) => void;
  removeTeamMember: (id: string) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  resetDemoData: () => void;
  // Computed executive KPIs
  kpis: {
    totalDiscovered: number;
    verifiedContacts: number;
    eligibleContacts: number;
    emailsSent: number;
    positiveResponses: number;
    qualifiedLeads: number;
    pendingRegistrations: number;
    completedRegistrations: number;
    activeCampaigns: number;
    conversionRate: number;
    onboardingCompleted: number;
  };
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedPharmacyId, setSelectedPharmacyId] = useState<string | null>(null);
  const [databaseCountryFilter, setDatabaseCountryFilter] = useState<string>('ALL');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [guidedDemoOpen, setGuidedDemoOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const addToast = useCallback(
    (title: string, message?: string, type: ToastMessage['type'] = 'info') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const nowStr = () => {
    const d = new Date();
    return `${d.toISOString().slice(0, 10)} ${d.toTimeString().slice(0, 5)}`;
  };

  const makeAudit = (
    actor: string,
    action: string,
    entity: string,
    previousStatus: string,
    updatedStatus: string,
    result: 'Success' | 'Blocked' | 'Warning' = 'Success'
  ): AuditLogEntry => ({
    id: `AUD-${Date.now().toString().slice(-5)}`,
    timestamp: nowStr(),
    actor,
    action,
    entity,
    previousStatus,
    updatedStatus,
    result,
  });

  const logAudit = useCallback(
    (
      actor: string,
      action: string,
      entity: string,
      previousStatus: string,
      updatedStatus: string,
      result: 'Success' | 'Blocked' | 'Warning' = 'Success'
    ) => {
      setState((prev) => ({
        ...prev,
        auditLogs: [makeAudit(actor, action, entity, previousStatus, updatedStatus, result), ...prev.auditLogs],
      }));
    },
    []
  );

  const login = useCallback((email: string, role: UserRole) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      currentUserEmail: email || 'm.gruber@pharmawood.example',
      currentRole: role,
      auditLogs: [
        makeAudit(email || 'Demo User', 'Signed in to demonstration platform', `Role: ${role}`, 'Signed Out', 'Authenticated'),
        ...prev.auditLogs,
      ],
    }));
  }, []);

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
  }, []);

  const switchRole = useCallback(
    (role: UserRole) => {
      setState((prev) => ({
        ...prev,
        currentRole: role,
        auditLogs: [
          makeAudit(prev.currentUserEmail, 'Switched demonstration role', role, prev.currentRole, role),
          ...prev.auditLogs,
        ],
      }));
      addToast(`Switched to ${role}`, 'Simulated permissions updated for demonstration.', 'info');
    },
    [addToast]
  );

  const setLanguage = useCallback((language: AppLanguage) => {
    setState((prev) => ({ ...prev, language }));
  }, []);

  const navigate = useCallback((activeSection: NavSectionId) => {
    setState((prev) => ({ ...prev, activeSection }));
  }, []);

  const setDateRange = useCallback((dateRange: '7d' | '30d' | '90d' | 'ytd') => {
    setState((prev) => ({ ...prev, dateRange }));
  }, []);

  const triggerEmergencyPause = useCallback(() => {
    setState((prev) => ({
      ...prev,
      emergencyPaused: true,
      campaigns: prev.campaigns.map((c) => (c.status === 'Running' ? { ...c, status: 'Paused' } : c)),
      agents: prev.agents.map((a) => (a.status === 'Running' ? { ...a, status: 'Paused' } : a)),
      notifications: [
        {
          id: `NTF-${Date.now()}`,
          title: 'Emergency Pause Activated',
          message: 'All simulated email campaigns and AI automation tasks were paused immediately.',
          type: 'warning',
          timestamp: 'Just now',
          read: false,
          targetSection: 'command-center',
        },
        ...prev.notifications,
      ],
      auditLogs: [
        makeAudit(prev.currentUserEmail, 'Activated Emergency Pause', 'Global Automation', 'Running', 'Paused', 'Warning'),
        ...prev.auditLogs,
      ],
    }));
    addToast('Emergency Pause Activated', 'All simulated campaigns and agents are now paused.', 'warning');
  }, [addToast]);

  const resumeAutomation = useCallback(() => {
    setState((prev) => ({
      ...prev,
      emergencyPaused: false,
      agents: prev.agents.map((a) =>
        a.order <= 2 || a.order === 4 || a.order === 6 || a.order === 7 || a.order === 12
          ? { ...a, status: 'Running' }
          : a
      ),
      auditLogs: [
        makeAudit(prev.currentUserEmail, 'Confirmed Resume Automation', 'Global Automation', 'Paused', 'Running'),
        ...prev.auditLogs,
      ],
    }));
    addToast('Automation Resumed', 'AI Command Center agents have resumed scheduled operations.', 'success');
  }, [addToast]);

  const startAllAutomation = useCallback(() => {
    setState((prev) => ({
      ...prev,
      emergencyPaused: false,
      agents: prev.agents.map((a) => ({ ...a, status: 'Running', progress: a.progress === 100 ? 68 : a.progress })),
      auditLogs: [
        makeAudit(prev.currentUserEmail, 'Started Global AI Automation', 'All 12 Agents', 'Mixed', 'Running'),
        ...prev.auditLogs,
      ],
    }));
    addToast('All AI Agents Started', 'Connected discovery, enrichment, and outreach pipeline active.', 'success');
  }, [addToast]);

  const addDiscoveredPharmacies = useCallback(
    (newPharmacies: Pharmacy[], job: DiscoveryJob) => {
      setState((prev) => {
        const updatedCountries = prev.countries.map((c) => {
          if (c.code !== job.countryCode) return c;
          const verifiedAdd = newPharmacies.filter((p) => p.verificationStatus === 'Verified').length;
          const eligibleAdd = newPharmacies.filter((p) => p.outreachEligibility === 'Eligible').length;
          return {
            ...c,
            discovered: c.discovered + newPharmacies.length,
            verified: c.verified + verifiedAdd,
            eligible: c.eligible + eligibleAdd,
          };
        });

        return {
          ...prev,
          pharmacies: [...newPharmacies, ...prev.pharmacies],
          discoveryJobs: [job, ...prev.discoveryJobs.filter((j) => j.id !== job.id)],
          countries: updatedCountries,
          notifications: [
            {
              id: `NTF-${Date.now()}`,
              title: 'Discovery job completed',
              message: `${job.id} added ${newPharmacies.length} pharmacies in ${job.country} (${job.verifiedContacts} verified).`,
              type: 'success',
              timestamp: 'Just now',
              read: false,
              targetSection: 'database',
            },
            ...prev.notifications,
          ],
          auditLogs: [
            makeAudit('Pharmacy Discovery Agent', 'Completed discovery job', `${job.id} (${job.country})`, 'Running', `Added ${newPharmacies.length} records`),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Discovery Complete', `Added ${newPharmacies.length} pharmacies in ${job.country} to database.`, 'success');
    },
    [addToast]
  );

  const addPharmacy = useCallback(
    (pharmacy: Pharmacy) => {
      setState((prev) => ({
        ...prev,
        pharmacies: [pharmacy, ...prev.pharmacies],
        countries: prev.countries.map((c) =>
          c.code === pharmacy.countryCode ? { ...c, discovered: c.discovered + 1 } : c
        ),
        auditLogs: [
          makeAudit(prev.currentUserEmail, 'Added pharmacy record', pharmacy.name, 'None', pharmacy.verificationStatus),
          ...prev.auditLogs,
        ],
      }));
      addToast('Pharmacy Added', `${pharmacy.name} saved to database.`, 'success');
    },
    [addToast]
  );

  const updatePharmacy = useCallback((id: string, patch: Partial<Pharmacy>, auditNote?: string) => {
    setState((prev) => {
      const target = prev.pharmacies.find((p) => p.id === id);
      if (!target) return prev;
      const updated = prev.pharmacies.map((p) =>
        p.id === id ? { ...p, ...patch, lastUpdated: new Date().toISOString().slice(0, 10) } : p
      );
      return {
        ...prev,
        pharmacies: updated,
        auditLogs: auditNote
          ? [makeAudit(prev.currentUserEmail, auditNote, target.name, target.verificationStatus, patch.verificationStatus || target.verificationStatus), ...prev.auditLogs]
          : prev.auditLogs,
      };
    });
  }, []);

  const deletePharmacy = useCallback(
    (id: string) => {
      setState((prev) => {
        const target = prev.pharmacies.find((p) => p.id === id);
        return {
          ...prev,
          pharmacies: prev.pharmacies.filter((p) => p.id !== id),
          auditLogs: target
            ? [makeAudit(prev.currentUserEmail, 'Deleted pharmacy record', target.name, 'Active', 'Deleted', 'Warning'), ...prev.auditLogs]
            : prev.auditLogs,
        };
      });
      addToast('Pharmacy Removed', 'Record deleted from demonstration database.', 'info');
    },
    [addToast]
  );

  const verifyPharmacies = useCallback(
    (ids: string[]) => {
      setState((prev) => {
        let verifiedDelta = 0;
        const nextPharmacies = prev.pharmacies.map((p) => {
          if (!ids.includes(p.id)) return p;
          const isValid = !p.email.includes('invalid');
          const nextVer: VerificationStatus = isValid ? 'Verified' : 'Invalid';
          if (p.verificationStatus !== 'Verified' && nextVer === 'Verified') verifiedDelta++;
          const countryObj = prev.countries.find((c) => c.code === p.countryCode);
          const policyOk = countryObj?.policyStatus === 'Approved';
          const isSuppressed = prev.suppressionList.some((s) => s.email.toLowerCase() === p.email.toLowerCase());
          return {
            ...p,
            verificationStatus: nextVer,
            emailVerified: isValid,
            websiteVerified: isValid,
            businessVerified: isValid,
            confidenceScore: isValid ? Math.max(p.confidenceScore, 91) : 28,
            lastVerifiedDate: new Date().toISOString().slice(0, 10),
            outreachEligibility:
              isValid && policyOk && !isSuppressed && p.outreachEligibility !== 'Do Not Contact' && p.outreachEligibility !== 'Unsubscribed'
                ? ('Eligible' as const)
                : p.outreachEligibility,
            pipelineStage:
              p.pipelineStage === 'Discovered' && isValid
                ? ('Verified' as const)
                : p.pipelineStage,
            timeline: [
              {
                id: `TL-${Date.now()}`,
                date: nowStr(),
                actor: 'Contact Enrichment Agent',
                title: isValid ? 'Verification Completed' : 'Invalid Contact Flagged',
                detail: 'Simulated DNS/MX, website, and register match completed.',
              },
              ...p.timeline,
            ],
          };
        });

        return {
          ...prev,
          pharmacies: nextPharmacies,
          auditLogs: [
            makeAudit('Contact Enrichment Agent', `Verified ${ids.length} pharmacy contacts`, `${ids.length} records`, 'Pending/Unverified', `${verifiedDelta} newly verified`),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Verification Completed', `Processed ${ids.length} pharmacy contact(s).`, 'success');
    },
    [addToast]
  );

  const movePharmacyStage = useCallback(
    (id: string, stage: PipelineStage) => {
      setState((prev) => {
        const target = prev.pharmacies.find((p) => p.id === id);
        if (!target) return prev;
        return {
          ...prev,
          pharmacies: prev.pharmacies.map((p) =>
            p.id === id ? { ...p, pipelineStage: stage, lastUpdated: new Date().toISOString().slice(0, 10) } : p
          ),
          auditLogs: [
            makeAudit(prev.currentUserEmail, 'Moved lead pipeline stage', target.name, target.pipelineStage, stage),
            ...prev.auditLogs,
          ],
        };
      });
    },
    []
  );

  const recalculateLeadScores = useCallback(
    (weights?: ScoringWeights) => {
      setState((prev) => {
        const w = weights || prev.scoringWeights;
        const totalW = w.businessRelevance + w.businessVerification + w.sourcingNeedSignal + w.engagementBehavior + w.contactQuality || 100;
        const updated = prev.pharmacies.map((p) => {
          const verPts = p.verificationStatus === 'Verified' ? 1 : p.verificationStatus === 'Pending' ? 0.5 : 0.1;
          const relPts = p.pharmacyType === 'Hospital-Affiliated Pharmacy' || p.pharmacyType === 'Independent Community Pharmacy' ? 0.95 : 0.8;
          const srcPts = p.countryCode === 'AT' || p.countryCode === 'DE' ? 0.9 : 0.75;
          const engPts = p.outreachStatus === 'Interested' ? 1 : p.outreachStatus === 'Responded' ? 0.85 : p.outreachStatus === 'Contacted' ? 0.5 : 0.25;
          const cntPts = p.emailVerified && p.phoneAvailable ? 0.95 : 0.5;
          const rawScore = Math.round(
            ((relPts * w.businessRelevance +
              verPts * w.businessVerification +
              srcPts * w.sourcingNeedSignal +
              engPts * w.engagementBehavior +
              cntPts * w.contactQuality) /
              totalW) *
              100
          );
          const clamped = Math.max(15, Math.min(99, rawScore));
          return {
            ...p,
            leadScore: clamped,
            leadClassification:
              clamped >= 82
                ? ('Hot Lead' as const)
                : clamped >= 65
                ? ('Warm Lead' as const)
                : p.verificationStatus === 'Invalid'
                ? ('Unqualified' as const)
                : ('Cold Lead' as const),
          };
        });
        return {
          ...prev,
          scoringWeights: w,
          pharmacies: updated,
          auditLogs: [
            makeAudit('Lead Qualification Agent', 'Recalculated all lead scores', '150+ Leads', 'Previous Weights', 'Updated Weights'),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Lead Scores Recalculated', 'Updated qualification tiers based on configured weights.', 'success');
    },
    [addToast]
  );

  const addSavedFilter = useCallback((name: string, country: string, status: string) => {
    setState((prev) => ({
      ...prev,
      savedPharmacyFilters: [...prev.savedPharmacyFilters, { id: `FLT-${Date.now()}`, name, country, status }],
    }));
  }, []);

  const updateCountry = useCallback(
    (code: string, patch: Partial<EUCountryData>) => {
      setState((prev) => {
        const current = prev.countries.find((c) => c.code === code);
        return {
          ...prev,
          countries: prev.countries.map((c) => (c.code === code ? { ...c, ...patch } : c)),
          auditLogs: current
            ? [
                makeAudit(
                  prev.currentUserEmail,
                  'Updated country expansion / policy',
                  current.name,
                  current.policyStatus,
                  patch.policyStatus || current.policyStatus
                ),
                ...prev.auditLogs,
              ]
            : prev.auditLogs,
        };
      });
      addToast('Country Settings Updated', `Saved configuration for ${code}.`, 'success');
    },
    [addToast]
  );

  const updateAgent = useCallback((id: string, patch: Partial<AIAgent>) => {
    setState((prev) => ({
      ...prev,
      agents: prev.agents.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    }));
  }, []);

  const runAgentSimulation = useCallback(
    (id: string) => {
      setState((prev) => {
        if (prev.emergencyPaused) return prev;
        return {
          ...prev,
          agents: prev.agents.map((a) =>
            a.id === id
              ? {
                  ...a,
                  status: 'Running',
                  tasksCompleted: a.tasksCompleted + 1,
                  lastExecution: nowStr(),
                  progress: 100,
                  recentLogs: [
                    { timestamp: new Date().toTimeString().slice(0, 5), message: `Executed manual test cycle successfully (${a.role}).`, outcome: 'Success' },
                    ...a.recentLogs.slice(0, 4),
                  ],
                }
              : a
          ),
          auditLogs: [
            makeAudit(prev.currentUserEmail, 'Executed AI agent simulation', id, 'Idle/Running', 'Completed Cycle'),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Agent Cycle Completed', 'Simulated execution finished and logs recorded.', 'success');
    },
    [addToast]
  );

  const addCampaign = useCallback(
    (campaign: Campaign) => {
      setState((prev) => ({
        ...prev,
        campaigns: [campaign, ...prev.campaigns],
        auditLogs: [
          makeAudit(prev.currentUserEmail, 'Created outreach campaign', campaign.name, 'New', campaign.status),
          ...prev.auditLogs,
        ],
      }));
      addToast('Campaign Saved', `${campaign.name} (${campaign.status}) added.`, 'success');
    },
    [addToast]
  );

  const updateCampaign = useCallback(
    (id: string, patch: Partial<Campaign>) => {
      setState((prev) => {
        const cur = prev.campaigns.find((c) => c.id === id);
        if (prev.emergencyPaused && patch.status === 'Running') {
          return prev;
        }
        return {
          ...prev,
          campaigns: prev.campaigns.map((c) => (c.id === id ? { ...c, ...patch } : c)),
          auditLogs: cur
            ? [makeAudit(prev.currentUserEmail, 'Updated campaign', cur.name, cur.status, patch.status || cur.status), ...prev.auditLogs]
            : prev.auditLogs,
        };
      });
    },
    []
  );

  const deleteCampaign = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        campaigns: prev.campaigns.filter((c) => c.id !== id),
      }));
      addToast('Campaign Deleted', 'Campaign removed from workspace.', 'info');
    },
    [addToast]
  );

  const simulateCampaignTick = useCallback(
    (id: string) => {
      setState((prev) => {
        if (prev.emergencyPaused) return prev;
        const camp = prev.campaigns.find((c) => c.id === id);
        if (!camp) return prev;
        const remaining = Math.max(0, camp.eligibleCount - camp.sentCount);
        const batch = Math.min(remaining || 4, 5);
        const newPositive = batch >= 3 ? 1 : 0;

        // Also update one matching pharmacy to Contacted/Interested and create an inbox reply if positive
        let updatedPharmacies = prev.pharmacies;
        let nextInbox = prev.inbox;
        const candidate = prev.pharmacies.find(
          (p) => p.countryCode === camp.targetCountryCode && p.outreachEligibility === 'Eligible' && p.outreachStatus === 'Not Contacted'
        );
        if (candidate) {
          updatedPharmacies = prev.pharmacies.map((p) =>
            p.id === candidate.id
              ? {
                  ...p,
                  outreachStatus: newPositive ? ('Interested' as const) : ('Contacted' as const),
                  pipelineStage: newPositive ? ('Responded' as const) : ('Contacted' as const),
                  leadScore: newPositive ? Math.min(98, p.leadScore + 12) : p.leadScore,
                }
              : p
          );
          if (newPositive) {
            const isDe = candidate.countryCode === 'AT' || candidate.countryCode === 'DE';
            nextInbox = [
              {
                id: `MSG-${Date.now().toString().slice(-4)}`,
                pharmacyId: candidate.id,
                pharmacyName: candidate.name,
                countryCode: candidate.countryCode,
                country: candidate.country,
                contactEmail: candidate.email,
                subject: `Re: ${camp.subject}`,
                folder: 'Interested',
                language: isDe ? 'German' : 'English',
                sentiment: 'Positive',
                intent: 'Interested in medicine sourcing & registration',
                aiSummary: `Simulated response from ${candidate.name} expressing interest in Pharmawood sourcing.`,
                suggestedReply: isDe
                  ? `Sehr geehrte Damen und Herren der ${candidate.name},\n\nvielen Dank für Ihr Interesse! Gerne senden wir Ihnen den Registrierungslink: https://portal.pharmawood.example/register/${candidate.id.toLowerCase()}`
                  : `Dear ${candidate.name} Team,\n\nThank you for your interest. Please start registration here: https://portal.pharmawood.example/register/${candidate.id.toLowerCase()}`,
                recommendedScoreDelta: 12,
                assignedTo: camp.owner,
                resolved: false,
                unread: true,
                lastActivity: nowStr(),
                internalNotes: [],
                messages: [
                  {
                    id: `M-OUT-${Date.now()}`,
                    sender: camp.senderName,
                    senderEmail: camp.replyTo,
                    direction: 'outbound',
                    timestamp: nowStr(),
                    body: camp.subject,
                  },
                  {
                    id: `M-IN-${Date.now()}`,
                    sender: candidate.name,
                    senderEmail: candidate.email,
                    direction: 'inbound',
                    timestamp: nowStr(),
                    body: isDe
                      ? `Sehr geehrtes Pharmawood-Team, vielen Dank für die Vorstellung. Wir interessieren uns für die Beschaffung bei Engpässen und bitten um den Registrierungslink.`
                      : `Hello Pharmawood team, thank you for reaching out. We are interested in exploring medicine sourcing and registration.`,
                  },
                ],
              },
              ...prev.inbox,
            ];
          }
        }

        return {
          ...prev,
          pharmacies: updatedPharmacies,
          inbox: nextInbox,
          campaigns: prev.campaigns.map((c) =>
            c.id === id
              ? {
                  ...c,
                  sentCount: c.sentCount + batch,
                  deliveredCount: c.deliveredCount + batch,
                  replyCount: c.replyCount + newPositive,
                  positiveReplyCount: c.positiveReplyCount + newPositive,
                  qualifiedCount: c.qualifiedCount + newPositive,
                }
              : c
          ),
          countries: prev.countries.map((co) =>
            co.code === camp.targetCountryCode
              ? {
                  ...co,
                  emailsSent: co.emailsSent + batch,
                  interested: co.interested + newPositive,
                }
              : co
          ),
          deliverability: {
            ...prev.deliverability,
            dailyUsed: Math.min(prev.deliverability.dailyLimit, prev.deliverability.dailyUsed + batch),
          },
          auditLogs: [
            makeAudit('Outreach Execution Agent', `Simulated batch send (${batch} emails)`, camp.name, `${camp.sentCount} sent`, `${camp.sentCount + batch} sent`),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Simulated Batch Dispatched', 'Delivery metrics & inbox updated.', 'success');
    },
    [addToast]
  );

  const addTemplate = useCallback(
    (tpl: EmailTemplate) => {
      setState((prev) => ({ ...prev, templates: [tpl, ...prev.templates] }));
      addToast('Template Saved', `${tpl.name} added to studio.`, 'success');
    },
    [addToast]
  );

  const updateTemplate = useCallback(
    (id: string, patch: Partial<EmailTemplate>) => {
      setState((prev) => ({
        ...prev,
        templates: prev.templates.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      }));
      addToast('Template Updated', 'Changes persisted locally.', 'success');
    },
    [addToast]
  );

  const updateSequence = useCallback((id: string, patch: Partial<OutreachSequence>) => {
    setState((prev) => ({
      ...prev,
      sequences: prev.sequences.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  }, []);

  const replyToConversation = useCallback(
    (id: string, body: string) => {
      setState((prev) => {
        const conv = prev.inbox.find((c) => c.id === id);
        if (!conv) return prev;
        return {
          ...prev,
          inbox: prev.inbox.map((c) =>
            c.id === id
              ? {
                  ...c,
                  unread: false,
                  lastActivity: nowStr(),
                  messages: [
                    ...c.messages,
                    {
                      id: `M-REPLY-${Date.now()}`,
                      sender: prev.currentUserEmail,
                      senderEmail: 'partners@pharmawood.example',
                      direction: 'outbound',
                      timestamp: nowStr(),
                      body,
                    },
                  ],
                }
              : c
          ),
          auditLogs: [
            makeAudit(prev.currentUserEmail, 'Sent simulated inbox reply', conv.pharmacyName, 'Unread', 'Replied'),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Simulated Reply Sent', 'Message logged in conversation thread.', 'success');
    },
    [addToast]
  );

  const updateConversation = useCallback((id: string, patch: Partial<InboxConversation>) => {
    setState((prev) => ({
      ...prev,
      inbox: prev.inbox.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  }, []);

  const convertConversationToLead = useCallback(
    (id: string) => {
      setState((prev) => {
        const conv = prev.inbox.find((c) => c.id === id);
        if (!conv) return prev;
        return {
          ...prev,
          pharmacies: prev.pharmacies.map((p) =>
            p.id === conv.pharmacyId
              ? {
                  ...p,
                  outreachStatus: 'Interested',
                  pipelineStage: 'Qualified',
                  leadClassification: 'Hot Lead',
                  leadScore: Math.min(99, p.leadScore + Math.max(8, conv.recommendedScoreDelta)),
                }
              : p
          ),
          inbox: prev.inbox.map((c) => (c.id === id ? { ...c, unread: false, resolved: true } : c)),
          auditLogs: [
            makeAudit(prev.currentUserEmail, 'Converted inbox reply to Qualified Lead', conv.pharmacyName, 'Responded', 'Qualified'),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Converted to Qualified Lead', 'Pharmacy moved to Qualified stage in pipeline.', 'success');
    },
    [addToast]
  );

  const suppressFromConversation = useCallback(
    (id: string, reason: SuppressionRecord['reason'] = 'Unsubscribed') => {
      setState((prev) => {
        const conv = prev.inbox.find((c) => c.id === id);
        if (!conv) return prev;
        const newSup: SuppressionRecord = {
          id: `SUP-${Date.now().toString().slice(-4)}`,
          pharmacyName: conv.pharmacyName,
          email: conv.contactEmail,
          country: conv.country,
          reason,
          addedBy: prev.currentUserEmail,
          dateAdded: new Date().toISOString().slice(0, 10),
        };
        return {
          ...prev,
          suppressionList: [newSup, ...prev.suppressionList],
          pharmacies: prev.pharmacies.map((p) =>
            p.id === conv.pharmacyId
              ? { ...p, outreachEligibility: 'Unsubscribed', outreachStatus: 'Unsubscribed' }
              : p
          ),
          inbox: prev.inbox.map((c) => (c.id === id ? { ...c, resolved: true, unread: false } : c)),
          auditLogs: [
            makeAudit(prev.currentUserEmail, 'Added contact to suppression list', conv.contactEmail, 'Eligible', reason, 'Warning'),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Added to Suppression List', 'All further outreach halted for this contact.', 'warning');
    },
    [addToast]
  );

  const createRegistrationInvite = useCallback(
    (pharmacyId: string, campaignId = 'CMP-001'): RegistrationRecord | null => {
      let created: RegistrationRecord | null = null;
      setState((prev) => {
        const ph = prev.pharmacies.find((p) => p.id === pharmacyId);
        if (!ph) return prev;
        const camp = prev.campaigns.find((c) => c.id === campaignId);
        const rec: RegistrationRecord = {
          id: `REG-${String(prev.registrations.length + 1).padStart(4, '0')}`,
          pharmacyId: ph.id,
          pharmacyName: ph.name,
          countryCode: ph.countryCode,
          country: ph.country,
          contactEmail: ph.email,
          registrationDate: new Date().toISOString().slice(0, 10),
          source: 'Manual / AI Invitation',
          campaignId: camp?.id || 'CMP-001',
          campaignName: camp?.name || 'Direct Acquisition',
          progress: 15,
          assignedOwner: ph.assignedOwner,
          lastInteraction: new Date().toISOString().slice(0, 10),
          status: 'Invitation Sent',
          demoInviteLink: `https://portal.pharmawood.example/register/${ph.id.toLowerCase()}`,
          submittedInfo: {
            legalEntity: `${ph.name} GmbH`,
            pharmacyLicenseRef: `${ph.countryCode}-AP-${Math.floor(1000 + Math.random() * 8999)}`,
            vatNumber: `${ph.countryCode}U${Math.floor(100000 + Math.random() * 899999)}`,
            primaryInterest: 'Medicine Sourcing & Stock Balancing',
          },
          notes: ['Registration invitation link generated in demonstration mode.'],
        };
        created = rec;
        return {
          ...prev,
          registrations: [rec, ...prev.registrations],
          pharmacies: prev.pharmacies.map((p) =>
            p.id === ph.id ? { ...p, registrationStatus: 'Invitation Sent', pipelineStage: 'Registration Pending' } : p
          ),
          auditLogs: [
            makeAudit('Registration Assistant Agent', 'Generated registration invite', ph.name, ph.registrationStatus, 'Invitation Sent'),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Registration Invitation Created', 'Demo registration link ready to copy.', 'success');
      return created;
    },
    [addToast]
  );

  const updateRegistration = useCallback(
    (id: string, patch: Partial<RegistrationRecord>) => {
      setState((prev) => {
        const reg = prev.registrations.find((r) => r.id === id);
        if (!reg) return prev;
        const nextStatus = patch.status || reg.status;
        const nextPharmacies = prev.pharmacies.map((p) =>
          p.id === reg.pharmacyId
            ? {
                ...p,
                registrationStatus: nextStatus,
                pipelineStage:
                  nextStatus === 'Onboarding Completed'
                    ? ('Onboarded' as const)
                    : nextStatus === 'Registered'
                    ? ('Registered' as const)
                    : p.pipelineStage,
              }
            : p
        );
        return {
          ...prev,
          registrations: prev.registrations.map((r) => (r.id === id ? { ...r, ...patch } : r)),
          pharmacies: nextPharmacies,
          auditLogs: [
            makeAudit(prev.currentUserEmail, 'Updated registration record', reg.pharmacyName, reg.status, nextStatus),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Registration Updated', 'Status synced across dashboard KPIs.', 'success');
    },
    [addToast]
  );

  const simulateRegistrationWebhook = useCallback(
    (id?: string) => {
      setState((prev) => {
        const target =
          (id ? prev.registrations.find((r) => r.id === id) : undefined) ||
          prev.registrations.find((r) => r.status !== 'Registered' && r.status !== 'Onboarding Completed') ||
          prev.registrations[0];
        if (!target) return prev;

        const alreadyOnboarding = prev.onboardingCases.some((o) => o.pharmacyId === target.pharmacyId);
        const newOnboarding: OnboardingCase | null = alreadyOnboarding
          ? null
          : {
              id: `ONB-${String(prev.onboardingCases.length + 1).padStart(3, '0')}`,
              pharmacyId: target.pharmacyId,
              pharmacyName: target.pharmacyName,
              countryCode: target.countryCode,
              country: target.country,
              contactEmail: target.contactEmail,
              assignedOwner: target.assignedOwner,
              startedDate: new Date().toISOString().slice(0, 10),
              status: 'In Progress',
              steps: [
                'Welcome message sent',
                'Business information collected',
                'Registration status confirmed',
                'Required business verification reviewed',
                'Platform introduction provided',
                'Medicine sourcing workflow explained',
                'Stock offering workflow explained',
                'Frequently asked questions answered',
                'First platform activity recorded',
                'Onboarding completed',
              ].map((label, sIdx) => ({
                id: `STEP-W-${Date.now()}-${sIdx}`,
                label,
                completed: sIdx < 3,
                completedAt: sIdx < 3 ? new Date().toISOString().slice(0, 10) : undefined,
              })),
              chatTranscript: [
                {
                  id: `CW-${Date.now()}`,
                  sender: 'ai',
                  text: `Registration webhook received for ${target.pharmacyName}. Welcome briefing prepared and awaiting verification sign-off.`,
                  timestamp: new Date().toTimeString().slice(0, 5),
                },
              ],
            };

        return {
          ...prev,
          registrations: prev.registrations.map((r) =>
            r.id === target.id
              ? { ...r, status: 'Registered', progress: 95, lastInteraction: new Date().toISOString().slice(0, 10) }
              : r
          ),
          pharmacies: prev.pharmacies.map((p) =>
            p.id === target.pharmacyId
              ? { ...p, registrationStatus: 'Registered', pipelineStage: 'Registered' }
              : p
          ),
          campaigns: prev.campaigns.map((c) =>
            c.id === target.campaignId ? { ...c, registeredCount: c.registeredCount + 1 } : c
          ),
          countries: prev.countries.map((co) =>
            co.code === target.countryCode ? { ...co, registered: co.registered + 1 } : co
          ),
          onboardingCases: newOnboarding ? [newOnboarding, ...prev.onboardingCases] : prev.onboardingCases,
          notifications: [
            {
              id: `NTF-${Date.now()}`,
              title: 'Registration completed (Webhook)',
              message: `${target.pharmacyName} completed registration and entered Onboarding.`,
              type: 'success',
              timestamp: 'Just now',
              read: false,
              targetSection: 'onboarding',
            },
            ...prev.notifications,
          ],
          auditLogs: [
            makeAudit('Registration Assistant Agent', 'Simulated registration webhook event', target.pharmacyName, target.status, 'Registered'),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Registration Webhook Received', 'Pharmacy marked Registered & moved into Onboarding.', 'success');
    },
    [addToast]
  );

  const toggleOnboardingStep = useCallback((caseId: string, stepId: string) => {
    setState((prev) => {
      const target = prev.onboardingCases.find((o) => o.id === caseId);
      if (!target) return prev;
      const updatedSteps = target.steps.map((s) =>
        s.id === stepId
          ? { ...s, completed: !s.completed, completedAt: !s.completed ? new Date().toISOString().slice(0, 10) : undefined }
          : s
      );
      const allDone = updatedSteps.every((s) => s.completed);
      const nextStatus = allDone ? 'Completed' : target.status === 'Escalated to Specialist' ? 'Escalated to Specialist' : 'In Progress';

      return {
        ...prev,
        onboardingCases: prev.onboardingCases.map((o) =>
          o.id === caseId ? { ...o, steps: updatedSteps, status: nextStatus } : o
        ),
        pharmacies: allDone
          ? prev.pharmacies.map((p) =>
              p.id === target.pharmacyId
                ? { ...p, registrationStatus: 'Onboarding Completed', pipelineStage: 'Onboarded' }
                : p
            )
          : prev.pharmacies,
        registrations: allDone
          ? prev.registrations.map((r) =>
              r.pharmacyId === target.pharmacyId ? { ...r, status: 'Onboarding Completed', progress: 100 } : r
            )
          : prev.registrations,
      };
    });
  }, []);

  const addOnboardingChatMessage = useCallback(
    (caseId: string, sender: 'pharmacy' | 'ai' | 'specialist', text: string) => {
      setState((prev) => ({
        ...prev,
        onboardingCases: prev.onboardingCases.map((o) =>
          o.id === caseId
            ? {
                ...o,
                chatTranscript: [
                  ...o.chatTranscript,
                  { id: `CHT-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`, sender, text, timestamp: new Date().toTimeString().slice(0, 5) },
                ],
              }
            : o
        ),
      }));
    },
    []
  );

  const escalateOnboardingCase = useCallback(
    (caseId: string) => {
      setState((prev) => {
        const target = prev.onboardingCases.find((o) => o.id === caseId);
        if (!target) return prev;
        return {
          ...prev,
          onboardingCases: prev.onboardingCases.map((o) =>
            o.id === caseId ? { ...o, status: 'Escalated to Specialist' } : o
          ),
          auditLogs: [
            makeAudit('Onboarding Support Agent', 'Escalated licensing/regulatory inquiry to human specialist', target.pharmacyName, target.status, 'Escalated to Specialist', 'Warning'),
            ...prev.auditLogs,
          ],
        };
      });
      addToast('Escalated to Specialist', 'Human compliance specialist notified for eligibility review.', 'warning');
    },
    [addToast]
  );

  const addKnowledgeArticle = useCallback(
    (article: KnowledgeArticle) => {
      setState((prev) => ({ ...prev, knowledgeBase: [article, ...prev.knowledgeBase] }));
      addToast('Knowledge Article Saved', `${article.title} (${article.status})`, 'success');
    },
    [addToast]
  );

  const updateKnowledgeArticle = useCallback(
    (id: string, patch: Partial<KnowledgeArticle>) => {
      setState((prev) => ({
        ...prev,
        knowledgeBase: prev.knowledgeBase.map((k) => (k.id === id ? { ...k, ...patch } : k)),
      }));
      addToast('Knowledge Base Updated', 'Article changes saved.', 'success');
    },
    [addToast]
  );

  const deleteKnowledgeArticle = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      knowledgeBase: prev.knowledgeBase.filter((k) => k.id !== id),
    }));
  }, []);

  const addTask = useCallback(
    (task: FollowUpTask) => {
      setState((prev) => ({ ...prev, tasks: [task, ...prev.tasks] }));
      addToast('Task Created', task.title, 'success');
    },
    [addToast]
  );

  const updateTask = useCallback((id: string, patch: Partial<FollowUpTask>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
  }, []);

  const addSuppression = useCallback(
    (record: Omit<SuppressionRecord, 'id' | 'dateAdded'>) => {
      setState((prev) => ({
        ...prev,
        suppressionList: [
          { ...record, id: `SUP-${Date.now().toString().slice(-4)}`, dateAdded: new Date().toISOString().slice(0, 10) },
          ...prev.suppressionList,
        ],
        auditLogs: [
          makeAudit(prev.currentUserEmail, 'Added suppression entry', record.email, 'Active', record.reason, 'Warning'),
          ...prev.auditLogs,
        ],
      }));
      addToast('Suppression Added', `${record.email} will be excluded from all outreach.`, 'warning');
    },
    [addToast]
  );

  const removeSuppression = useCallback(
    (id: string) => {
      setState((prev) => {
        const target = prev.suppressionList.find((s) => s.id === id);
        return {
          ...prev,
          suppressionList: prev.suppressionList.filter((s) => s.id !== id),
          auditLogs: target
            ? [makeAudit(prev.currentUserEmail, 'Removed suppression entry', target.email, target.reason, 'Removed'), ...prev.auditLogs]
            : prev.auditLogs,
        };
      });
      addToast('Suppression Removed', 'Entry removed after confirmation.', 'info');
    },
    [addToast]
  );

  const runDeliverabilityDiagnostics = useCallback(() => {
    setState((prev) => ({
      ...prev,
      deliverability: {
        ...prev.deliverability,
        readinessScore: 95,
        checks: prev.deliverability.checks.map((c) => ({
          ...c,
          status: 'Configured',
          lastChecked: nowStr(),
        })),
      },
      auditLogs: [
        makeAudit('Deliverability Monitoring Agent', 'Executed DNS & Deliverability Diagnostics', prev.deliverability.domain, 'Score 91', 'Score 95'),
        ...prev.auditLogs,
      ],
    }));
    addToast('Diagnostics Complete', 'Simulated SPF, DKIM, DMARC & Suppression checks verified.', 'success');
  }, [addToast]);

  const updateDeliverability = useCallback((patch: Partial<DeliverabilityState>) => {
    setState((prev) => ({ ...prev, deliverability: { ...prev.deliverability, ...patch } }));
  }, []);

  const updateIntegration = useCallback(
    (id: string, patch: Partial<IntegrationItem>) => {
      setState((prev) => {
        const cur = prev.integrations.find((i) => i.id === id);
        return {
          ...prev,
          integrations: prev.integrations.map((i) => (i.id === id ? { ...i, ...patch } : i)),
          auditLogs: cur
            ? [makeAudit(prev.currentUserEmail, 'Updated integration configuration', cur.name, cur.status, patch.status || cur.status), ...prev.auditLogs]
            : prev.auditLogs,
        };
      });
    },
    []
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const deleteNotification = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.filter((n) => n.id !== id),
    }));
  }, []);

  const addTeamMember = useCallback(
    (member: TeamMember) => {
      setState((prev) => ({ ...prev, team: [member, ...prev.team] }));
      addToast('Team Member Added', `${member.name} (${member.role}) added.`, 'success');
    },
    [addToast]
  );

  const updateTeamMember = useCallback((id: string, patch: Partial<TeamMember>) => {
    setState((prev) => ({
      ...prev,
      team: prev.team.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  }, []);

  const removeTeamMember = useCallback((id: string) => {
    setState((prev) => ({ ...prev, team: prev.team.filter((m) => m.id !== id) }));
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<AppSettings>) => {
      setState((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...patch },
        auditLogs: [
          makeAudit(prev.currentUserEmail, 'Updated application settings', 'Workspace Settings', 'Saved', 'Updated'),
          ...prev.auditLogs,
        ],
      }));
      addToast('Settings Saved', 'Workspace configuration persisted in browser storage.', 'success');
    },
    [addToast]
  );

  const resetDemoData = useCallback(() => {
    const fresh = buildDefaultState();
    fresh.isAuthenticated = true;
    fresh.language = state.language;
    setState(fresh);
    addToast('Demo Data Reset', 'All pharmacies, campaigns, and analytics restored to defaults.', 'info');
  }, [addToast, state.language]);

  const kpis = useMemo(() => {
    const totalDiscovered = state.pharmacies.length;
    const verifiedContacts = state.pharmacies.filter((p) => p.verificationStatus === 'Verified').length;
    const eligibleContacts = state.pharmacies.filter((p) => p.outreachEligibility === 'Eligible').length;
    const emailsSent = state.campaigns.reduce((sum, c) => sum + c.sentCount, 0);
    const positiveResponses = state.campaigns.reduce((sum, c) => sum + c.positiveReplyCount, 0);
    const qualifiedLeads = state.pharmacies.filter((p) => p.leadScore >= 75).length;
    const pendingRegistrations = state.registrations.filter(
      (r) =>
        r.status === 'Invitation Sent' ||
        r.status === 'Registration Started' ||
        r.status === 'Information Pending' ||
        r.status === 'Verification Pending' ||
        r.status === 'Requires Review'
    ).length;
    const completedRegistrations = state.registrations.filter(
      (r) => r.status === 'Registered' || r.status === 'Onboarding Completed'
    ).length;
    const activeCampaigns = state.campaigns.filter((c) => c.status === 'Running').length;
    const onboardingCompleted = state.onboardingCases.filter((o) => o.status === 'Completed').length;
    const conversionRate = emailsSent > 0 ? Number(((completedRegistrations / emailsSent) * 100).toFixed(1)) : 0;

    return {
      totalDiscovered,
      verifiedContacts,
      eligibleContacts,
      emailsSent,
      positiveResponses,
      qualifiedLeads,
      pendingRegistrations,
      completedRegistrations,
      activeCampaigns,
      conversionRate,
      onboardingCompleted,
    };
  }, [state.pharmacies, state.campaigns, state.registrations, state.onboardingCases]);

  const value: AppContextValue = {
    ...state,
    t: translations[state.language],
    sidebarCollapsed,
    setSidebarCollapsed,
    selectedPharmacyId,
    setSelectedPharmacyId,
    databaseCountryFilter,
    setDatabaseCountryFilter,
    toasts,
    addToast,
    dismissToast,
    guidedDemoOpen,
    setGuidedDemoOpen,
    login,
    logout,
    switchRole,
    setLanguage,
    navigate,
    setDateRange,
    triggerEmergencyPause,
    resumeAutomation,
    startAllAutomation,
    logAudit,
    addDiscoveredPharmacies,
    addPharmacy,
    updatePharmacy,
    deletePharmacy,
    verifyPharmacies,
    movePharmacyStage,
    recalculateLeadScores,
    addSavedFilter,
    updateCountry,
    updateAgent,
    runAgentSimulation,
    addCampaign,
    updateCampaign,
    deleteCampaign,
    simulateCampaignTick,
    addTemplate,
    updateTemplate,
    updateSequence,
    replyToConversation,
    updateConversation,
    convertConversationToLead,
    suppressFromConversation,
    createRegistrationInvite,
    updateRegistration,
    simulateRegistrationWebhook,
    toggleOnboardingStep,
    addOnboardingChatMessage,
    escalateOnboardingCase,
    addKnowledgeArticle,
    updateKnowledgeArticle,
    deleteKnowledgeArticle,
    addTask,
    updateTask,
    deleteTask,
    addSuppression,
    removeSuppression,
    runDeliverabilityDiagnostics,
    updateDeliverability,
    updateIntegration,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    addTeamMember,
    updateTeamMember,
    removeTeamMember,
    updateSettings,
    resetDemoData,
    kpis,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
