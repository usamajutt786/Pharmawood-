import { AppLanguage, NavSectionId } from '../types/pharmawood';

export interface TranslationBundle {
  brandName: string;
  demoModeBadge: string;
  emergencyPause: string;
  resumeAutomation: string;
  systemPausedBanner: string;
  searchPlaceholder: string;
  guidedDemo: string;
  sections: {
    workspace: string;
    acquisition: string;
    conversion: string;
    intelligence: string;
    configuration: string;
  };
  nav: Record<NavSectionId, string>;
  common: {
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    add: string;
    exportCsv: string;
    printReport: string;
    filter: string;
    reset: string;
    actions: string;
    status: string;
    country: string;
    city: string;
    all: string;
    close: string;
    confirm: string;
    viewDetails: string;
    refresh: string;
    apply: string;
  };
  kpis: {
    discovered: string;
    verified: string;
    eligible: string;
    emailsSent: string;
    positiveReplies: string;
    qualifiedLeads: string;
    pendingRegistrations: string;
    completedRegistrations: string;
    activeCampaigns: string;
    conversionRate: string;
  };
  auth: {
    title: string;
    subtitle: string;
    emailLabel: string;
    passwordLabel: string;
    roleLabel: string;
    signIn: string;
    forgotPassword: string;
    resetPassword: string;
    backToLogin: string;
    demoNotice: string;
  };
}

