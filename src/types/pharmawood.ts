export type AppLanguage = 'en' | 'de';

export type UserRole = 'Administrator' | 'Campaign Manager' | 'Compliance Reviewer' | 'Analyst';

export type NavSectionId =
  | 'overview'
  | 'command-center'
  | 'discovery'
  | 'database'
  | 'verification'
  | 'eu-map'
  | 'lead-qualification'
  | 'campaigns'
  | 'email-studio'
  | 'sequences'
  | 'ai-inbox'
  | 'registrations'
  | 'onboarding'
  | 'tasks'
  | 'analytics'
  | 'planning'
  | 'deliverability'
  | 'reports'
  | 'compliance'
  | 'ai-config'
  | 'integrations'
  | 'audit-logs'
  | 'team'
  | 'settings';

export type VerificationStatus =
  | 'Verified'
  | 'Pending'
  | 'Unverified'
  | 'Invalid'
  | 'Duplicate'
  | 'Requires Review';

export type OutreachEligibility =
  | 'Eligible'
  | 'Pending Review'
  | 'Restricted'
  | 'Do Not Contact'
  | 'Unsubscribed';

export type OutreachStatus =
  | 'Not Contacted'
  | 'Queued'
  | 'Contacted'
  | 'Responded'
  | 'Interested'
  | 'Bounced'
  | 'Unsubscribed';

export type RegistrationStatus =
  | 'Not Invited'
  | 'Invitation Sent'
  | 'Registration Started'
  | 'Information Pending'
  | 'Verification Pending'
  | 'Requires Review'
  | 'Registered'
  | 'Rejected'
  | 'Onboarding Completed';

export type LeadClassification =
  | 'Hot Lead'
  | 'Warm Lead'
  | 'Cold Lead'
  | 'Requires Review'
  | 'Unqualified';

export type PipelineStage =
  | 'Discovered'
  | 'Verified'
  | 'Outreach Eligible'
  | 'Contacted'
  | 'Responded'
  | 'Qualified'
  | 'Registration Pending'
  | 'Registered'
  | 'Onboarded';

export type PharmacyType =
  | 'Independent Community Pharmacy'
  | 'Pharmacy Chain / Group'
  | 'Hospital-Affiliated Pharmacy'
  | 'Compounding Pharmacy'
  | 'Specialty Pharmacy';

export interface PharmacyTimelineEvent {
  id: string;
  date: string;
  actor: string;
  title: string;
  detail: string;
}

export interface Pharmacy {
  id: string;
  name: string;
  countryCode: string;
  country: string;
  region: string;
  city: string;
  address: string;
  website: string;
  email: string;
  phone: string;
  contactPerson?: string;
  pharmacyType: PharmacyType;
  verificationStatus: VerificationStatus;
  emailVerified: boolean;
  websiteVerified: boolean;
  businessVerified: boolean;
  phoneAvailable: boolean;
  confidenceScore: number;
  lastVerifiedDate: string;
  leadScore: number;
  leadClassification: LeadClassification;
  pipelineStage: PipelineStage;
  outreachEligibility: OutreachEligibility;
  outreachStatus: OutreachStatus;
  registrationStatus: RegistrationStatus;
  dataSource: string;
  sourceReliability: 'High' | 'Medium' | 'Review Required';
  assignedOwner: string;
  assignedCampaignIds: string[];
  tags: string[];
  lastUpdated: string;
  // Verified facts vs AI-inferred insights
  verifiedFacts: {
    registerId: string;
    operatingModel: string;
    primaryLanguage: 'German (Formal Sie)' | 'English';
    publicDirectoryListed: boolean;
  };
  aiInferred: {
    summary: string;
    potentialSourcingNeeds: string[];
    potentialInventoryOpportunities: string[];
    scoreFactors: { label: string; points: number; note: string }[];
  };
  notes: string[];
  timeline: PharmacyTimelineEvent[];
}

export type CountryPolicyStatus =
  | 'Approved'
  | 'Pending Legal Review'
  | 'Restricted'
  | 'Outreach Disabled';

export interface EUCountryData {
  code: string;
  name: string;
  nameDe: string;
  flag: string;
  priority: 'Priority' | 'Secondary' | 'Monitor';
  active: boolean;
  estimatedTotalPharmacies: number;
  discovered: number;
  verified: number;
  eligible: number;
  emailsSent: number;
  interested: number;
  registered: number;
  monthlyDiscoveryTarget: number;
  monthlyOutreachTarget: number;
  defaultLanguage: 'German (Formal Sie)' | 'English';
  policyStatus: CountryPolicyStatus;
  permissionRequirement: string;
  approvedBy: string;
  lastReviewed: string;
  campaignStatus: 'Active' | 'Paused' | 'Planned';
  svgCoords: { x: number; y: number };
}

