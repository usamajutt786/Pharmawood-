import {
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
  AppSettings,
  DeliverabilityState,
  Pharmacy,
} from '../types/pharmawood';

export const INITIAL_AGENTS: AIAgent[] = [
  {
    id: 'AGT-01',
    order: 1,
    name: 'Pharmacy Discovery Agent',
    nameDe: 'Apotheken-Recherche-Agent',
    role: 'Directory Extraction & Deduplication',
    status: 'Running',
    currentTask: 'Scanning Austrian regional register (Steiermark & Oberösterreich)',
    tasksCompleted: 1248,
    successRate: 97.4,
    lastExecution: '2026-11-29 11:42',
    nextScheduled: '2026-11-29 12:15',
    apiUsageUnits: 14200,
    progress: 72,
    model: 'Gemini 2.5 Pro (Simulated)',
    tone: 'Structured Analytical',
    dailyLimit: 500,
    monthlyLimit: 10000,
    confidenceThreshold: 85,
    approvalMode: 'Automatic (Eligible Only)',
    businessHoursOnly: true,
    systemPrompt: 'Extract authorized pharmacy business listings from EU registers. Never store personal consumer data; normalize street addresses and flag duplicates.',
    recentLogs: [
      { timestamp: '11:42', message: 'Extracted 18 new records in Graz region; 3 duplicates merged.', outcome: 'Success' },
      { timestamp: '11:10', message: 'Validated register formatting for AT-ST-40120.', outcome: 'Info' },
    ],
  },
  {
    id: 'AGT-02',
    order: 2,
    name: 'Contact Enrichment Agent',
    nameDe: 'Kontakt-Anreicherungs-Agent',
    role: 'MX, Website & Business Role Validation',
    status: 'Running',
    currentTask: 'Verifying pharmacy domain MX records for DE Bavaria batch',
    tasksCompleted: 1120,
    successRate: 95.8,
    lastExecution: '2026-11-29 11:45',
    nextScheduled: '2026-11-29 12:00',
    apiUsageUnits: 11850,
    progress: 64,
    model: 'Gemini 2.5 Flash (Simulated)',
    tone: 'Precise Verification',
    dailyLimit: 450,
    monthlyLimit: 9000,
    confidenceThreshold: 88,
    approvalMode: 'Automatic (Eligible Only)',
    businessHoursOnly: true,
    systemPrompt: 'Verify pharmacy website availability, business email MX records, and functional contact role without guessing personal addresses.',
    recentLogs: [
      { timestamp: '11:45', message: 'Verified 12 Bavarian pharmacy domains via simulated DNS/MX lookup.', outcome: 'Success' },
      { timestamp: '10:52', message: 'Marked 1 outdated domain as Invalid for manual review.', outcome: 'Warning' },
    ],
  },
  {
    id: 'AGT-03',
    order: 3,
    name: 'Lead Qualification Agent',
    nameDe: 'Lead-Qualifizierungs-Agent',
    role: 'Weighted Fit & Sourcing Opportunity Scoring',
    status: 'Idle',
    currentTask: 'Awaiting next enriched pharmacy batch',
    tasksCompleted: 980,
    successRate: 96.2,
    lastExecution: '2026-11-29 11:20',
    nextScheduled: '2026-11-29 12:30',
    apiUsageUnits: 9640,
    progress: 100,
    model: 'Gemini 2.5 Pro (Simulated)',
    tone: 'Objective Evaluator',
    dailyLimit: 600,
    monthlyLimit: 12000,
    confidenceThreshold: 80,
    approvalMode: 'Automatic (Eligible Only)',
    businessHoursOnly: false,
    systemPrompt: 'Score pharmacies from 0-100 using business verification, pharmacy type, contact quality, and engagement signals. Clearly distinguish verified facts from inferred opportunities.',
    recentLogs: [
      { timestamp: '11:20', message: 'Recalculated 48 Austrian pharmacy lead scores.', outcome: 'Success' },
    ],
  },
  {
    id: 'AGT-04',
    order: 4,
    name: 'Compliance Validation Agent',
    nameDe: 'Compliance-Prüfungs-Agent',
    role: 'EU Country Rules & Suppression Enforcement',
    status: 'Running',
    currentTask: 'Auditing Q4 DACH Campaign against suppression & country rules',
    tasksCompleted: 1410,
    successRate: 99.6,
    lastExecution: '2026-11-29 11:48',
    nextScheduled: 'Continuous Guardrail',
    apiUsageUnits: 6120,
    progress: 88,
    model: 'Policy Rule Engine + Gemini Flash',
    tone: 'Strict Regulatory',
    dailyLimit: 2000,
    monthlyLimit: 40000,
    confidenceThreshold: 95,
    approvalMode: 'Manual Human Approval',
    businessHoursOnly: false,
    systemPrompt: 'Block any simulated outreach where country policy is Restricted/Disabled, contact is unverified, or suppression entry exists. Require unsubscribe link verification.',
    recentLogs: [
      { timestamp: '11:48', message: 'Blocked 2 Polish contacts from EU pilot queue due to Restricted policy.', outcome: 'Warning' },
      { timestamp: '11:30', message: 'Approved 35 Austrian eligible contacts for CMP-001.', outcome: 'Success' },
    ],
  },
  {
    id: 'AGT-05',
    order: 5,
    name: 'Email Personalization Agent',
    nameDe: 'E-Mail-Personalisierungs-Agent',
    role: 'Formal German (Sie) & English B2B Drafting',
    status: 'Idle',
    currentTask: 'Ready for Q4 Pharmacy Marketplace Invitation drafts',
    tasksCompleted: 742,
    successRate: 98.1,
    lastExecution: '2026-11-29 11:15',
    nextScheduled: 'On Campaign Trigger',
    apiUsageUnits: 18400,
    progress: 100,
    model: 'Gemini 2.5 Pro (Simulated)',
    tone: 'Formal European Healthcare B2B',
    dailyLimit: 300,
    monthlyLimit: 6000,
    confidenceThreshold: 90,
    approvalMode: 'Manual Human Approval',
    businessHoursOnly: true,
    systemPrompt: 'Draft respectful B2B pharmacy outreach. Use formal German (Sie) for AT and DE; English for other EU countries. Never claim guaranteed medicine stock or prices.',
    recentLogs: [
      { timestamp: '11:15', message: 'Generated 14 personalized Sie drafts for Vienna pharmacies.', outcome: 'Success' },
    ],
  },
  {
    id: 'AGT-06',
    order: 6,
    name: 'Outreach Execution Agent',
    nameDe: 'Outreach-Ausführungs-Agent',
    role: 'Throttled Business-Hour Queue Dispatch',
    status: 'Running',
    currentTask: 'Simulating paced delivery for CMP-001 (18/35 dispatched)',
    tasksCompleted: 690,
    successRate: 97.9,
    lastExecution: '2026-11-29 11:44',
    nextScheduled: '2026-11-29 12:05',
    apiUsageUnits: 4320,
    progress: 51,
    model: 'Execution Scheduler',
    tone: 'Operational',
    dailyLimit: 120,
    monthlyLimit: 2400,
    confidenceThreshold: 95,
    approvalMode: 'Automatic (Eligible Only)',
    businessHoursOnly: true,
    systemPrompt: 'Dispatch only compliance-approved contacts within CET business hours (08:30-17:30) respecting daily domain warm-up limits.',
    recentLogs: [
      { timestamp: '11:44', message: 'Simulated batch of 6 formal German emails for Vienna & Graz.', outcome: 'Success' },
    ],
  },
  {
    id: 'AGT-07',
    order: 7,
    name: 'Email Response Analysis Agent',
    nameDe: 'Antwort-Analyse-Agent',
    role: 'Intent, Sentiment & Reply Classification',
    status: 'Running',
    currentTask: 'Classifying 3 new German & English inbox replies',
    tasksCompleted: 418,
    successRate: 96.5,
    lastExecution: '2026-11-29 11:47',
    nextScheduled: 'Real-time Inbox Hook',
    apiUsageUnits: 8910,
    progress: 80,
    model: 'Gemini 2.5 Pro (Simulated)',
    tone: 'Analytical Summarizer',
    dailyLimit: 500,
    monthlyLimit: 10000,
    confidenceThreshold: 87,
    approvalMode: 'Automatic (Eligible Only)',
    businessHoursOnly: false,
    systemPrompt: 'Classify incoming pharmacy replies (Interested, Question, Registration Request, Unsubscribe, Not Interested). Immediately flag opt-out requests for suppression.',
    recentLogs: [
      { timestamp: '11:47', message: 'Classified reply from Apotheke zum Goldenen Adler as Interested (+12 lead score).', outcome: 'Success' },
    ],
  },
  {
    id: 'AGT-08',
    order: 8,
    name: 'Follow-up Agent',
    nameDe: 'Nachfass-Agent',
    role: 'Sequence Timing & Task Recommendation',
    status: 'Idle',
    currentTask: 'Monitoring 7-day wait steps in AT/DE sequences',
    tasksCompleted: 365,
    successRate: 94.9,
    lastExecution: '2026-11-29 10:55',
    nextScheduled: '2026-11-29 14:00',
    apiUsageUnits: 5140,
    progress: 100,
    model: 'Gemini 2.5 Flash (Simulated)',
    tone: 'Courteous & Concise',
    dailyLimit: 250,
    monthlyLimit: 5000,
    confidenceThreshold: 85,
    approvalMode: 'Manual Human Approval',
    businessHoursOnly: true,
    systemPrompt: 'Suggest gentle follow-up reminders or internal tasks when interested pharmacies stall before completing registration.',
    recentLogs: [
      { timestamp: '10:55', message: 'Created 3 high-priority follow-up tasks for started registrations.', outcome: 'Info' },
    ],
  },
  {
    id: 'AGT-09',
    order: 9,
    name: 'Registration Assistant Agent',
    nameDe: 'Registrierungs-Assistent',
    role: 'Invite Generation & Webhook Sync',
    status: 'Idle',
    currentTask: 'Tracking 6 pending pharmacy registrations',
    tasksCompleted: 214,
    successRate: 98.8,
    lastExecution: '2026-11-29 11:02',
    nextScheduled: 'On Webhook / Trigger',
    apiUsageUnits: 3200,
    progress: 100,
    model: 'Workflow Integration Agent',
    tone: 'Helpful Administrative',
    dailyLimit: 200,
    monthlyLimit: 4000,
    confidenceThreshold: 92,
    approvalMode: 'Manual Human Approval',
    businessHoursOnly: true,
    systemPrompt: 'Generate registration links and track completion milestones. Never bypass human verification of pharmacy operating licenses.',
    recentLogs: [
      { timestamp: '11:02', message: 'Synced simulated registration milestone for Löwen-Apotheke München.', outcome: 'Success' },
    ],
  },
  {
    id: 'AGT-10',
    order: 10,
    name: 'Onboarding Support Agent',
    nameDe: 'Onboarding-Support-Agent',
    role: 'Knowledge-Grounded Pharmacy Guidance',
    status: 'Running',
    currentTask: 'Assisting 4 newly registered pharmacies with sourcing walkthrough',
    tasksCompleted: 186,
    successRate: 97.1,
    lastExecution: '2026-11-29 11:39',
    nextScheduled: 'Interactive',
    apiUsageUnits: 7450,
    progress: 75,
    model: 'Gemini 2.5 Pro (Grounded KB)',
    tone: 'Supportive Specialist',
    dailyLimit: 300,
    monthlyLimit: 6000,
    confidenceThreshold: 90,
    approvalMode: 'Manual Human Approval',
    businessHoursOnly: false,
    systemPrompt: 'Answer onboarding questions using ONLY approved Knowledge Base articles. Escalate any licensing, regulatory, or trade eligibility questions to a human specialist.',
    recentLogs: [
      { timestamp: '11:39', message: 'Answered MedSupply workflow question for Stadt-Apotheke Mariahilf.', outcome: 'Success' },
    ],
  },
  {
    id: 'AGT-11',
    order: 11,
    name: 'Campaign Analytics Agent',
    nameDe: 'Kampagnen-Analyse-Agent',
    role: 'Conversion Attribution & Executive Insights',
    status: 'Idle',
    currentTask: 'Synthesized Q4 regional conversion comparison',
    tasksCompleted: 530,
    successRate: 99.1,
    lastExecution: '2026-11-29 11:00',
    nextScheduled: '2026-11-29 13:00',
    apiUsageUnits: 4880,
    progress: 100,
    model: 'Analytics Engine',
    tone: 'Executive Insights',
    dailyLimit: 200,
    monthlyLimit: 3000,
    confidenceThreshold: 90,
    approvalMode: 'Automatic (Eligible Only)',
    businessHoursOnly: false,
    systemPrompt: 'Monitor campaign performance across EU countries and highlight conversion differences, bounce anomalies, and onboarding bottlenecks.',
    recentLogs: [
      { timestamp: '11:00', message: 'Generated regional benchmark note: AT conversion outpaces EU average by +4.2%.', outcome: 'Success' },
    ],
  },
  {
    id: 'AGT-12',
    order: 12,
    name: 'Deliverability Monitoring Agent',
    nameDe: 'Zustellbarkeits-Monitor',
    role: 'SPF/DKIM/DMARC & Bounce Protection',
    status: 'Running',
    currentTask: 'Monitoring outreach.pharmawood.example domain health',
    tasksCompleted: 890,
    successRate: 99.4,
    lastExecution: '2026-11-29 11:49',
    nextScheduled: 'Every 15 mins',
    apiUsageUnits: 2950,
    progress: 92,
    model: 'DNS & Telemetry Guard',
    tone: 'Diagnostic',
    dailyLimit: 1000,
    monthlyLimit: 30000,
    confidenceThreshold: 98,
    approvalMode: 'Automatic (Eligible Only)',
    businessHoursOnly: false,
    systemPrompt: 'Continuously check SPF, DKIM, DMARC, bounce rates, and spam complaints. Automatically pause outreach if hard bounce exceeds 3%.',
    recentLogs: [
      { timestamp: '11:49', message: 'Domain readiness score steady at 91/100; DMARC enforcement check recommended.', outcome: 'Info' },
    ],
  },
];

