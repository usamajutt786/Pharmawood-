import {
  Pharmacy,
  PharmacyType,
  VerificationStatus,
  OutreachEligibility,
  OutreachStatus,
  RegistrationStatus,
  LeadClassification,
  PipelineStage,
} from '../types/pharmawood';
import { EU_COUNTRIES_INITIAL } from './countries';

const AT_CITIES = [
  { city: 'Wien', region: 'Wien', streets: ['Mariahilfer Straße', 'Kärntner Straße', 'Landstraßer Hauptstraße', 'Favoritenstraße', 'Taborstraße', 'Währinger Straße'] },
  { city: 'Graz', region: 'Steiermark', streets: ['Herrengasse', 'Annenstraße', 'Jakominiplatz', 'Münzgrabenstraße'] },
  { city: 'Linz', region: 'Oberösterreich', streets: ['Landstraße', 'Wiener Straße', 'Mozartstraße'] },
  { city: 'Salzburg', region: 'Salzburg', streets: ['Getreidegasse', 'Linzer Gasse', 'Alpenstraße'] },
  { city: 'Innsbruck', region: 'Tirol', streets: ['Maria-Theresien-Straße', 'Museumstraße', 'Leopoldstraße'] },
  { city: 'Klagenfurt', region: 'Kärnten', streets: ['Alter Platz', 'Bahnhofstraße'] },
];

const DE_CITIES = [
  { city: 'München', region: 'Bayern', streets: ['Sendlinger Straße', 'Leopoldstraße', 'Neuhauser Straße', 'Brienner Straße', 'Maximilianstraße'] },
  { city: 'Berlin', region: 'Berlin', streets: ['Kurfürstendamm', 'Friedrichstraße', 'Schönhauser Allee', 'Karl-Marx-Straße'] },
  { city: 'Hamburg', region: 'Hamburg', streets: ['Mönckebergstraße', 'Eppendorfer Landstraße', 'Grindelallee'] },
  { city: 'Frankfurt am Main', region: 'Hessen', streets: ['Zeil', 'Berger Straße', 'Schweizer Straße'] },
  { city: 'Köln', region: 'Nordrhein-Westfalen', streets: ['Hohe Straße', 'Aachener Straße', 'Schildergasse'] },
  { city: 'Stuttgart', region: 'Baden-Württemberg', streets: ['Königstraße', 'Tübinger Straße'] },
];