export type AgentStatus = 'Running' | 'Idle' | 'Paused' | 'Requires Attention';

export interface AIAgent {
  id: string;
  order: number;
  name: string;
  nameDe: string;
  role: string;
  status: AgentStatus;
  currentTask: string;
  tasksCompleted: number;
  successRate: number;
  lastExecution: string;
  nextScheduled: string;
  apiUsageUnits: number;
  progress: number;
  model: string;
  tone: string;
  dailyLimit: number;
  monthlyLimit: number;
  confidenceThreshold: number;
  approvalMode: 'Automatic (Eligible Only)' | 'Manual Human Approval';
  businessHoursOnly: boolean;
  systemPrompt: string;
  recentLogs: { timestamp: string; message: string; outcome: 'Success' | 'Info' | 'Warning' }[];
}

export interface DiscoveryJob {
  id: string;
  countryCode: string;
  country: string;
  region: string;
  city: string;
  source: string;
  pharmacyType: string;
  startDate: string;
  targetMax: number;
  recordsDiscovered: number;
  duplicatesRemoved: number;
  verifiedContacts: number;
  failedRecords: number;
  status: 'Completed' | 'Running' | 'Paused' | 'Cancelled';
}

export type CampaignStatus =
  | 'Draft'
  | 'Scheduled'
  | 'Running'
  | 'Paused'
  | 'Completed'
  | 'Requires Compliance Review';

export interface Campaign {
  id: string;
  name: string;
  description: string;
  objective: string;
  targetCountry: string;
  targetCountryCode: string;
  owner: string;
  status: CampaignStatus;
  language: 'German (Formal Sie)' | 'English';
  templateId: string;
  subject: string;
  senderName: string;
  replyTo: string;
  startDate: string;
  dailyLimit: number;
  monthlyTarget: number;
  audienceCount: number;
  eligibleCount: number;
  sentCount: number;
  deliveredCount: number;
  bouncedCount: number;
  replyCount: number;
  positiveReplyCount: number;
  qualifiedCount: number;
  registeredCount: number;
  complianceChecked: boolean;
}

export interface EmailTemplate {
  id: string;
  name: string;
  category: string;
  language: 'German (Formal Sie)' | 'English';
  objective: string;
  subject: string;
  body: string;
  lastUpdated: string;
}

export interface SequenceNode {
  id: string;
  stepNumber: number;
  type: 'email' | 'wait' | 'condition' | 'task' | 'review' | 'end';
  title: string;
  detail: string;
  waitDays?: number;
  branch?: 'All' | 'Positive Response' | 'No Response' | 'Negative / Unsubscribe' | 'Registered' | 'Bounced';
}

export interface OutreachSequence {
  id: string;
  name: string;
  targetMarket: string;
  mode: 'Manual Approval' | 'Simulated Automated (Eligible Only)';
  active: boolean;
  enrolledCount: number;
  completionRate: number;
  nodes: SequenceNode[];
}

export type InboxFolder =
  | 'All Messages'
  | 'Interested'
  | 'Not Interested'
  | 'Questions'
  | 'Registration Requests'
  | 'Follow-up Required'
  | 'Unsubscribe Requests'
  | 'Bounced Emails'
  | 'Requires Human Review';

export interface InboxMessageItem {
  id: string;
  sender: string;
  senderEmail: string;
  direction: 'outbound' | 'inbound';
  timestamp: string;
  body: string;
}

export interface InboxConversation {
  id: string;
  pharmacyId: string;
  pharmacyName: string;
  countryCode: string;
  country: string;
  contactEmail: string;
  subject: string;
  folder: InboxFolder;
  language: 'German' | 'English';
  sentiment: 'Positive' | 'Neutral' | 'Negative' | 'Urgent';
  intent: string;
  aiSummary: string;
  suggestedReply: string;
  recommendedScoreDelta: number;
  assignedTo: string;
  resolved: boolean;
  unread: boolean;
  lastActivity: string;
  internalNotes: string[];
  messages: InboxMessageItem[];
}