export const INITIAL_DISCOVERY_JOBS: DiscoveryJob[] = [
  { id: 'JOB-2026-010', countryCode: 'AT', country: 'Austria', region: 'Wien', city: 'Wien', source: 'National Pharmacy Register', pharmacyType: 'All Types', startDate: '2026-11-28 09:30', targetMax: 50, recordsDiscovered: 24, duplicatesRemoved: 3, verifiedContacts: 21, failedRecords: 0, status: 'Completed' },
  { id: 'JOB-2026-009', countryCode: 'DE', country: 'Germany', region: 'Bayern', city: 'München', source: 'Authorized Business Directory', pharmacyType: 'Independent Community Pharmacy', startDate: '2026-11-27 14:15', targetMax: 40, recordsDiscovered: 22, duplicatesRemoved: 2, verifiedContacts: 19, failedRecords: 1, status: 'Completed' },
  { id: 'JOB-2026-008', countryCode: 'AT', country: 'Austria', region: 'Steiermark', city: 'Graz', source: 'Public Pharmacy Directory', pharmacyType: 'All Types', startDate: '2026-11-26 11:00', targetMax: 30, recordsDiscovered: 14, duplicatesRemoved: 1, verifiedContacts: 12, failedRecords: 1, status: 'Completed' },
  { id: 'JOB-2026-007', countryCode: 'DE', country: 'Germany', region: 'Berlin', city: 'Berlin', source: 'Google Places API (Simulated)', pharmacyType: 'All Types', startDate: '2026-11-24 16:40', targetMax: 35, recordsDiscovered: 16, duplicatesRemoved: 4, verifiedContacts: 13, failedRecords: 1, status: 'Completed' },
  { id: 'JOB-2026-006', countryCode: 'FR', country: 'France', region: 'Île-de-France', city: 'Paris', source: 'National Pharmacy Register', pharmacyType: 'Independent Community Pharmacy', startDate: '2026-11-22 10:20', targetMax: 25, recordsDiscovered: 10, duplicatesRemoved: 1, verifiedContacts: 8, failedRecords: 1, status: 'Completed' },
  { id: 'JOB-2026-005', countryCode: 'IT', country: 'Italy', region: 'Lombardia', city: 'Milano', source: 'Authorized Business Directory', pharmacyType: 'All Types', startDate: '2026-11-20 13:10', targetMax: 20, recordsDiscovered: 8, duplicatesRemoved: 1, verifiedContacts: 6, failedRecords: 1, status: 'Completed' },
  { id: 'JOB-2026-004', countryCode: 'ES', country: 'Spain', region: 'Comunidad de Madrid', city: 'Madrid', source: 'Public Pharmacy Directory', pharmacyType: 'All Types', startDate: '2026-11-18 09:50', targetMax: 20, recordsDiscovered: 7, duplicatesRemoved: 0, verifiedContacts: 5, failedRecords: 2, status: 'Completed' },
  { id: 'JOB-2026-003', countryCode: 'NL', country: 'Netherlands', region: 'Noord-Holland', city: 'Amsterdam', source: 'National Pharmacy Register', pharmacyType: 'All Types', startDate: '2026-11-16 15:05', targetMax: 15, recordsDiscovered: 6, duplicatesRemoved: 0, verifiedContacts: 5, failedRecords: 1, status: 'Completed' },
  { id: 'JOB-2026-002', countryCode: 'BE', country: 'Belgium', region: 'Brussels-Capital', city: 'Bruxelles', source: 'Public Pharmacy Directory', pharmacyType: 'All Types', startDate: '2026-11-14 11:30', targetMax: 15, recordsDiscovered: 4, duplicatesRemoved: 0, verifiedContacts: 3, failedRecords: 1, status: 'Completed' },
  { id: 'JOB-2026-001', countryCode: 'CZ', country: 'Czechia', region: 'Praha', city: 'Praha', source: 'Existing Client Database', pharmacyType: 'All Types', startDate: '2026-11-11 08:45', targetMax: 15, recordsDiscovered: 3, duplicatesRemoved: 0, verifiedContacts: 3, failedRecords: 0, status: 'Completed' },
];