const OTHER_CITIES: Record<string, { city: string; region: string; street: string }[]> = {
  FR: [
    { city: 'Paris', region: 'Île-de-France', street: 'Rue de Rivoli' },
    { city: 'Lyon', region: 'Auvergne-Rhône-Alpes', street: 'Rue de la République' },
    { city: 'Marseille', region: 'Provence-Alpes-Côte d’Azur', street: 'La Canebière' },
  ],
  IT: [
    { city: 'Milano', region: 'Lombardia', street: 'Corso Buenos Aires' },
    { city: 'Roma', region: 'Lazio', street: 'Via Nazionale' },
    { city: 'Torino', region: 'Piemonte', street: 'Via Roma' },
  ],
  ES: [
    { city: 'Madrid', region: 'Comunidad de Madrid', street: 'Calle de Alcalá' },
    { city: 'Barcelona', region: 'Cataluña', street: 'Rambla de Catalunya' },
    { city: 'Valencia', region: 'Comunidad Valenciana', street: 'Calle Colón' },
  ],
  NL: [
    { city: 'Amsterdam', region: 'Noord-Holland', street: 'Keizersgracht' },
    { city: 'Rotterdam', region: 'Zuid-Holland', street: 'Coolsingel' },
  ],
  BE: [
    { city: 'Bruxelles', region: 'Brussels-Capital', street: 'Avenue Louise' },
    { city: 'Antwerpen', region: 'Vlaanderen', street: 'Meir' },
  ],
  PL: [
    { city: 'Warszawa', region: 'Mazowieckie', street: 'Ulica Marszałkowska' },
    { city: 'Kraków', region: 'Małopolskie', street: 'Ulica Floriańska' },
  ],
  CZ: [
    { city: 'Praha', region: 'Hlavní město Praha', street: 'Václavské náměstí' },
    { city: 'Brno', region: 'Jihomoravský kraj', street: 'Masarykova' },
  ],
  PT: [{ city: 'Lisboa', region: 'Lisboa', street: 'Avenida da Liberdade' }],
  SE: [{ city: 'Stockholm', region: 'Stockholm', street: 'Drottninggatan' }],
  DK: [{ city: 'København', region: 'Hovedstaden', street: 'Strøget' }],
  FI: [{ city: 'Helsinki', region: 'Uusimaa', street: 'Mannerheimintie' }],
  IE: [{ city: 'Dublin', region: 'Leinster', street: 'Grafton Street' }],
  HU: [{ city: 'Budapest', region: 'Central Hungary', street: 'Váci utca' }],
  SK: [{ city: 'Bratislava', region: 'Bratislava Region', street: 'Obchodná' }],
  SI: [{ city: 'Ljubljana', region: 'Osrednjeslovenska', street: 'Slovenska cesta' }],
  HR: [{ city: 'Zagreb', region: 'City of Zagreb', street: 'Ilica' }],
  RO: [{ city: 'București', region: 'Bucharest', street: 'Bulevardul Magheru' }],
  BG: [{ city: 'Sofia', region: 'Sofia City', street: 'Vitosha Boulevard' }],
  GR: [{ city: 'Athens', region: 'Attica', street: 'Ermou Street' }],
  LU: [{ city: 'Luxembourg', region: 'Luxembourg', street: 'Grand-Rue' }],
  EE: [{ city: 'Tallinn', region: 'Harju', street: 'Viru tänav' }],
  LV: [{ city: 'Rīga', region: 'Rīga', street: 'Brīvības iela' }],
  LT: [{ city: 'Vilnius', region: 'Vilnius', street: 'Gedimino prospektas' }],
  CY: [{ city: 'Nicosia', region: 'Nicosia', street: 'Makarios Avenue' }],
  MT: [{ city: 'Valletta', region: 'South Eastern', street: 'Republic Street' }],
};

const AT_NAMES = [
  'Apotheke zum Goldenen Adler',
  'Stadt-Apotheke Mariahilf',
  'Marien-Apotheke',
  'Salvator Apotheke',
  'Kaiserkrone Apotheke',
  'Alte Hof-Apotheke',
  'Apotheke zur Heiligen Dreifaltigkeit',
  'Engel-Apotheke',
  'St. Georg Apotheke',
  'Lindwurm-Apotheke',
  'Sonnen-Apotheke',
  'Belvedere Apotheke',
  'Rathaus-Apotheke',
  'Schloss-Apotheke',
  'Donau-Apotheke',
  'Mozart-Apotheke',
  'Alpen-Apotheke',
  'Bären-Apotheke',
  'Kreuz-Apotheke',
  'Rosen-Apotheke',
  'Linden-Apotheke',
  'Prater-Apotheke',
  'Ringstraßen-Apotheke',
  'Mur-Apotheke',
];

const DE_NAMES = [
  'Löwen-Apotheke',
  'Hirsch-Apotheke',
  'Adler-Apotheke',
  'Kronen-Apotheke',
  'Stern-Apotheke',
  'Victoria-Apotheke',
  'Viktoria-Apotheke',
  'Mohren-Apotheke',
  'Rats-Apotheke',
  'Bahnhof-Apotheke',
  'Zentral-Apotheke',
  'Bavaria-Apotheke',
  'Alster-Apotheke',
  'Main-Apotheke',
  'Dom-Apotheke',
  'Neckar-Apotheke',
  'Isar-Apotheke',
  'Spree-Apotheke',
  'Schwanen-Apotheke',
  'Pelikan-Apotheke',
  'Hansa-Apotheke',
  'Mercator-Apotheke',
  'Paracelsus-Apotheke',
  'Aesculap-Apotheke',
];