export interface RegistrationRecord {
  id: string;
  pharmacyId: string;
  pharmacyName: string;
  countryCode: string;
  country: string;
  contactEmail: string;
  registrationDate: string;
  source: string;
  campaignId: string;
  campaignName: string;
  progress: number;
  assignedOwner: string;
  lastInteraction: string;
  status: RegistrationStatus;
  demoInviteLink: string;
  submittedInfo: {
    legalEntity: string;
    pharmacyLicenseRef: string;
    vatNumber: string;
    primaryInterest: string;
  };
  notes: string[];
}

export interface OnboardingStep {
  id: string;
  label: string;
  completed: boolean;
  completedAt?: string;
}

export interface OnboardingCase {
  id: string;
  pharmacyId: string;
  pharmacyName: string;
  countryCode: string;
  country: string;
  contactEmail: string;
  assignedOwner: string;
  startedDate: string;
  status: 'In Progress' | 'Escalated to Specialist' | 'Completed';
  steps: OnboardingStep[];
  chatTranscript: { id: string; sender: 'pharmacy' | 'ai' | 'specialist'; text: string; timestamp: string }[];
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category:
    | 'About Pharmawood'
    | 'Pharmacy Registration'
    | 'Platform Features'
    | 'Medicine Sourcing'
    | 'Available Stock'
    | 'MedSupply'
    | 'Frequently Asked Questions'
    | 'Compliance Information'
    | 'Contact and Support';
  status: 'Approved' | 'Draft';
  language: 'English' | 'German';
  summary: string;
  content: string;
  lastUpdated: string;
}

export type TaskCategory =
  | 'Interested pharmacy follow-up'
  | 'Registration reminder'
  | 'Business verification'
  | 'Compliance review'
  | 'Email response'
  | 'Onboarding assistance';

export interface FollowUpTask {
  id: string;
  title: string;
  category: TaskCategory;
  priority: 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'Waiting' | 'Completed';
  dueDate: string;
  assignee: string;
  pharmacyId: string;
  pharmacyName: string;
  notes: string;
}

export interface SuppressionRecord {
  id: string;
  pharmacyName: string;
  email: string;
  country: string;
  reason: 'Unsubscribed' | 'Invalid Contact' | 'Objected' | 'Blocked' | 'Duplicate Restriction';
  addedBy: string;
  dateAdded: string;
}

export interface IntegrationItem {
  id: string;
  name: string;
  category:
    | 'Pharmacy Discovery & Data'
    | 'Email Verification'
    | 'Email Outreach'
    | 'AI Providers'
    | 'Workflow Automation'
    | 'Pharmawood Platform';
  description: string;
  status: 'Connected' | 'Disconnected' | 'Requires Attention';
  lastSynced: string;
  simulatedUsage: string;
  costCategory: string;
  notes: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
  targetSection: NavSectionId;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  entity: string;
  previousStatus: string;
  updatedStatus: string;
  result: 'Success' | 'Blocked' | 'Warning';
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Inactive';
  assignedCampaigns: number;
  assignedTasks: number;
  lastActive: string;
  avatar?: string;
}

export interface ScoringWeights {
  businessRelevance: number;
  businessVerification: number;
  sourcingNeedSignal: number;
  engagementBehavior: number;
  contactQuality: number;
}

export interface AppSettings {
  organizationName: string;
  legalEntity: string;
  headquarters: string;
  primaryDomain: string;
  defaultSenderName: string;
  defaultReplyTo: string;
  timezone: string;
  dailySendingLimit: number;
  monthlyDiscoveryTarget: number;
  dataRetentionDays: number;
  businessHoursOnly: boolean;
  autoRequireComplianceReview: boolean;
  notifyOnPositiveReply: boolean;
  notifyOnBounceSpike: boolean;
  notifyOnRegistration: boolean;
}

export interface DeliverabilityState {
  readinessScore: number;
  domain: string;
  dailyLimit: number;
  dailyUsed: number;
  deliveryRate: number;
  bounceRate: number;
  hardBounceRate: number;
  softBounceRate: number;
  spamComplaintRate: number;
  unsubscribeRate: number;
  checks: {
    id: string;
    name: string;
    status: 'Configured' | 'Pending' | 'Failed' | 'Requires Attention';
    detail: string;
    lastChecked: string;
  }[];
  bounceLogs: {
    id: string;
    email: string;
    pharmacyName: string;
    type: 'Hard Bounce' | 'Soft Bounce';
    reason: string;
    timestamp: string;
  }[];
}