export const INITIAL_TEMPLATES: EmailTemplate[] = [
  {
    id: 'TPL-01',
    name: 'Pharmawood B2B Introduction (AT/DE Formal)',
    category: 'Pharmawood introduction',
    language: 'German (Formal Sie)',
    objective: 'Introduce Pharmawood B2B pharmacy marketplace',
    subject: 'B2B-Apothekennetzwerk für Arzneimittelbeschaffung & Bestandsaustausch – {{pharmacy_name}}',
    body: `Sehr geehrte Damen und Herren der {{pharmacy_name}},

als österreichisches B2B-Unternehmen unterstützt Pharmawood zugelassene Apotheken in {{country}} dabei, Lieferengpässe effizient abzufedern und verfügbare Bestände sicher mit Partnerapotheken auszutauschen.

Gerne laden wir {{pharmacy_name}} in {{city}} ein, sich unverbindlich über unseren geschützten B2B-Marktplatz zu informieren. Eine Registrierung ist kostenfrei und erfolgt erst nach regulärer Prüfung Ihrer Apothekenberechtigung.

Weitere Informationen & Registrierungszugang: {{registration_link}}

Mit freundlichen Grüßen
Ihr Pharmawood Partner-Team`,
    lastUpdated: '2026-11-21',
  },
  {
    id: 'TPL-02',
    name: 'Medicine Sourcing Opportunities (AT/DE)',
    category: 'Medicine sourcing opportunities',
    language: 'German (Formal Sie)',
    objective: 'Address regional medicine shortages via peer pharmacies',
    subject: 'Unterstützung bei Lieferengpässen für {{pharmacy_name}}',
    body: `Sehr geehrte Damen und Herren,

Lieferengpässe im Apothekenalltag erfordern zunehmend verlässliche B2B-Alternativen. Über Pharmawood vernetzen sich Apotheken direkt untereinander, um Bedarfe gezielt abzufragen, sofern entsprechende rechtliche Voraussetzungen erfüllt sind.

Gerne zeigen wir {{pharmacy_name}} in einem kurzen Einblick, wie Kolleginnen und Kollegen in {{country}} unseren Service nutzen: {{registration_link}}

Freundliche Grüße
Pharmawood B2B Acquisition`,
    lastUpdated: '2026-11-19',
  },
  {
    id: 'TPL-03',
    name: 'Stock Optimization & Surplus Sharing (AT/DE)',
    category: 'Stock optimization',
    language: 'German (Formal Sie)',
    objective: 'Offer available pharmacy inventory safely',
    subject: 'Bestandsoptimierung zwischen Apotheken – Einladung für {{pharmacy_name}}',
    body: `Sehr geehrte Damen und Herren der {{pharmacy_name}},

überzählige oder langsam drehende Lagerbestände binden Kapital. Pharmawood bietet Apotheken in {{city}} und ganz {{country}} eine strukturierte Plattform, um zulässige Bestände anderen Apotheken bedarfsgerecht anzubieten.

Details zur geschützten Registrierung finden Sie hier: {{registration_link}}

Mit besten Grüßen
Ihr Pharmawood Team`,
    lastUpdated: '2026-11-17',
  },
  {
    id: 'TPL-04',
    name: 'EU Pharmacy Marketplace Invitation (EN)',
    category: 'Pharmacy marketplace invitation',
    language: 'English',
    objective: 'Introduce Pharmawood across EU expansion markets',
    subject: 'B2B pharmacy-to-pharmacy sourcing & stock platform – {{pharmacy_name}}',
    body: `Dear {{pharmacy_name}} Team,

Pharmawood is an Austria-based B2B pharmaceutical marketplace connecting licensed European pharmacies to address medicine supply shortages and balance available inventory safely.

We would be pleased to invite {{pharmacy_name}} in {{city}} to explore our verification and onboarding process: {{registration_link}}

Kind regards,
Pharmawood European Partner Team`,
    lastUpdated: '2026-11-22',
  },
  {
    id: 'TPL-05',
    name: 'MedSupply Program Introduction (AT/DE)',
    category: 'MedSupply introduction',
    language: 'German (Formal Sie)',
    objective: 'Introduce MedSupply shortage workflow',
    subject: 'MedSupply Netzwerk: Effiziente Bedarfsanfragen für {{pharmacy_name}}',
    body: `Sehr geehrte Damen und Herren,

mit MedSupply innerhalb der Pharmawood-Plattform erhalten teilnehmende Apotheken strukturierte Such- und Anfragemöglichkeiten bei akuten Engpässen.

Gerne stellen wir {{pharmacy_name}} die Teilnahmevoraussetzungen vor: {{registration_link}}

Mit freundlichen Grüßen
Pharmawood MedSupply Desk`,
    lastUpdated: '2026-11-15',
  },
  {
    id: 'TPL-06',
    name: 'Registration Invitation (Formal DE)',
    category: 'Registration invitation',
    language: 'German (Formal Sie)',
    objective: 'Convert interested pharmacies to registration',
    subject: 'Ihr persönlicher Registrierungslink für Pharmawood – {{pharmacy_name}}',
    body: `Sehr geehrte Damen und Herren der {{pharmacy_name}},

vielen Dank für Ihr Interesse an Pharmawood. Über den folgenden geschützten Link können Sie die Registrierung Ihrer Apotheke starten und Ihre Betriebsnachweise einreichen:

{{registration_link}}

Bei Fragen steht Ihnen unser Team in Wien jederzeit gerne zur Verfügung.

Freundliche Grüße
Pharmawood Onboarding Team`,
    lastUpdated: '2026-11-24',
  },
  {
    id: 'TPL-07',
    name: 'Registration Invitation (English EU)',
    category: 'Registration invitation',
    language: 'English',
    objective: 'Direct registration link for interested EU pharmacies',
    subject: 'Complete your Pharmawood pharmacy registration – {{pharmacy_name}}',
    body: `Dear {{pharmacy_name}} Team,

Thank you for your positive response. You may initiate your pharmacy registration and business eligibility verification using your dedicated portal link below:

{{registration_link}}

Best regards,
Pharmawood Onboarding Team`,
    lastUpdated: '2026-11-23',
  },
  {
    id: 'TPL-08',
    name: 'Interested Pharmacy Follow-up (AT/DE)',
    category: 'Interested pharmacy follow-up',
    language: 'German (Formal Sie)',
    objective: 'Follow up with positive respondents',
    subject: 'Rückfrage zu Ihrer Pharmawood-Anfrage – {{pharmacy_name}}',
    body: `Sehr geehrte Damen und Herren,

wir knüpfen gerne an Ihren jüngsten Austausch mit uns an. Sollten für den Registrierungsstart von {{pharmacy_name}} noch Unterlagen oder Klärungen erforderlich sein, unterstützen wir Sie gerne direkt.

Registrierungsportal: {{registration_link}}

Mit freundlichen Grüßen
Pharmawood Partnerbetreuung`,
    lastUpdated: '2026-11-20',
  },
  {
    id: 'TPL-09',
    name: 'Registration Reminder (AT/DE)',
    category: 'Registration reminder',
    language: 'German (Formal Sie)',
    objective: 'Nudge incomplete registrations',
    subject: 'Erinnerung: Ihre begonnene Pharmawood-Registrierung für {{pharmacy_name}}',
    body: `Sehr geehrte Damen und Herren der {{pharmacy_name}},

wir haben gesehen, dass Sie die Registrierung für {{pharmacy_name}} bereits begonnen haben. Gerne können Sie den Vorgang jederzeit über Ihren gespeicherten Link fortsetzen:

{{registration_link}}

Freundliche Grüße
Pharmawood Support`,
    lastUpdated: '2026-11-18',
  },
  {
    id: 'TPL-10',
    name: 'Welcome & Onboarding Guide (AT/DE)',
    category: 'Welcome and onboarding',
    language: 'German (Formal Sie)',
    objective: 'Welcome newly verified pharmacies',
    subject: 'Willkommen bei Pharmawood, {{pharmacy_name}} – Nächste Schritte',
    body: `Sehr geehrte Damen und Herren,

herzlich willkommen im Pharmawood B2B-Apothekennetzwerk! Ihre Registrierung wurde erfolgreich bestätigt. In Ihrem Onboarding-Bereich finden Sie unsere Kurzanleitungen zu Bedarfsanfragen und Bestandsangeboten.

Ihr Pharmawood Team`,
    lastUpdated: '2026-11-25',
  },
  {
    id: 'TPL-11',
    name: 'FAQ Response – Eligibility & Fees (EN)',
    category: 'Response to frequently asked questions',
    language: 'English',
    objective: 'Answer common onboarding and eligibility inquiries',
    subject: 'Re: Pharmawood eligibility & onboarding overview – {{pharmacy_name}}',
    body: `Dear {{pharmacy_name}} Team,

Thank you for your question. Participation on Pharmawood is restricted to verified, licensed pharmacy businesses following standard regulatory documentation review. There is no upfront fee to complete registration.

Best regards,
Pharmawood Partner Support`,
    lastUpdated: '2026-11-20',
  },
  {
    id: 'TPL-12',
    name: 'FAQ Response – Eligibility & Fees (DE)',
    category: 'Response to frequently asked questions',
    language: 'German (Formal Sie)',
    objective: 'Answer common German FAQ inquiries',
    subject: 'Antwort zu Ihrer Frage zur Pharmawood-Teilnahme – {{pharmacy_name}}',
    body: `Sehr geehrte Damen und Herren der {{pharmacy_name}},

vielen Dank für Ihre Rückfrage. Die Teilnahme an Pharmawood steht ausschließlich geprüften, zugelassenen Apothekenbetrieben offen. Unsere Fachabteilung prüft die eingereichten Betriebsnachweise sorgfältig im Rahmen des Onboardings.

Freundliche Grüße
Pharmawood Compliance & Onboarding`,
    lastUpdated: '2026-11-21',
  },
];

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'CMP-001',
    name: 'Q4 Austria Community & Hospital Pharmacies',
    description: 'Primary Austrian B2B introduction campaign targeting Vienna, Graz, Linz, and Salzburg eligible pharmacies.',
    objective: 'Medicine Sourcing & Marketplace Onboarding',
    targetCountry: 'Austria',
    targetCountryCode: 'AT',
    owner: 'Clara Hofer',
    status: 'Running',
    language: 'German (Formal Sie)',
    templateId: 'TPL-01',
    subject: 'B2B-Apothekennetzwerk für Arzneimittelbeschaffung & Bestandsaustausch',
    senderName: 'Clara Hofer | Pharmawood',
    replyTo: 'partners-at@pharmawood.example',
    startDate: '2026-11-04',
    dailyLimit: 25,
    monthlyTarget: 200,
    audienceCount: 48,
    eligibleCount: 35,
    sentCount: 28,
    deliveredCount: 27,
    bouncedCount: 1,
    replyCount: 16,
    positiveReplyCount: 14,
    qualifiedCount: 12,
    registeredCount: 7,
    complianceChecked: true,
  },
  {
    id: 'CMP-002',
    name: 'Germany DACH Expansion — Bavaria & Berlin',
    description: 'Formal German outreach introducing Pharmawood peer shortage sourcing to verified German pharmacies.',
    objective: 'Market Expansion & Lead Qualification',
    targetCountry: 'Germany',
    targetCountryCode: 'DE',
    owner: 'Maximilian Gruber',
    status: 'Running',
    language: 'German (Formal Sie)',
    templateId: 'TPL-02',
    subject: 'Unterstützung bei Lieferengpässen für Ihre Apotheke',
    senderName: 'Maximilian Gruber | Pharmawood',
    replyTo: 'partners-de@pharmawood.example',
    startDate: '2026-11-08',
    dailyLimit: 30,
    monthlyTarget: 350,
    audienceCount: 46,
    eligibleCount: 31,
    sentCount: 25,
    deliveredCount: 24,
    bouncedCount: 1,
    replyCount: 14,
    positiveReplyCount: 12,
    qualifiedCount: 10,
    registeredCount: 6,
    complianceChecked: true,
  },
  {
    id: 'CMP-003',
    name: 'Benelux Pharmacy Surplus Pilot (NL / BE)',
    description: 'English-language B2B outreach for verified independent and chain pharmacies in Amsterdam and Brussels.',
    objective: 'Stock Optimization',
    targetCountry: 'Netherlands',
    targetCountryCode: 'NL',
    owner: 'Sophie Weber',
    status: 'Running',
    language: 'English',
    templateId: 'TPL-04',
    subject: 'B2B pharmacy-to-pharmacy sourcing & stock platform',
    senderName: 'Sophie Weber | Pharmawood EU',
    replyTo: 'eu-desk@pharmawood.example',
    startDate: '2026-11-12',
    dailyLimit: 15,
    monthlyTarget: 100,
    audienceCount: 10,
    eligibleCount: 7,
    sentCount: 5,
    deliveredCount: 5,
    bouncedCount: 0,
    replyCount: 3,
    positiveReplyCount: 3,
    qualifiedCount: 3,
    registeredCount: 2,
    complianceChecked: true,
  },
  {
    id: 'CMP-004',
    name: 'France Urban Compounding & Retail Wave',
    description: 'Targeted Paris & Lyon pharmacy outreach focusing on specialty shortage resolution.',
    objective: 'Marketplace Invitation',
    targetCountry: 'France',
    targetCountryCode: 'FR',
    owner: 'Clara Hofer',
    status: 'Paused',
    language: 'English',
    templateId: 'TPL-04',
    subject: 'Connecting European pharmacies for medicine supply resilience',
    senderName: 'Clara Hofer | Pharmawood',
    replyTo: 'eu-desk@pharmawood.example',
    startDate: '2026-11-14',
    dailyLimit: 12,
    monthlyTarget: 100,
    audienceCount: 10,
    eligibleCount: 6,
    sentCount: 4,
    deliveredCount: 4,
    bouncedCount: 0,
    replyCount: 2,
    positiveReplyCount: 2,
    qualifiedCount: 2,
    registeredCount: 1,
    complianceChecked: true,
  },
  {
    id: 'CMP-005',
    name: 'Italy Lombardy & Lazio Compliance Hold',
    description: 'Prepared Italian outreach batch pending regional Garante prior opt-in review.',
    objective: 'Marketplace Invitation',
    targetCountry: 'Italy',
    targetCountryCode: 'IT',
    owner: 'Dr. Lukas Brenner',
    status: 'Requires Compliance Review',
    language: 'English',
    templateId: 'TPL-04',
    subject: 'B2B Pharmacy Supply Network — Italy Pilot',
    senderName: 'Pharmawood EU Desk',
    replyTo: 'eu-desk@pharmawood.example',
    startDate: '2026-12-01',
    dailyLimit: 10,
    monthlyTarget: 80,
    audienceCount: 8,
    eligibleCount: 5,
    sentCount: 4,
    deliveredCount: 3,
    bouncedCount: 1,
    replyCount: 2,
    positiveReplyCount: 2,
    qualifiedCount: 1,
    registeredCount: 1,
    complianceChecked: false,
  },
  {
    id: 'CMP-006',
    name: 'Spain Madrid & Barcelona Hospital Cohort',
    description: 'Initial outreach to eligible Spanish pharmacies for cross-border sourcing visibility.',
    objective: 'Medicine Sourcing',
    targetCountry: 'Spain',
    targetCountryCode: 'ES',
    owner: 'Sophie Weber',
    status: 'Completed',
    language: 'English',
    templateId: 'TPL-04',
    subject: 'Pharmawood European B2B Pharmacy Platform',
    senderName: 'Sophie Weber | Pharmawood EU',
    replyTo: 'eu-desk@pharmawood.example',
    startDate: '2026-10-20',
    dailyLimit: 10,
    monthlyTarget: 60,
    audienceCount: 7,
    eligibleCount: 4,
    sentCount: 3,
    deliveredCount: 3,
    bouncedCount: 0,
    replyCount: 2,
    positiveReplyCount: 1,
    qualifiedCount: 1,
    registeredCount: 1,
    complianceChecked: true,
  },
  {
    id: 'CMP-007',
    name: 'Central Europe — Czechia & Slovakia Pilot',
    description: 'Scheduled Prague and Bratislava outreach following positive cross-border interest.',
    objective: 'Registration Conversion',
    targetCountry: 'Czechia',
    targetCountryCode: 'CZ',
    owner: 'Jonas Lindner',
    status: 'Scheduled',
    language: 'English',
    templateId: 'TPL-04',
    subject: 'Invitation: Pharmawood Central Europe Pharmacy Network',
    senderName: 'Jonas Lindner | Pharmawood',
    replyTo: 'eu-desk@pharmawood.example',
    startDate: '2026-12-03',
    dailyLimit: 15,
    monthlyTarget: 80,
    audienceCount: 4,
    eligibleCount: 3,
    sentCount: 2,
    deliveredCount: 2,
    bouncedCount: 0,
    replyCount: 1,
    positiveReplyCount: 1,
    qualifiedCount: 1,
    registeredCount: 1,
    complianceChecked: true,
  },
  {
    id: 'CMP-008',
    name: 'Nordics Stock Balancing Draft (SE / FI)',
    description: 'Draft sequence tailored for Swedish and Finnish pharmacy groups.',
    objective: 'Stock Optimization',
    targetCountry: 'Sweden',
    targetCountryCode: 'SE',
    owner: 'Maximilian Gruber',
    status: 'Draft',
    language: 'English',
    templateId: 'TPL-04',
    subject: 'Stock balancing and shortage sourcing for Nordic pharmacies',
    senderName: 'Pharmawood Nordics',
    replyTo: 'eu-desk@pharmawood.example',
    startDate: '2026-12-10',
    dailyLimit: 10,
    monthlyTarget: 60,
    audienceCount: 3,
    eligibleCount: 3,
    sentCount: 1,
    deliveredCount: 1,
    bouncedCount: 0,
    replyCount: 1,
    positiveReplyCount: 1,
    qualifiedCount: 1,
    registeredCount: 1,
    complianceChecked: true,
  },
];