const EU_NAME_TEMPLATES: Record<string, string[]> = {
  FR: ['Pharmacie Saint-Michel', 'Pharmacie Centrale', 'Pharmacie des Halles', 'Pharmacie Pasteur', 'Pharmacie Lafayette', 'Pharmacie du Palais'],
  IT: ['Farmacia San Marco', 'Farmacia Centrale', 'Farmacia Santa Maria', 'Farmacia del Duomo', 'Farmacia Garibaldi'],
  ES: ['Farmacia Mayor', 'Farmacia San Fernando', 'Farmacia Rambla', 'Farmacia Turia', 'Farmacia Cervantes'],
  NL: ['Apotheek De Waag', 'Stadsapotheek Centrum', 'Apotheek Maasstad', 'Apotheek Keizersgracht'],
  BE: ['Pharmacie Louise', 'Apotheek Meir', 'Pharmacie Royale', 'Apotheek Schelde'],
  PL: ['Apteka Pod Orłem', 'Apteka Centralna', 'Apteka Słoneczna'],
  CZ: ['Lékárna U Zlatého Lva', 'Lékárna Centrum', 'Lékárna Morava'],
};

const DATA_SOURCES = [
  'National Pharmacy Register',
  'Authorized Business Directory',
  'Public Pharmacy Directory',
  'Google Places API (Simulated)',
  'Existing Client Database',
];

const OWNERS = [
  'Maximilian Gruber',
  'Clara Hofer',
  'Dr. Lukas Brenner',
  'Sophie Weber',
  'Jonas Lindner',
];

const PHARMACY_TYPES: PharmacyType[] = [
  'Independent Community Pharmacy',
  'Pharmacy Chain / Group',
  'Hospital-Affiliated Pharmacy',
  'Compounding Pharmacy',
  'Specialty Pharmacy',
];