export const translations: Record<AppLanguage, TranslationBundle> = {
  en: {
    brandName: 'Pharmawood',
    demoModeBadge: 'Demonstration Mode',
    emergencyPause: 'Emergency Pause',
    resumeAutomation: 'Resume Automation',
    systemPausedBanner: 'Automation & simulated outreach paused globally. Confirmation required to resume.',
    searchPlaceholder: 'Search pharmacies, campaigns, leads, registrations...',
    guidedDemo: 'Guided Walkthrough',
    sections: {
      workspace: 'Workspace',
      acquisition: 'Acquisition',
      conversion: 'Conversion',
      intelligence: 'Intelligence',
      configuration: 'Configuration',
    },
    nav: {
      overview: 'Overview',
      'command-center': 'AI Command Center',
      discovery: 'Pharmacy Discovery',
      database: 'Pharmacy Database',
      verification: 'Contact Verification',
      'eu-map': 'EU Coverage Map',
      'lead-qualification': 'Lead Qualification',
      campaigns: 'Campaigns',
      'email-studio': 'Email Templates & Studio',
      sequences: 'Outreach Sequences',
      'ai-inbox': 'AI Inbox',
      registrations: 'Registration Management',
      onboarding: 'Pharmacy Onboarding',
      tasks: 'Follow-up Tasks',
      analytics: 'Campaign Analytics',
      planning: 'Outreach Planning',
      deliverability: 'Email Deliverability',
      reports: 'Reports',
      compliance: 'Compliance Center',
      'ai-config': 'AI Agent Configuration',
      integrations: 'Integrations',
      'audit-logs': 'Activity & Audit Logs',
      team: 'Team Management',
      settings: 'Settings',
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      add: 'Add',
      exportCsv: 'Export CSV',
      printReport: 'Print / PDF',
      filter: 'Filter',
      reset: 'Reset',
      actions: 'Actions',
      status: 'Status',
      country: 'Country',
      city: 'City',
      all: 'All',
      close: 'Close',
      confirm: 'Confirm',
      viewDetails: 'View Details',
      refresh: 'Refresh',
      apply: 'Apply',
    },
    kpis: {
      discovered: 'Discovered Pharmacies',
      verified: 'Verified Contacts',
      eligible: 'Eligible Outreach Contacts',
      emailsSent: 'Emails Sent',
      positiveReplies: 'Positive Responses',
      qualifiedLeads: 'Qualified Leads',
      pendingRegistrations: 'Pending Registrations',
      completedRegistrations: 'Completed Registrations',
      activeCampaigns: 'Active Campaigns',
      conversionRate: 'Conversion Rate',
    },
    auth: {
      title: 'European Pharmacy Acquisition & Outreach',
      subtitle: 'Sign in to the Pharmawood B2B Marketplace Automation Suite',
      emailLabel: 'Work Email',
      passwordLabel: 'Password',
      roleLabel: 'Demonstration Role',
      signIn: 'Access Platform',
      forgotPassword: 'Forgot password?',
      resetPassword: 'Reset Password',
      backToLogin: 'Back to Sign In',
      demoNotice: 'Interactive demonstration environment using local browser simulation data.',
    },
  },
  de: {
    brandName: 'Pharmawood',
    demoModeBadge: 'Demonstrationsmodus',
    emergencyPause: 'Notfall-Stopp',
    resumeAutomation: 'Automatisierung fortsetzen',
    systemPausedBanner: 'Automatisierung und simulierter Versand global pausiert. Bestätigung zum Fortsetzen erforderlich.',
    searchPlaceholder: 'Apotheken, Kampagnen, Leads, Registrierungen suchen...',
    guidedDemo: 'Geführte Demo',
    sections: {
      workspace: 'Arbeitsbereich',
      acquisition: 'Akquise',
      conversion: 'Konversion',
      intelligence: 'Analyse',
      configuration: 'Konfiguration',
    },
    nav: {
      overview: 'Übersicht',
      'command-center': 'KI-Kommandozentrale',
      discovery: 'Apotheken-Recherche',
      database: 'Apotheken-Datenbank',
      verification: 'Kontaktverifizierung',
      'eu-map': 'EU-Abdeckungskarte',
      'lead-qualification': 'Lead-Qualifizierung',
      campaigns: 'Kampagnen',
      'email-studio': 'E-Mail-Vorlagen & Studio',
      sequences: 'Outreach-Sequenzen',
      'ai-inbox': 'KI-Posteingang',
      registrations: 'Registrierungen',
      onboarding: 'Apotheken-Onboarding',
      tasks: 'Nachfassaufgaben',
      analytics: 'Kampagnenanalytik',
      planning: 'Outreach-Planung',
      deliverability: 'E-Mail-Zustellbarkeit',
      reports: 'Berichte & Export',
      compliance: 'Compliance-Zentrum',
      'ai-config': 'KI-Agenten-Konfiguration',
      integrations: 'Integrationen',
      'audit-logs': 'Aktivitäts- & Audit-Logs',
      team: 'Teamverwaltung',
      settings: 'Einstellungen',
    },
    common: {
      save: 'Speichern',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      add: 'Hinzufügen',
      exportCsv: 'CSV exportieren',
      printReport: 'Drucken / PDF',
      filter: 'Filtern',
      reset: 'Zurücksetzen',
      actions: 'Aktionen',
      status: 'Status',
      country: 'Land',
      city: 'Stadt',
      all: 'Alle',
      close: 'Schließen',
      confirm: 'Bestätigen',
      viewDetails: 'Details ansehen',
      refresh: 'Aktualisieren',
      apply: 'Anwenden',
    },
    kpis: {
      discovered: 'Gefundene Apotheken',
      verified: 'Verifizierte Kontakte',
      eligible: 'Zulässige Kontakte',
      emailsSent: 'Gesendete E-Mails',
      positiveReplies: 'Positive Antworten',
      qualifiedLeads: 'Qualifizierte Leads',
      pendingRegistrations: 'Ausstehende Registrierungen',
      completedRegistrations: 'Abgeschlossene Registrierungen',
      activeCampaigns: 'Aktive Kampagnen',
      conversionRate: 'Konversionsrate',
    },
    auth: {
      title: 'Europäische Apotheken-Akquise & Outreach',
      subtitle: 'Anmeldung bei der Pharmawood B2B-Marktplatz-Automatisierungsplattform',
      emailLabel: 'Geschäftliche E-Mail',
      passwordLabel: 'Passwort',
      roleLabel: 'Demonstrationsrolle',
      signIn: 'Plattform öffnen',
      forgotPassword: 'Passwort vergessen?',
      resetPassword: 'Passwort zurücksetzen',
      backToLogin: 'Zurück zur Anmeldung',
      demoNotice: 'Interaktive Demonstrationsumgebung mit lokalen Simulationsdaten im Browser.',
    },
  },
};