export const INITIAL_SEQUENCES: OutreachSequence[] = [
  {
    id: 'SEQ-01',
    name: 'DACH Formal Pharmacy Acquisition Sequence',
    targetMarket: 'Austria & Germany (Formal Sie)',
    mode: 'Simulated Automated (Eligible Only)',
    active: true,
    enrolledCount: 66,
    completionRate: 74,
    nodes: [
      { id: 'N1', stepNumber: 1, type: 'email', title: 'Initial Introduction Email (Formal Sie)', detail: 'Send TPL-01 only after Compliance Validation Agent confirms Eligible status.', branch: 'All' },
      { id: 'N2', stepNumber: 2, type: 'wait', title: 'Wait 4 Business Days', detail: 'Monitor AI Inbox for early positive, question, or opt-out replies.', waitDays: 4, branch: 'All' },
      { id: 'N3', stepNumber: 3, type: 'condition', title: 'Response Branch Evaluation', detail: 'Auto-halt sequence on Unsubscribe, Bounce, or Registration Completed.', branch: 'Positive Response' },
      { id: 'N4', stepNumber: 4, type: 'email', title: 'Registration Invitation (Formal Sie)', detail: 'Send personalized TPL-06 registration link upon positive intent.', branch: 'Positive Response' },
      { id: 'N5', stepNumber: 5, type: 'email', title: 'Gentle Sourcing Follow-up', detail: 'Send TPL-02 if no reply received after 4 business days.', branch: 'No Response' },
      { id: 'N6', stepNumber: 6, type: 'task', title: 'Internal Specialist Follow-up Task', detail: 'Create human review task if pharmacy asks licensing or compliance questions.', branch: 'Registered' },
      { id: 'N7', stepNumber: 7, type: 'end', title: 'Transition to Onboarding / Suppression', detail: 'Move registered pharmacies to Onboarding Assistant or log suppression on opt-out.', branch: 'Negative / Unsubscribe' },
    ],
  },
  {
    id: 'SEQ-02',
    name: 'EU Expansion English Marketplace Sequence',
    targetMarket: 'NL, BE, FR, ES, CZ',
    mode: 'Manual Approval',
    active: true,
    enrolledCount: 24,
    completionRate: 68,
    nodes: [
      { id: 'E1', stepNumber: 1, type: 'review', title: 'Compliance & Country Policy Gate', detail: 'Verify country policy is Approved and contact is non-suppressed.', branch: 'All' },
      { id: 'E2', stepNumber: 2, type: 'email', title: 'English Marketplace Introduction', detail: 'Send TPL-04 during local business hours.', branch: 'All' },
      { id: 'E3', stepNumber: 3, type: 'wait', title: 'Wait 5 Business Days', detail: 'Pause while awaiting inbox classification.', waitDays: 5, branch: 'All' },
      { id: 'E4', stepNumber: 4, type: 'email', title: 'Registration Portal Link', detail: 'Dispatch TPL-07 for positive replies.', branch: 'Positive Response' },
      { id: 'E5', stepNumber: 5, type: 'end', title: 'Sequence Completion', detail: 'Close sequence or hand off to Registration Management.', branch: 'All' },
    ],
  },
  {
    id: 'SEQ-03',
    name: 'Started Registration Reminder Flow',
    targetMarket: 'All Active EU Markets',
    mode: 'Simulated Automated (Eligible Only)',
    active: true,
    enrolledCount: 11,
    completionRate: 82,
    nodes: [
      { id: 'R1', stepNumber: 1, type: 'wait', title: 'Wait 3 Days After Registration Start', detail: 'Triggered when status remains Registration Started.', waitDays: 3, branch: 'All' },
      { id: 'R2', stepNumber: 2, type: 'email', title: 'Helpful Registration Reminder', detail: 'Send TPL-09 with resume link and Wien support contact.', branch: 'No Response' },
      { id: 'R3', stepNumber: 3, type: 'task', title: 'Human Onboarding Check-in', detail: 'Assign follow-up task to Registration Owner if still pending.', branch: 'No Response' },
      { id: 'R4', stepNumber: 4, type: 'end', title: 'Registration Confirmed', detail: 'Halt reminders immediately upon webhook confirmation.', branch: 'Registered' },
    ],
  },
  {
    id: 'SEQ-04',
    name: 'Hospital Pharmacy High-Touch Cadence',
    targetMarket: 'AT & DE Hospital Pharmacies',
    mode: 'Manual Approval',
    active: true,
    enrolledCount: 14,
    completionRate: 79,
    nodes: [
      { id: 'H1', stepNumber: 1, type: 'review', title: 'Human Personalization Review', detail: 'Verify hospital procurement department contact details.', branch: 'All' },
      { id: 'H2', stepNumber: 2, type: 'email', title: 'MedSupply Institutional Intro', detail: 'Send TPL-05 focused on critical shortage coordination.', branch: 'All' },
      { id: 'H3', stepNumber: 3, type: 'wait', title: 'Wait 6 Business Days', detail: 'Allow committee evaluation window.', waitDays: 6, branch: 'All' },
      { id: 'H4', stepNumber: 4, type: 'task', title: 'Assign Senior Account Review', detail: 'Create direct follow-up task for Maximilian Gruber.', branch: 'Positive Response' },
    ],
  },
  {
    id: 'SEQ-05',
    name: 'Bounce & Compliance Quarantine Handler',
    targetMarket: 'Global Guardrail',
    mode: 'Simulated Automated (Eligible Only)',
    active: true,
    enrolledCount: 9,
    completionRate: 100,
    nodes: [
      { id: 'B1', stepNumber: 1, type: 'condition', title: 'Detect Hard Bounce / Unsubscribe', detail: 'Triggered automatically by Deliverability or AI Inbox agent.', branch: 'Bounced' },
      { id: 'B2', stepNumber: 2, type: 'task', title: 'Add to Suppression & Halt Sequences', detail: 'Immediately remove from all active campaign audiences and log audit event.', branch: 'Negative / Unsubscribe' },
      { id: 'B3', stepNumber: 3, type: 'end', title: 'Quarantine Complete', detail: 'No further outreach permitted without explicit re-consent.', branch: 'All' },
    ],
  },
];