function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[äöüß]/g, (c) => ({ ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' }[c] || c))
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function generateMockPharmacies(): Pharmacy[] {
  const list: Pharmacy[] = [];
  let counter = 1;

  for (const country of EU_COUNTRIES_INITIAL) {
    const count = country.discovered;
    for (let i = 0; i < count; i++) {
      const id = `PHW-${String(counter).padStart(4, '0')}`;
      let name = '';
      let city = '';
      let region = '';
      let address = '';

      if (country.code === 'AT') {
        const c = AT_CITIES[i % AT_CITIES.length];
        const baseName = AT_NAMES[i % AT_NAMES.length];
        const suffix = i >= AT_NAMES.length ? ` ${c.city}` : i % 3 === 0 ? ` ${c.city}` : '';
        name = `${baseName}${suffix}`;
        city = c.city;
        region = c.region;
        address = `${c.streets[i % c.streets.length]} ${12 + (i * 7) % 140}, ${1010 + (i % 9) * 10} ${c.city}`;
      } else if (country.code === 'DE') {
        const c = DE_CITIES[i % DE_CITIES.length];
        const baseName = DE_NAMES[i % DE_NAMES.length];
        name = `${baseName} ${c.city}`;
        city = c.city;
        region = c.region;
        address = `${c.streets[i % c.streets.length]} ${8 + (i * 5) % 120}, ${80331 + (i % 15) * 100} ${c.city}`;
      } else {
        const cityList = OTHER_CITIES[country.code] || [{ city: country.name, region: country.name, street: 'Central Avenue' }];
        const c = cityList[i % cityList.length];
        const templates = EU_NAME_TEMPLATES[country.code] || [`${country.name} Central Pharmacy`, `${c.city} Health Pharmacy`];
        name = `${templates[i % templates.length]}${i >= templates.length ? ` #${i + 1}` : ''}`;
        city = c.city;
        region = c.region;
        address = `${c.street} ${10 + i * 4}, ${c.city}`;
      }

      const slug = slugify(`${name}-${counter}`);
      const isVerified = i < country.verified;
      const isEligible = i < country.eligible;
      const isSent = i < country.emailsSent;
      const isInterested = i < country.interested;
      const isRegistered = i < country.registered;

      let verificationStatus: VerificationStatus = 'Pending';
      if (isVerified) verificationStatus = 'Verified';
      else if (i === country.verified && count > country.verified + 1) verificationStatus = 'Requires Review';
      else if (i === count - 1 && count > 5) verificationStatus = 'Invalid';
      else if (i % 7 === 0) verificationStatus = 'Unverified';

      let outreachEligibility: OutreachEligibility = 'Pending Review';
      if (country.policyStatus === 'Outreach Disabled' || country.policyStatus === 'Restricted') {
        outreachEligibility = 'Restricted';
      } else if (isEligible) {
        outreachEligibility = 'Eligible';
      } else if (verificationStatus === 'Invalid') {
        outreachEligibility = 'Do Not Contact';
      } else if (i % 19 === 0 && !isRegistered) {
        outreachEligibility = 'Unsubscribed';
      }

      let outreachStatus: OutreachStatus = 'Not Contacted';
      if (isInterested) outreachStatus = 'Interested';
      else if (isSent && i % 5 === 0) outreachStatus = 'Responded';
      else if (isSent && verificationStatus === 'Invalid') outreachStatus = 'Bounced';
      else if (isSent) outreachStatus = 'Contacted';
      else if (isEligible && i % 4 === 0) outreachStatus = 'Queued';

      let registrationStatus: RegistrationStatus = 'Not Invited';
      if (isRegistered) registrationStatus = i % 2 === 0 ? 'Onboarding Completed' : 'Registered';
      else if (isInterested && i % 2 === 0) registrationStatus = 'Registration Started';
      else if (isInterested) registrationStatus = 'Invitation Sent';

      const leadScore = isRegistered
        ? 92 + (counter % 7)
        : isInterested
        ? 82 + (counter % 11)
        : isEligible
        ? 64 + (counter % 20)
        : isVerified
        ? 48 + (counter % 15)
        : 24 + (counter % 20);

      let leadClassification: LeadClassification = 'Cold Lead';
      if (leadScore >= 82) leadClassification = 'Hot Lead';
      else if (leadScore >= 65) leadClassification = 'Warm Lead';
      else if (verificationStatus === 'Requires Review') leadClassification = 'Requires Review';
      else if (verificationStatus === 'Invalid') leadClassification = 'Unqualified';

      let pipelineStage: PipelineStage = 'Discovered';
      if (registrationStatus === 'Onboarding Completed') pipelineStage = 'Onboarded';
      else if (registrationStatus === 'Registered') pipelineStage = 'Registered';
      else if (registrationStatus === 'Registration Started' || registrationStatus === 'Invitation Sent') pipelineStage = 'Registration Pending';
      else if (leadScore >= 76 && isEligible) pipelineStage = 'Qualified';
      else if (outreachStatus === 'Interested' || outreachStatus === 'Responded') pipelineStage = 'Responded';
      else if (outreachStatus === 'Contacted') pipelineStage = 'Contacted';
      else if (isEligible) pipelineStage = 'Outreach Eligible';
      else if (isVerified) pipelineStage = 'Verified';

      const pType = PHARMACY_TYPES[counter % PHARMACY_TYPES.length];
      const lang: 'German (Formal Sie)' | 'English' =
        country.code === 'AT' || country.code === 'DE' ? 'German (Formal Sie)' : 'English';

      const sourcingNeeds =
        pType === 'Hospital-Affiliated Pharmacy'
          ? ['Hospital specialty generics & parenteral stock', 'Regional shortage backup sourcing']
          : pType === 'Compounding Pharmacy'
          ? ['Active pharmaceutical ingredient (API) secondary sourcing', 'Seasonal respiratory & pediatric formulations']
          : ['Shortage-affected antibiotics & cardiovascular SKUs', 'Cross-pharmacy urgent stock replenishment'];

      const invOpportunities = [
        'Short-dated sealed OTC & Rx surplus redistribution (if eligible)',
        'High-margin seasonal stock balancing with nearby regional pharmacies',
      ];

      list.push({
        id,
        name,
        countryCode: country.code,
        country: country.name,
        region,
        city,
        address,
        website: `https://${slug}.example`,
        email: `kontakt@${slug}.example`,
        phone: country.code === 'AT' ? `+43 1 555 ${String(1000 + counter)}` : country.code === 'DE' ? `+49 89 555 ${String(1000 + counter)}` : `+${30 + (counter % 18)} 555 ${String(1000 + counter)}`,
        contactPerson: counter % 3 === 0 ? (country.code === 'AT' || country.code === 'DE' ? 'Mag. pharm. Stefan Berger' : 'Dr. Claire Laurent') : undefined,
        pharmacyType: pType,
        verificationStatus,
        emailVerified: isVerified,
        websiteVerified: isVerified || i % 2 === 0,
        businessVerified: isVerified,
        phoneAvailable: true,
        confidenceScore: isVerified ? 88 + (counter % 11) : 52 + (counter % 24),
        lastVerifiedDate: isVerified ? '2026-11-22' : '2026-11-14',
        leadScore,
        leadClassification,
        pipelineStage,
        outreachEligibility,
        outreachStatus,
        registrationStatus,
        dataSource: DATA_SOURCES[counter % DATA_SOURCES.length],
        sourceReliability: counter % 5 === 0 ? 'Medium' : 'High',
        assignedOwner: OWNERS[counter % OWNERS.length],
        assignedCampaignIds:
          country.code === 'AT' ? ['CMP-001'] : country.code === 'DE' ? ['CMP-002'] : isEligible ? ['CMP-003'] : [],
        tags: [
          country.priority === 'Priority' ? 'DACH Priority' : 'EU Expansion',
          pType.split(' ')[0],
          ...(isInterested ? ['Interested'] : []),
        ],
        lastUpdated: `2026-11-${String(10 + (counter % 19)).padStart(2, '0')}`,
        verifiedFacts: {
          registerId: `${country.code}-REG-${40100 + counter}`,
          operatingModel: pType,
          primaryLanguage: lang,
          publicDirectoryListed: true,
        },
        aiInferred: {
          summary: `AI profile estimate: ${pType.toLowerCase()} operating in ${city}, ${country.name}. Likely suited for B2B pharmacy-to-pharmacy shortage sourcing and surplus balancing, subject to license verification during registration.`,
          potentialSourcingNeeds: sourcingNeeds,
          potentialInventoryOpportunities: invOpportunities,
          scoreFactors: [
            { label: 'Verified Pharmacy Business', points: isVerified ? 28 : 10, note: isVerified ? 'Matched against national register record' : 'Awaiting register match' },
            { label: 'Valid Business Contact Info', points: isVerified ? 22 : 8, note: 'Role-based pharmacy domain validated' },
            { label: 'Marketplace Fit & Type', points: 20, note: `${pType} shows strong peer trading alignment` },
            { label: 'Engagement & Reply Signal', points: isInterested ? 24 : isSent ? 10 : 4, note: isInterested ? 'Positive B2B reply logged in AI Inbox' : 'Pending outreach engagement' },
          ],
        },
        notes: isInterested
          ? [`Pharmacy expressed interest in Pharmawood medicine sourcing workflow (${city}).`]
          : [],
        timeline: [
          {
            id: `TL-${counter}-1`,
            date: '2026-11-12 09:15',
            actor: 'Pharmacy Discovery Agent',
            title: 'Record Discovered',
            detail: `Extracted from ${DATA_SOURCES[counter % DATA_SOURCES.length]} (${country.name})`,
          },
          ...(isVerified
            ? [
                {
                  id: `TL-${counter}-2`,
                  date: '2026-11-14 14:30',
                  actor: 'Contact Enrichment Agent',
                  title: 'Contact & Domain Verified',
                  detail: `MX & website checks passed (confidence ${88 + (counter % 11)}%)`,
                },
              ]
            : []),
          ...(isSent
            ? [
                {
                  id: `TL-${counter}-3`,
                  date: '2026-11-19 10:05',
                  actor: 'Outreach Execution Agent',
                  title: 'Simulated Outreach Dispatched',
                  detail: `Sent ${lang} introduction email`,
                },
              ]
            : []),
        ],
      });

      counter++;
    }
  }

  return list;
}
