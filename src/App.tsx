import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthScreen } from './components/AuthScreen';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { ToastContainer } from './components/ToastContainer';
import { GuidedDemoModal } from './components/GuidedDemoModal';
import { PharmacyDetailDrawer } from './components/PharmacyDetailDrawer';

import { OverviewDashboard } from './pages/OverviewDashboard';
import { AICommandCenter } from './pages/AICommandCenter';
import { PharmacyDiscovery } from './pages/PharmacyDiscovery';
import { PharmacyDatabase } from './pages/PharmacyDatabase';
import { ContactVerification } from './pages/ContactVerification';
import { EUCoverageMap } from './pages/EUCoverageMap';
import { LeadQualification } from './pages/LeadQualification';
import { CampaignsPage } from './pages/CampaignsPage';
import { EmailStudio } from './pages/EmailStudio';
import { SequenceBuilder } from './pages/SequenceBuilder';
import { AIInbox } from './pages/AIInbox';
import { RegistrationsPage } from './pages/RegistrationsPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { FollowUpTasks } from './pages/FollowUpTasks';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { OutreachPlanning } from './pages/OutreachPlanning';
import { DeliverabilityCenter } from './pages/DeliverabilityCenter';
import { ReportsCenter } from './pages/ReportsCenter';
import { ComplianceCenter } from './pages/ComplianceCenter';
import { AIConfiguration } from './pages/AIConfiguration';
import { IntegrationsHub } from './pages/IntegrationsHub';
import { AuditLogsPage } from './pages/AuditLogsPage';
import { TeamManagement } from './pages/TeamManagement';
import { SettingsPage } from './pages/SettingsPage';

const MainShell: React.FC = () => {
  const { isAuthenticated, activeSection, sidebarCollapsed } = useApp();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  if (!isAuthenticated) {
    return (
      <>
        <AuthScreen />
        <ToastContainer />
      </>
    );
  }

  const renderPage = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewDashboard />;
      case 'command-center':
        return <AICommandCenter />;
      case 'discovery':
        return <PharmacyDiscovery />;
      case 'database':
        return <PharmacyDatabase />;
      case 'verification':
        return <ContactVerification />;
      case 'eu-map':
        return <EUCoverageMap />;
      case 'lead-qualification':
        return <LeadQualification />;
      case 'campaigns':
        return <CampaignsPage />;
      case 'email-studio':
        return <EmailStudio />;
      case 'sequences':
        return <SequenceBuilder />;
      case 'ai-inbox':
        return <AIInbox />;
      case 'registrations':
        return <RegistrationsPage />;
      case 'onboarding':
        return <OnboardingPage />;
      case 'tasks':
        return <FollowUpTasks />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'planning':
        return <OutreachPlanning />;
      case 'deliverability':
        return <DeliverabilityCenter />;
      case 'reports':
        return <ReportsCenter />;
      case 'compliance':
        return <ComplianceCenter />;
      case 'ai-config':
        return <AIConfiguration />;
      case 'integrations':
        return <IntegrationsHub />;
      case 'audit-logs':
        return <AuditLogsPage />;
      case 'team':
        return <TeamManagement />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <OverviewDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#EDF3F1] text-[#243A40] flex">
      <Sidebar mobileOpen={mobileNavOpen} onCloseMobile={() => setMobileNavOpen(false)} />

      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[256px]'
        }`}
      >
        <TopHeader onOpenMobileNav={() => setMobileNavOpen(true)} />

        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[1600px] mx-auto"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <PharmacyDetailDrawer />
      <GuidedDemoModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainShell />
    </AppProvider>
  );
}