export function generateInitialInbox(pharmacies: Pharmacy[]): InboxConversation[] {
  const deReplies = [
    {
      subject: 'AW: B2B-Apothekennetzwerk für Arzneimittelbeschaffung',
      folder: 'Interested' as const,
      sentiment: 'Positive' as const,
      intent: 'Interested in medicine sourcing',
      summary: 'Pharmacy manager asks for registration link and details on antibiotic shortage sourcing.',
      body: 'Sehr geehrtes Pharmawood-Team,\n\nvielen Dank für Ihre Nachricht. Besonders beim Ausgleich aktueller Engpässe im Bereich Kinderantibiotika wäre ein verlässliches B2B-Netzwerk für uns sehr hilfreich. Bitte senden Sie uns den Registrierungszugang sowie eine Übersicht der erforderlichen Betriebsnachweise.\n\nMit freundlichen Grüßen\nMag. pharm. Stefan Berger',
      suggested: 'Sehr geehrter Herr Mag. Berger,\n\nvielen Dank für Ihre positive Rückmeldung. Gerne senden wir Ihnen Ihren geschützten Registrierungslink für Pharmawood: https://register.pharmawood.example/invite\n\nWährend der Registrierung benötigen wir lediglich Ihre regulären Apotheken-Betriebsnachweise zur Prüfung.\n\nFreundliche Grüße\nClara Hofer | Pharmawood',
      delta: 14,
    },
    {
      subject: 'Re: Unterstützung bei Lieferengpässen',
      folder: 'Registration Requests' as const,
      sentiment: 'Positive' as const,
      intent: 'Requests onboarding link',
      summary: 'Requests immediate portal registration link for two branch locations.',
      body: 'Guten Tag,\n\nwir würden unsere Hauptapotheke gerne auf Pharmawood registrieren und testen, wie wir Überbestände rechtssicher anderen Apotheken anbieten können. Können wir direkt starten?\n\nBeste Grüße\nApothekenleitung',
      suggested: 'Sehr geehrte Damen und Herren,\n\nwir freuen uns sehr über Ihr Interesse. Über diesen Link können Sie Ihre Registrierung direkt starten: https://register.pharmawood.example/invite\n\nUnser Team begleitet Sie anschließend gerne beim Onboarding.\n\nMit freundlichen Grüßen\nMaximilian Gruber | Pharmawood',
      delta: 16,
    },
    {
      subject: 'Frage zu Gebühren und Zulassungsprüfung',
      folder: 'Questions' as const,
      sentiment: 'Neutral' as const,
      intent: 'Pricing & compliance inquiry',
      summary: 'Asks whether registration has upfront fees and how pharmacy licenses are verified.',
      body: 'Sehr geehrte Damen und Herren,\n\nbevor wir uns registrieren: Entstehen durch die Anmeldung laufende Fixkosten und wie wird sichergestellt, dass ausschließlich zugelassene Apotheken auf der Plattform handeln?\n\nFreundliche Grüße\nGeschäftsführung',
      suggested: 'Sehr geehrte Damen und Herren,\n\ndie Registrierung auf Pharmawood ist kostenfrei. Jede teilnehmende Apotheke durchläuft vor Freischaltung eine sorgfältige Prüfung der behördlichen Betriebserlaubnis durch unser Compliance-Team.\n\nGerne senden wir Ihnen bei Interesse den Registrierungslink zu.\n\nMit freundlichen Grüßen\nDr. Lukas Brenner | Pharmawood',
      delta: 6,
    },
    {
      subject: 'Bitte aus Verteiler entfernen',
      folder: 'Unsubscribe Requests' as const,
      sentiment: 'Negative' as const,
      intent: 'Unsubscribe request',
      summary: 'Requests immediate removal from B2B outreach list.',
      body: 'Guten Tag, wir haben derzeit keinen Bedarf an zusätzlichen B2B-Plattformen. Bitte nehmen Sie unsere E-Mail-Adresse aus Ihrem Verteiler.\n\nDanke und freundliche Grüße',
      suggested: 'Sehr geehrte Damen und Herren,\n\nvielen Dank für Ihre Rückmeldung. Wir haben Ihre Adresse umgehend in unsere Sperrliste aufgenommen; Sie erhalten keine weiteren Nachrichten von uns.\n\nMit freundlichen Grüßen\nPharmawood Team',
      delta: -40,
    },
    {
      subject: 'AW: Bestandsoptimierung zwischen Apotheken',
      folder: 'Follow-up Required' as const,
      sentiment: 'Positive' as const,
      intent: 'Callback / Specialist review requested',
      summary: 'Interested in MedSupply; asks for a brief call next week with Austrian team.',
      body: 'Sehr geehrte Frau Hofer,\n\ndas Thema MedSupply klingt interessant. Da unsere Einkaufsleitung diese Woche auf Fortbildung ist, melden Sie sich gerne ab Montag wieder bei uns.\n\nMit freundlichen Grüßen',
      suggested: 'Sehr geehrte Damen und Herren,\n\nvielen Dank für den Hinweis. Wir haben uns eine Wiedervorlage für Montag notiert und melden uns dann gerne wieder bei Ihrer Einkaufsleitung.\n\nFreundliche Grüße\nClara Hofer | Pharmawood',
      delta: 9,
    },
    {
      subject: 'Kein Bedarf – interne Beschaffungskanäle',
      folder: 'Not Interested' as const,
      sentiment: 'Negative' as const,
      intent: 'Not interested',
      summary: 'Politely declines due to existing regional cooperative.',
      body: 'Guten Tag,\n\nvielen Dank für die Information. Wir decken unseren Bedarf vollständig über unsere bestehende Einkaufskooperation ab und benötigen derzeit keinen weiteren Zugang.',
      suggested: 'Sehr geehrte Damen und Herren,\n\nvielen Dank für Ihre offene Rückmeldung. Wir respektieren das selbstverständlich und wünschen Ihnen weiterhin alles Gute.\n\nMit freundlichen Grüßen\nPharmawood Team',
      delta: -15,
    },
  ];

  const enReplies = [
    {
      subject: 'Re: B2B pharmacy-to-pharmacy sourcing & stock platform',
      folder: 'Interested' as const,
      sentiment: 'Positive' as const,
      intent: 'Interested in EU sourcing',
      summary: 'Benelux pharmacy director interested in surplus balancing and shortage visibility.',
      body: 'Hello Pharmawood Team,\n\nThank you for reaching out. We occasionally face temporary supply gaps on specific cardiovascular generics and would like to review how your EU pharmacy network operates. Please share registration details.\n\nBest regards,\nPharmacy Director',
      suggested: 'Dear Team,\n\nThank you for your reply. We would be delighted to welcome your pharmacy onto Pharmawood. You may start your registration and verification review here: https://register.pharmawood.example/invite\n\nKind regards,\nSophie Weber | Pharmawood',
      delta: 14,
    },
    {
      subject: 'Regulatory & GDP documentation question',
      folder: 'Requires Human Review' as const,
      sentiment: 'Urgent' as const,
      intent: 'Regulatory & GDP compliance inquiry',
      summary: 'Asks specific national regulatory question about cross-border pharmacy stock transfers — requires specialist escalation.',
      body: 'Dear Pharmawood,\n\nCould your compliance team clarify which national wholesale or pharmacy-to-pharmacy rules govern cross-border transfers under GDP guidelines in our jurisdiction?\n\nRegards,\nLead Pharmacist',
      suggested: 'Dear Lead Pharmacist,\n\nThank you for raising this important regulatory question. I am escalating your inquiry directly to our Compliance Reviewer team (Dr. Lukas Brenner), who will provide jurisdiction-specific documentation.\n\nKind regards,\nPharmawood Compliance Desk',
      delta: 5,
    },
    {
      subject: 'Delivery Status Notification (Failure)',
      folder: 'Bounced Emails' as const,
      sentiment: 'Negative' as const,
      intent: 'Hard bounce / invalid mailbox',
      summary: 'SMTP 550 mailbox unavailable — automatically flagged for suppression.',
      body: 'Automated Notice: 550 5.1.1 The email account that you tried to reach does not exist. Please check recipient address.',
      suggested: 'Action: Add contact to suppression list and mark pharmacy email as Invalid.',
      delta: -20,
    },
  ];

  const conversations: InboxConversation[] = [];
  const samplePharmacies = pharmacies.slice(0, 30);

  samplePharmacies.forEach((ph, idx) => {
    const isDach = ph.countryCode === 'AT' || ph.countryCode === 'DE';
    const tpl = isDach ? deReplies[idx % deReplies.length] : enReplies[idx % enReplies.length];

    conversations.push({
      id: `MSG-${String(idx + 1).padStart(3, '0')}`,
      pharmacyId: ph.id,
      pharmacyName: ph.name,
      countryCode: ph.countryCode,
      country: ph.country,
      contactEmail: ph.email,
      subject: tpl.subject,
      folder: tpl.folder,
      language: isDach ? 'German' : 'English',
      sentiment: tpl.sentiment,
      intent: tpl.intent,
      aiSummary: tpl.summary,
      suggestedReply: tpl.suggested,
      recommendedScoreDelta: tpl.delta,
      assignedTo: ph.assignedOwner,
      resolved: idx > 14,
      unread: idx < 8,
      lastActivity: `2026-11-${String(29 - (idx % 12)).padStart(2, '0')} ${String(9 + (idx % 8)).padStart(2, '0')}:${String((idx * 13) % 59).padStart(2, '0')}`,
      internalNotes: idx % 4 === 0 ? ['Prioritize for Q4 onboarding cohort.'] : [],
      messages: [
        {
          id: `M-${idx}-1`,
          sender: 'Pharmawood Acquisition Team',
          senderEmail: isDach ? 'partners-de@pharmawood.example' : 'eu-desk@pharmawood.example',
          direction: 'outbound',
          timestamp: `2026-11-${String(26 - (idx % 10)).padStart(2, '0')} 09:30`,
          body: isDach
            ? `Sehr geehrte Damen und Herren der ${ph.name}, gerne laden wir Sie ein, das Pharmawood B2B-Apothekennetzwerk kennenzulernen.`
            : `Dear ${ph.name} Team, we invite your pharmacy to explore Pharmawood's B2B pharmacy-to-pharmacy marketplace.`,
        },
        {
          id: `M-${idx}-2`,
          sender: ph.name,
          senderEmail: ph.email,
          direction: 'inbound',
          timestamp: `2026-11-${String(29 - (idx % 12)).padStart(2, '0')} ${String(9 + (idx % 8)).padStart(2, '0')}:${String((idx * 13) % 59).padStart(2, '0')}`,
          body: tpl.body,
        },
      ],
    });
  });

  return conversations;
}

export function generateInitialRegistrations(pharmacies: Pharmacy[]): RegistrationRecord[] {
  const candidates = pharmacies.filter((p) => p.registrationStatus !== 'Not Invited').slice(0, 20);
  // If fewer than 20, pad with top eligible pharmacies
  const pool = [...candidates];
  if (pool.length < 20) {
    for (const p of pharmacies) {
      if (pool.length >= 20) break;
      if (!pool.some((x) => x.id === p.id)) pool.push(p);
    }
  }

  const statuses: RegistrationRecord['status'][] = [
    'Onboarding Completed',
    'Registered',
    'Verification Pending',
    'Registration Started',
    'Information Pending',
    'Invitation Sent',
    'Requires Review',
  ];

  return pool.map((ph, idx) => {
    const status =
      ph.registrationStatus !== 'Not Invited'
        ? ph.registrationStatus
        : statuses[idx % statuses.length];
    const progress =
      status === 'Onboarding Completed'
        ? 100
        : status === 'Registered'
        ? 95
        : status === 'Verification Pending'
        ? 75
        : status === 'Information Pending'
        ? 55
        : status === 'Registration Started'
        ? 40
        : status === 'Requires Review'
        ? 65
        : 15;

    return {
      id: `REG-${String(idx + 1).padStart(4, '0')}`,
      pharmacyId: ph.id,
      pharmacyName: ph.name,
      countryCode: ph.countryCode,
      country: ph.country,
      contactEmail: ph.email,
      registrationDate: `2026-11-${String(10 + (idx % 18)).padStart(2, '0')}`,
      source: idx % 3 === 0 ? 'AI Outreach Campaign' : idx % 3 === 1 ? 'Registration Link Invite' : 'Partner Referral',
      campaignId: ph.assignedCampaignIds[0] || 'CMP-001',
      campaignName: ph.countryCode === 'DE' ? 'Germany DACH Expansion — Bavaria & Berlin' : 'Q4 Austria Community & Hospital Pharmacies',
      progress,
      assignedOwner: ph.assignedOwner,
      lastInteraction: `2026-11-${String(18 + (idx % 11)).padStart(2, '0')}`,
      status,
      demoInviteLink: `https://portal.pharmawood.example/register/${ph.id.toLowerCase()}`,
      submittedInfo: {
        legalEntity: `${ph.name} GmbH`,
        pharmacyLicenseRef: `${ph.countryCode}-AP-${7800 + idx}`,
        vatNumber: `${ph.countryCode}U${641200 + idx * 17}`,
        primaryInterest: idx % 2 === 0 ? 'Shortage Medicine Sourcing' : 'Surplus Stock Balancing',
      },
      notes: idx % 2 === 0 ? ['Betriebserlaubnis submitted for verification review.'] : [],
    };
  });
}

const ONBOARDING_STEP_LABELS = [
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
];

export function generateInitialOnboarding(pharmacies: Pharmacy[]): OnboardingCase[] {
  const registered = pharmacies.filter(
    (p) => p.registrationStatus === 'Registered' || p.registrationStatus === 'Onboarding Completed'
  );
  const pool = [...registered];
  for (const p of pharmacies) {
    if (pool.length >= 15) break;
    if (!pool.some((x) => x.id === p.id)) pool.push(p);
  }

  return pool.slice(0, 15).map((ph, idx) => {
    const isCompleted = ph.registrationStatus === 'Onboarding Completed' || idx < 5;
    const isEscalated = idx === 6;
    const completedSteps = isCompleted ? 10 : isEscalated ? 4 : 3 + (idx % 5);

    return {
      id: `ONB-${String(idx + 1).padStart(3, '0')}`,
      pharmacyId: ph.id,
      pharmacyName: ph.name,
      countryCode: ph.countryCode,
      country: ph.country,
      contactEmail: ph.email,
      assignedOwner: ph.assignedOwner,
      startedDate: `2026-11-${String(12 + (idx % 15)).padStart(2, '0')}`,
      status: isCompleted ? 'Completed' : isEscalated ? 'Escalated to Specialist' : 'In Progress',
      steps: ONBOARDING_STEP_LABELS.map((label, sIdx) => ({
        id: `STEP-${idx}-${sIdx + 1}`,
        label,
        completed: sIdx < completedSteps,
        completedAt: sIdx < completedSteps ? `2026-11-${String(14 + (sIdx % 10)).padStart(2, '0')}` : undefined,
      })),
      chatTranscript: [
        {
          id: `C-${idx}-1`,
          sender: 'pharmacy',
          text: ph.countryCode === 'AT' || ph.countryCode === 'DE'
            ? 'Hallo, wie funktioniert die Suche nach kurzfristig benötigten Arzneimitteln über Pharmawood?'
            : 'Hello, how does medicine sourcing work on Pharmawood once our pharmacy is verified?',
          timestamp: '10:14',
        },
        {
          id: `C-${idx}-2`,
          sender: 'ai',
          text: ph.countryCode === 'AT' || ph.countryCode === 'DE'
            ? 'Willkommen bei Pharmawood! Nach Bestätigung Ihrer Betriebsberechtigung können Sie im Sourcing-Bereich eine Bedarfsanfrage erstellen. Zugelassene Partnerapotheken mit verfügbarem Bestand können Ihnen direkt antworten.'
            : 'Welcome to Pharmawood! Once your pharmacy license verification is approved by our team, you can post a sourcing request in the marketplace and connect directly with eligible partner pharmacies holding available inventory.',
          timestamp: '10:14',
        },
      ],
    };
  });
}

export const INITIAL_KNOWLEDGE_BASE: KnowledgeArticle[] = [
  { id: 'KB-01', title: 'What is Pharmawood?', category: 'About Pharmawood', status: 'Approved', language: 'English', summary: 'Overview of Pharmawood Austria-based B2B pharmaceutical marketplace.', content: 'Pharmawood is an Austria-based B2B pharmaceutical marketplace connecting licensed European pharmacies to source shortage medicines, offer available inventory safely, and collaborate within applicable regulatory frameworks.', lastUpdated: '2026-11-20' },
  { id: 'KB-02', title: 'Was ist Pharmawood? (Überblick)', category: 'About Pharmawood', status: 'Approved', language: 'German', summary: 'Überblick über den österreichischen B2B-Apothekenmarktplatz.', content: 'Pharmawood ist ein in Österreich ansässiger B2B-Marktplatz für zugelassene Apotheken in Europa zur Beschaffung bei Lieferengpässen und zum strukturierten Austausch verfügbarer Bestände.', lastUpdated: '2026-11-20' },
  { id: 'KB-03', title: 'How Pharmacy Registration & License Verification Works', category: 'Pharmacy Registration', status: 'Approved', language: 'English', summary: 'Step-by-step registration and human compliance review.', content: 'Pharmacies submit business registration details, VAT ID, and official operating authorization. A human compliance reviewer verifies eligibility before marketplace trading access is enabled.', lastUpdated: '2026-11-18' },
  { id: 'KB-04', title: 'Ablauf der Apotheken-Registrierung', category: 'Pharmacy Registration', status: 'Approved', language: 'German', summary: 'Schritte von der Einladung bis zur Freischaltung.', content: 'Nach Öffnen des persönlichen Registrierungslinks geben Apotheken ihre Firmendaten und Betriebserlaubnis an. Die endgültige Freigabe erfolgt stets durch unser Compliance-Team.', lastUpdated: '2026-11-18' },
  { id: 'KB-05', title: 'Medicine Sourcing Workflow Explained', category: 'Medicine Sourcing', status: 'Approved', language: 'English', summary: 'How pharmacies post shortage needs and match with peers.', content: 'Verified pharmacies enter product specifications and required quantities in the Medicine Sourcing panel. Partner pharmacies can respond with availability subject to standard regulatory transfer requirements.', lastUpdated: '2026-11-16' },
  { id: 'KB-06', title: 'Offering Available Pharmacy Stock', category: 'Available Stock', status: 'Approved', language: 'English', summary: 'Guidelines for listing surplus sealed stock safely.', content: 'Pharmacies may list unopened, temperature-controlled, eligible surplus stock with expiry dates so nearby verified pharmacies can fulfill urgent patient needs.', lastUpdated: '2026-11-15' },
  { id: 'KB-07', title: 'What is MedSupply?', category: 'MedSupply', status: 'Approved', language: 'English', summary: 'MedSupply shortage coordination feature inside Pharmawood.', content: 'MedSupply is Pharmawood’s dedicated shortage coordination workflow helping pharmacies track scarce products and receive structured partner alerts.', lastUpdated: '2026-11-19' },
  { id: 'KB-08', title: 'MedSupply im Apothekenalltag', category: 'MedSupply', status: 'Approved', language: 'German', summary: 'Unterstützung bei Engpass-Arzneimitteln.', content: 'MedSupply bündelt Engpassmeldungen und ermöglicht eine gezielte Suche nach verfügbaren Alternativen im verifizierten Apothekennetzwerk.', lastUpdated: '2026-11-19' },
  { id: 'KB-09', title: 'Platform Features & B2B Dashboard', category: 'Platform Features', status: 'Approved', language: 'English', summary: 'Core modules available after pharmacy onboarding.', content: 'The platform provides sourcing requests, inventory listings, order documentation tracking, and compliance record exports.', lastUpdated: '2026-11-12' },
  { id: 'KB-10', title: 'Frequently Asked Questions — Onboarding', category: 'Frequently Asked Questions', status: 'Approved', language: 'English', summary: 'Answers on costs, verification timelines, and support.', content: 'Registration is free of charge. Verification typically completes within 1–2 business days once valid pharmacy documentation is uploaded.', lastUpdated: '2026-11-22' },
  { id: 'KB-11', title: 'GDPR & B2B Outreach Compliance Standards', category: 'Compliance Information', status: 'Approved', language: 'English', summary: 'How Pharmawood enforces country-specific rules and opt-outs.', content: 'All communications respect EU GDPR, national direct-marketing restrictions, suppression lists, and mandatory opt-out mechanisms.', lastUpdated: '2026-11-21' },
  { id: 'KB-12', title: 'Regulatory Escalation Policy', category: 'Compliance Information', status: 'Approved', language: 'English', summary: 'When AI assistants must escalate to human specialists.', content: 'Any inquiry regarding pharmaceutical trade licensing, narcotics handling, cross-border GDP rules, or national law must be escalated to a Pharmawood Compliance Specialist.', lastUpdated: '2026-11-23' },
  { id: 'KB-13', title: 'Contacting the Pharmawood Vienna Support Team', category: 'Contact and Support', status: 'Approved', language: 'English', summary: 'Partner support hours and escalation contacts.', content: 'Our partner operations team in Vienna is available Monday–Friday 08:30–17:30 CET via onboarding@pharmawood.example.', lastUpdated: '2026-11-14' },
  { id: 'KB-14', title: 'Kontakt & Support für Apotheken (AT/DE)', category: 'Contact and Support', status: 'Approved', language: 'German', summary: 'Direkter Kontakt zum Partner-Support in Wien.', content: 'Unser Betreuungsteam erreichen Sie werktags von 08:30 bis 17:30 Uhr unter onboarding@pharmawood.example.', lastUpdated: '2026-11-14' },
  { id: 'KB-15', title: 'Draft: Cold-Chain Transport Partner Guidelines', category: 'Platform Features', status: 'Draft', language: 'English', summary: 'Internal draft pending legal review (excluded from AI responses).', content: 'Draft documentation covering regional courier partnerships for temperature-sensitive products.', lastUpdated: '2026-11-25' },
];

export function generateInitialTasks(pharmacies: Pharmacy[]): FollowUpTask[] {
  const categories: FollowUpTask['category'][] = [
    'Interested pharmacy follow-up',
    'Registration reminder',
    'Business verification',
    'Compliance review',
    'Email response',
    'Onboarding assistance',
  ];
  const priorities: FollowUpTask['priority'][] = ['High', 'Medium', 'Low'];
  const statuses: FollowUpTask['status'][] = ['To Do', 'In Progress', 'Waiting', 'Completed'];
  const assignees = ['Clara Hofer', 'Maximilian Gruber', 'Dr. Lukas Brenner', 'Sophie Weber', 'Jonas Lindner'];

  return pharmacies.slice(0, 20).map((ph, idx) => ({
    id: `TSK-${String(idx + 1).padStart(3, '0')}`,
    title: `${categories[idx % categories.length]} — ${ph.name}`,
    category: categories[idx % categories.length],
    priority: priorities[idx % priorities.length],
    status: statuses[idx % statuses.length],
    dueDate: `2026-11-${String(28 + (idx % 3)).padStart(2, '0')}`,
    assignee: assignees[idx % assignees.length],
    pharmacyId: ph.id,
    pharmacyName: ph.name,
    notes: `Follow up regarding ${ph.country} B2B onboarding workflow and document check.`,
  }));
}

export const INITIAL_SUPPRESSION: SuppressionRecord[] = [
  { id: 'SUP-01', pharmacyName: 'Rathaus-Apotheke Graz', email: 'optout-1@rathaus-apotheke.example', country: 'Austria', reason: 'Unsubscribed', addedBy: 'Email Response Analysis Agent', dateAdded: '2026-11-24' },
  { id: 'SUP-02', pharmacyName: 'Spree-Apotheke Berlin', email: 'old-info@spree-apotheke.example', country: 'Germany', reason: 'Invalid Contact', addedBy: 'Deliverability Monitoring Agent', dateAdded: '2026-11-22' },
  { id: 'SUP-03', pharmacyName: 'Pharmacie du Palais Lyon', email: 'contact@palais-lyon.example', country: 'France', reason: 'Objected', addedBy: 'Clara Hofer', dateAdded: '2026-11-19' },
  { id: 'SUP-04', pharmacyName: 'Farmacia Garibaldi Roma', email: 'admin@garibaldi-roma.example', country: 'Italy', reason: 'Blocked', addedBy: 'Dr. Lukas Brenner', dateAdded: '2026-11-17' },
  { id: 'SUP-05', pharmacyName: 'Apteka Centralna Warszawa', email: 'biuro@centralna-waw.example', country: 'Poland', reason: 'Duplicate Restriction', addedBy: 'Compliance Validation Agent', dateAdded: '2026-11-15' },
];

export const INITIAL_INTEGRATIONS: IntegrationItem[] = [
  { id: 'INT-01', name: 'Google Places API', category: 'Pharmacy Discovery & Data', description: 'Illustrative geospatial business lookup for pharmacy addresses and websites.', status: 'Connected', lastSynced: '2026-11-29 10:15', simulatedUsage: '1,420 queries / mo', costCategory: 'Pay-as-you-go', notes: 'Configured for AT & DE discovery simulation' },
  { id: 'INT-02', name: 'Authorized Pharmacy Registers', category: 'Pharmacy Discovery & Data', description: 'National EU pharmacy register feeds (e.g., Österreichische Apothekerkammer format).', status: 'Connected', lastSynced: '2026-11-29 09:00', simulatedUsage: '480 records / mo', costCategory: 'Public / Licensed', notes: 'Primary authoritative source' },
  { id: 'INT-03', name: 'Business Directory APIs', category: 'Pharmacy Discovery & Data', description: 'European B2B commercial register enrichment connector.', status: 'Connected', lastSynced: '2026-11-28 18:30', simulatedUsage: '310 lookups / mo', costCategory: 'Tiered Subscription', notes: 'Secondary validation' },
  { id: 'INT-04', name: 'CSV Data Import', category: 'Pharmacy Discovery & Data', description: 'Built-in client-side CSV parser for existing spreadsheet lists.', status: 'Connected', lastSynced: '2026-11-29 11:00', simulatedUsage: 'Local Browser', costCategory: 'Included', notes: 'Zero external cost' },
  { id: 'INT-05', name: 'Existing Pharmawood Database', category: 'Pharmacy Discovery & Data', description: 'Deduplication bridge against existing registered partner records.', status: 'Connected', lastSynced: '2026-11-29 11:45', simulatedUsage: 'Real-time Sync', costCategory: 'Internal', notes: 'Prevents duplicate outreach' },
  { id: 'INT-06', name: 'NeverBounce', category: 'Email Verification', description: 'Illustrative real-time SMTP & MX email verification service.', status: 'Connected', lastSynced: '2026-11-29 11:20', simulatedUsage: '620 checks / mo', costCategory: 'Per-credit ($0.008)', notes: 'Pre-outreach hygiene' },
  { id: 'INT-07', name: 'ZeroBounce', category: 'Email Verification', description: 'Alternative email deliverability and domain validation option.', status: 'Disconnected', lastSynced: '—', simulatedUsage: '0 checks', costCategory: 'Per-credit', notes: 'Available backup provider' },
  { id: 'INT-08', name: 'Hunter', category: 'Email Verification', description: 'Domain pattern & role-based business email verification.', status: 'Disconnected', lastSynced: '—', simulatedUsage: '0 checks', costCategory: 'Monthly Plan', notes: 'Optional enrichment' },
  { id: 'INT-09', name: 'Brevo (Transactional & B2B)', category: 'Email Outreach', description: 'European-hosted EU GDPR email infrastructure option.', status: 'Connected', lastSynced: '2026-11-29 11:44', simulatedUsage: '920 emails / mo', costCategory: 'EU Starter / Business', notes: 'Preferred EU data residency option' },
  { id: 'INT-10', name: 'Keila', category: 'Email Outreach', description: 'Open-source privacy-focused newsletter & campaign engine.', status: 'Disconnected', lastSynced: '—', simulatedUsage: '0 emails', costCategory: 'Self-hosted / SaaS', notes: 'Illustrative option' },
  { id: 'INT-11', name: 'Amazon SES', category: 'Email Outreach', description: 'High-volume AWS EU-Central-1 (Frankfurt) SMTP relay.', status: 'Requires Attention', lastSynced: '2026-11-27 16:00', simulatedUsage: '140 emails / mo', costCategory: 'Usage-based', notes: 'DMARC alignment check pending' },
  { id: 'INT-12', name: 'Mailgun', category: 'Email Outreach', description: 'Developer email API with EU region routing.', status: 'Disconnected', lastSynced: '—', simulatedUsage: '0 emails', costCategory: 'Usage-based', notes: 'Illustrative option' },
  { id: 'INT-13', name: 'Postmark', category: 'Email Outreach', description: 'Transactional email specialist (subject to provider use-case policies).', status: 'Connected', lastSynced: '2026-11-29 08:40', simulatedUsage: '185 invites / mo', costCategory: 'Monthly Tier', notes: 'Used strictly for registration & onboarding emails' },
  { id: 'INT-14', name: 'Google Gemini', category: 'AI Providers', description: 'Illustrative LLM provider for German/English drafting & inbox classification.', status: 'Connected', lastSynced: '2026-11-29 11:48', simulatedUsage: '54k tokens / mo', costCategory: 'Token-based', notes: 'Simulated in frontend demo' },
  { id: 'INT-15', name: 'OpenAI', category: 'AI Providers', description: 'Alternative LLM provider option for classification and scoring.', status: 'Disconnected', lastSynced: '—', simulatedUsage: '0 tokens', costCategory: 'Token-based', notes: 'Optional fallback' },
  { id: 'INT-16', name: 'Anthropic Claude', category: 'AI Providers', description: 'Alternative LLM provider for long compliance summarization.', status: 'Disconnected', lastSynced: '—', simulatedUsage: '0 tokens', costCategory: 'Token-based', notes: 'Optional fallback' },
  { id: 'INT-17', name: 'n8n (Self-Hosted EU)', category: 'Workflow Automation', description: 'Open-source workflow orchestration for webhooks and CRM sync.', status: 'Connected', lastSynced: '2026-11-29 11:30', simulatedUsage: '410 runs / mo', costCategory: 'Self-hosted', notes: 'Handles simulated registration webhooks' },
  { id: 'INT-18', name: 'Make', category: 'Workflow Automation', description: 'Visual cloud automation scenario builder.', status: 'Disconnected', lastSynced: '—', simulatedUsage: '0 ops', costCategory: 'Monthly Plan', notes: 'Illustrative option' },
  { id: 'INT-19', name: 'Zapier', category: 'Workflow Automation', description: 'SaaS integration bridge for notifications and spreadsheets.', status: 'Disconnected', lastSynced: '—', simulatedUsage: '0 tasks', costCategory: 'Monthly Plan', notes: 'Illustrative option' },
  { id: 'INT-20', name: 'Pharmawood Registration & Onboarding API', category: 'Pharmawood Platform', description: 'Native platform webhook & status sync for pharmacy registration and onboarding.', status: 'Connected', lastSynced: '2026-11-29 11:46', simulatedUsage: '68 webhooks / mo', costCategory: 'Internal Platform', notes: 'Simulated bidirectional sync' },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'NTF-01', title: 'Positive campaign response', message: 'Apotheke zum Goldenen Adler (Wien) requested a registration link.', type: 'success', timestamp: '2 mins ago', read: false, targetSection: 'ai-inbox' },
  { id: 'NTF-02', title: 'Compliance review required', message: 'Italy Lombardy & Lazio campaign requires Garante policy sign-off.', type: 'warning', timestamp: '18 mins ago', read: false, targetSection: 'compliance' },
  { id: 'NTF-03', title: 'Discovery job completed', message: 'JOB-2026-010 discovered 24 pharmacies in Wien (21 verified).', type: 'info', timestamp: '1 hour ago', read: false, targetSection: 'discovery' },
  { id: 'NTF-04', title: 'Registration completed', message: 'Löwen-Apotheke München completed registration verification.', type: 'success', timestamp: '2 hours ago', read: false, targetSection: 'registrations' },
  { id: 'NTF-05', title: 'New qualified pharmacy lead', message: 'Marien-Apotheke Graz scored 91/100 (Hot Lead).', type: 'info', timestamp: '3 hours ago', read: false, targetSection: 'lead-qualification' },
  { id: 'NTF-06', title: 'Invalid email detected', message: '1 hard bounce detected for Spree-Apotheke Berlin; added to suppression.', type: 'error', timestamp: '4 hours ago', read: true, targetSection: 'deliverability' },
  { id: 'NTF-07', title: 'Onboarding completed', message: 'Kaiserkrone Apotheke completed all 10 onboarding steps.', type: 'success', timestamp: '5 hours ago', read: true, targetSection: 'onboarding' },
  { id: 'NTF-08', title: 'Integration attention needed', message: 'Amazon SES connector flagged DMARC alignment check.', type: 'warning', timestamp: '6 hours ago', read: true, targetSection: 'integrations' },
  { id: 'NTF-09', title: 'Campaign paused', message: 'France Urban Compounding Wave paused after daily limit.', type: 'info', timestamp: 'Yesterday', read: true, targetSection: 'campaigns' },
  { id: 'NTF-10', title: 'Human escalation flagged', message: 'Dutch pharmacy asked GDP cross-border compliance question.', type: 'warning', timestamp: 'Yesterday', read: true, targetSection: 'ai-inbox' },
  { id: 'NTF-11', title: 'Sending limit milestone', message: 'CMP-001 reached 80% of daily Austrian warm-up quota.', type: 'info', timestamp: 'Yesterday', read: true, targetSection: 'deliverability' },
  { id: 'NTF-12', title: 'Registration started', message: 'Hirsch-Apotheke München started registration portal form.', type: 'success', timestamp: '2 days ago', read: true, targetSection: 'registrations' },
  { id: 'NTF-13', title: 'Knowledge base updated', message: 'Regulatory Escalation Policy approved for AI Onboarding Assistant.', type: 'info', timestamp: '2 days ago', read: true, targetSection: 'onboarding' },
  { id: 'NTF-14', title: 'Duplicate contact merged', message: 'Discovery deduplication merged 3 duplicate Wien records.', type: 'info', timestamp: '2 days ago', read: true, targetSection: 'database' },
  { id: 'NTF-15', title: 'Lead score recalculated', message: 'Batch scoring updated 46 German pharmacy leads.', type: 'info', timestamp: '3 days ago', read: true, targetSection: 'lead-qualification' },
  { id: 'NTF-16', title: 'Follow-up task overdue', message: 'Registration reminder due for Stadt-Apotheke Mariahilf.', type: 'warning', timestamp: '3 days ago', read: true, targetSection: 'tasks' },
  { id: 'NTF-17', title: 'Policy review approved', message: 'Austria & Germany DACH outreach guidelines re-verified.', type: 'success', timestamp: '4 days ago', read: true, targetSection: 'compliance' },
  { id: 'NTF-18', title: 'Monthly analytics snapshot', message: 'Executive summary report ready for November review.', type: 'info', timestamp: '5 days ago', read: true, targetSection: 'reports' },
  { id: 'NTF-19', title: 'Unsubscribe processed', message: 'Rathaus-Apotheke Graz opted out and was suppressed.', type: 'info', timestamp: '6 days ago', read: true, targetSection: 'compliance' },
  { id: 'NTF-20', title: 'Team member assigned', message: 'Sophie Weber assigned to Benelux Surplus Pilot.', type: 'info', timestamp: '1 week ago', read: true, targetSection: 'team' },
];

export const INITIAL_AUDIT_LOGS: AuditLogEntry[] = Array.from({ length: 40 }).map((_, idx) => {
  const actions = [
    { actor: 'Pharmacy Discovery Agent', action: 'Discovered & deduplicated batch', entity: 'JOB-2026-010 (AT)', prev: 'Queued', next: 'Completed', result: 'Success' as const },
    { actor: 'Contact Enrichment Agent', action: 'Verified business domain & MX', entity: 'PHW-0001', prev: 'Pending', next: 'Verified', result: 'Success' as const },
    { actor: 'Compliance Validation Agent', action: 'Approved campaign eligibility', entity: 'CMP-001 (Austria)', prev: 'Pending Review', next: 'Eligible', result: 'Success' as const },
    { actor: 'Dr. Lukas Brenner', action: 'Restricted country policy', entity: 'Poland (PL)', prev: 'Pending Legal Review', next: 'Restricted', result: 'Blocked' as const },
    { actor: 'Clara Hofer', action: 'Launched simulated campaign', entity: 'CMP-001', prev: 'Scheduled', next: 'Running', result: 'Success' as const },
    { actor: 'Email Response Analysis Agent', action: 'Classified positive reply', entity: 'MSG-001', prev: 'Unread', next: 'Interested', result: 'Success' as const },
    { actor: 'Deliverability Monitoring Agent', action: 'Suppressed hard bounce', entity: 'SUP-02', prev: 'Eligible', next: 'Invalid / Suppressed', result: 'Warning' as const },
    { actor: 'Registration Assistant Agent', action: 'Processed registration webhook', entity: 'REG-0002', prev: 'Verification Pending', next: 'Registered', result: 'Success' as const },
  ];
  const item = actions[idx % actions.length];
  return {
    id: `AUD-${String(40 - idx).padStart(4, '0')}`,
    timestamp: `2026-11-${String(29 - Math.floor(idx / 4)).padStart(2, '0')} ${String(17 - (idx % 9)).padStart(2, '0')}:${String((idx * 11) % 59).padStart(2, '0')}`,
    actor: item.actor,
    action: item.action,
    entity: item.entity,
    previousStatus: item.prev,
    updatedStatus: item.next,
    result: item.result,
  };
});

export const INITIAL_TEAM: TeamMember[] = [
  { id: 'USR-01', name: 'Maximilian Gruber', email: 'm.gruber@pharmawood.example', role: 'Administrator', status: 'Active', assignedCampaigns: 4, assignedTasks: 6, lastActive: 'Online now', avatar: '/src/assets/images/avatar_admin_1795953468619.jpg' },
  { id: 'USR-02', name: 'Clara Hofer', email: 'c.hofer@pharmawood.example', role: 'Campaign Manager', status: 'Active', assignedCampaigns: 3, assignedTasks: 7, lastActive: '12 mins ago', avatar: '/src/assets/images/avatar_campaign_mgr_1795953468201.jpg' },
  { id: 'USR-03', name: 'Dr. Lukas Brenner', email: 'l.brenner@pharmawood.example', role: 'Compliance Reviewer', status: 'Active', assignedCampaigns: 2, assignedTasks: 4, lastActive: '28 mins ago', avatar: '/src/assets/images/avatar_compliance_1795953468782.jpg' },
  { id: 'USR-04', name: 'Sophie Weber', email: 's.weber@pharmawood.example', role: 'Campaign Manager', status: 'Active', assignedCampaigns: 2, assignedTasks: 3, lastActive: '1 hour ago' },
  { id: 'USR-05', name: 'Jonas Lindner', email: 'j.lindner@pharmawood.example', role: 'Analyst', status: 'Active', assignedCampaigns: 1, assignedTasks: 2, lastActive: '3 hours ago' },
];

export const INITIAL_SETTINGS: AppSettings = {
  organizationName: 'Pharmawood GmbH (Demo Workspace)',
  legalEntity: 'Pharmawood B2B Pharmaceutical Marketplace',
  headquarters: 'Wien, Österreich',
  primaryDomain: 'outreach.pharmawood.example',
  defaultSenderName: 'Pharmawood Partner Team',
  defaultReplyTo: 'partners@pharmawood.example',
  timezone: 'Europe/Vienna (CET)',
  dailySendingLimit: 120,
  monthlyDiscoveryTarget: 750,
  dataRetentionDays: 365,
  businessHoursOnly: true,
  autoRequireComplianceReview: true,
  notifyOnPositiveReply: true,
  notifyOnBounceSpike: true,
  notifyOnRegistration: true,
};

export const INITIAL_DELIVERABILITY: DeliverabilityState = {
  readinessScore: 91,
  domain: 'outreach.pharmawood.example',
  dailyLimit: 120,
  dailyUsed: 58,
  deliveryRate: 96.4,
  bounceRate: 2.8,
  hardBounceRate: 1.1,
  softBounceRate: 1.7,
  spamComplaintRate: 0.08,
  unsubscribeRate: 1.4,
  checks: [
    { id: 'CHK-1', name: 'SPF Record (v=spf1)', status: 'Configured', detail: 'Includes authorized EU relay servers; 0 lookup errors.', lastChecked: '2026-11-29 11:45' },
    { id: 'CHK-2', name: 'DKIM 2048-bit Signature', status: 'Configured', detail: 'Selector pw2026._domainkey verified.', lastChecked: '2026-11-29 11:45' },
    { id: 'CHK-3', name: 'DMARC Policy (p=quarantine)', status: 'Requires Attention', detail: 'Valid syntax; consider upgrading from p=quarantine to p=reject after warm-up.', lastChecked: '2026-11-29 11:45' },
    { id: 'CHK-4', name: 'Sender Identity & Custom Tracking Domain', status: 'Configured', detail: 'Dedicated subdomain aligned with pharmawood.example.', lastChecked: '2026-11-29 11:45' },
    { id: 'CHK-5', name: 'Reply-To Mailbox Monitoring', status: 'Configured', detail: 'Monitored by AI Response Analysis Agent.', lastChecked: '2026-11-29 11:45' },
    { id: 'CHK-6', name: 'One-Click Unsubscribe Header (RFC 8058)', status: 'Configured', detail: 'List-Unsubscribe header verified across all templates.', lastChecked: '2026-11-29 11:45' },
    { id: 'CHK-7', name: 'Automated Bounce Handling Webhook', status: 'Configured', detail: 'Hard bounces auto-added to Suppression List.', lastChecked: '2026-11-29 11:45' },
    { id: 'CHK-8', name: 'Global Suppression List Enforcement', status: 'Configured', detail: '5 suppressed domains/addresses blocked prior to send.', lastChecked: '2026-11-29 11:45' },
  ],
  bounceLogs: [
    { id: 'BNC-01', email: 'old-info@spree-apotheke.example', pharmacyName: 'Spree-Apotheke Berlin', type: 'Hard Bounce', reason: '550 5.1.1 User unknown in virtual mailbox table', timestamp: '2026-11-22 10:14' },
    { id: 'BNC-02', email: 'kontakt@linz-west-apotheke.example', pharmacyName: 'Apotheke Linz West', type: 'Soft Bounce', reason: '452 4.2.2 Mailbox temporarily over quota', timestamp: '2026-11-26 14:22' },
    { id: 'BNC-03', email: 'admin@milano-sanita.example', pharmacyName: 'Farmacia Sanità Milano', type: 'Soft Bounce', reason: '421 Temporary greylisting delay', timestamp: '2026-11-27 09:08' },
  ],
};
