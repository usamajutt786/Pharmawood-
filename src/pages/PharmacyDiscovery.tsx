import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Play,
  Pause,
  XCircle,
  CheckCircle2,
  Eye,
  X,
  Database,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DiscoveryJob, Pharmacy, PharmacyType } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';

export const PharmacyDiscovery: React.FC = () => {
  const { countries, discoveryJobs, addDiscoveredPharmacies, navigate, emergencyPaused } = useApp();

  const [countryCode, setCountryCode] = useState('AT');
  const [region, setRegion] = useState('Wien / Niederösterreich');
  const [city, setCity] = useState('Wien');
  const [pharmacyType, setPharmacyType] = useState<string>('All Types');
  const [source, setSource] = useState('National Pharmacy Register');
  const [maxResults, setMaxResults] = useState(12);
  const [requireWebsite, setRequireWebsite] = useState(true);
  const [requireContact, setRequireContact] = useState(true);
  const [requireBusinessEmail, setRequireBusinessEmail] = useState(true);
  const [requireVerification, setRequireVerification] = useState(true);

  const [activeJobModal, setActiveJobModal] = useState<{
    open: boolean;
    paused: boolean;
    stepLabel: string;
    progress: number;
    discoveredCount: number;
    duplicatesRemoved: number;
    verifiedCount: number;
    previewRows: Pharmacy[];
  }>({
    open: false,
    paused: false,
    stepLabel: '',
    progress: 0,
    discoveredCount: 0,
    duplicatesRemoved: 0,
    verifiedCount: 0,
    previewRows: [],
  });

  const [inspectJob, setInspectJob] = useState<DiscoveryJob | null>(null);
  const timerRef = useRef<number | null>(null);

  const selectedCountry = countries.find((c) => c.code === countryCode) || countries[0];

  const discoverySources = [
    'Public Pharmacy Directories',
    'National Pharmacy Register',
    'Authorized Business Directory',
    'Google Places API (Simulated)',
    'Existing Client Pharmacy Database',
    'CSV Import',
    'Manual Entry',
    'Custom Authorized Data Providers',
  ];

  const generateSampleBatch = (count: number): Pharmacy[] => {
    const prefixes = ['Apotheke am', 'Stadt-Apotheke', 'Kronen-Apotheke', 'Engel-Apotheke', 'St. Lukas Apotheke', 'Park-Apotheke', 'Markt-Apotheke'];
    const pTypes: PharmacyType[] = [
      'Independent Community Pharmacy',
      'Pharmacy Chain / Group',
      'Hospital-Affiliated Pharmacy',
      'Compounding Pharmacy',
    ];
    return Array.from({ length: count }).map((_, i) => {
      const idNum = Math.floor(2000 + Math.random() * 7000);
      const name = `${prefixes[i % prefixes.length]} ${city || selectedCountry.name} ${i + 1}`;
      const slug = `${city || selectedCountry.code}-${idNum}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const verified = requireVerification && i % 5 !== 4;
      const isEligible = verified && selectedCountry.policyStatus === 'Approved';
      return {
        id: `PHW-${idNum}`,
        name,
        countryCode: selectedCountry.code,
        country: selectedCountry.name,
        region: region || selectedCountry.name,
        city: city || selectedCountry.name,
        address: `Hauptstraße ${14 + i * 3}, ${city || selectedCountry.name}`,
        website: requireWebsite ? `https://${slug}.example` : '',
        email: `kontakt@${slug}.example`,
        phone: selectedCountry.code === 'AT' ? `+43 1 555 ${idNum}` : `+49 89 555 ${idNum}`,
        pharmacyType: pTypes[i % pTypes.length],
        verificationStatus: verified ? 'Verified' : 'Pending',
        emailVerified: verified,
        websiteVerified: verified,
        businessVerified: verified,
        phoneAvailable: true,
        confidenceScore: verified ? 92 : 61,
        lastVerifiedDate: new Date().toISOString().slice(0, 10),
        leadScore: verified ? 78 + (i % 15) : 52,
        leadClassification: verified ? 'Warm Lead' : 'Cold Lead',
        pipelineStage: isEligible ? 'Outreach Eligible' : verified ? 'Verified' : 'Discovered',
        outreachEligibility: isEligible ? 'Eligible' : 'Pending Review',
        outreachStatus: 'Not Contacted',
        registrationStatus: 'Not Invited',
        dataSource: source,
        sourceReliability: 'High',
        assignedOwner: 'Clara Hofer',
        assignedCampaignIds: [],
        tags: [selectedCountry.priority === 'Priority' ? 'DACH Priority' : 'EU Expansion', 'New Discovery'],
        lastUpdated: new Date().toISOString().slice(0, 10),
        verifiedFacts: {
          registerId: `${selectedCountry.code}-REG-${idNum}`,
          operatingModel: pTypes[i % pTypes.length],
          primaryLanguage: selectedCountry.defaultLanguage,
          publicDirectoryListed: true,
        },
        aiInferred: {
          summary: `Newly discovered ${pTypes[i % pTypes.length].toLowerCase()} in ${city || selectedCountry.name}, ${selectedCountry.name}.`,
          potentialSourcingNeeds: ['Regional medicine shortage backup sourcing'],
          potentialInventoryOpportunities: ['Peer pharmacy surplus balancing'],
          scoreFactors: [
            { label: 'Discovery Register Match', points: 25, note: `Extracted from ${source}` },
            { label: 'Contact Enrichment', points: verified ? 28 : 10, note: verified ? 'Business email & website validated' : 'Pending validation' },
          ],
        },
        notes: [],
        timeline: [
          {
            id: `TL-D-${idNum}`,
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            actor: 'Pharmacy Discovery Agent',
            title: 'Discovered in Live Simulation',
            detail: `Extracted via ${source} (${selectedCountry.name})`,
          },
        ],
      };
    });
  };

  useEffect(() => {
    if (!activeJobModal.open || activeJobModal.paused) return;

    timerRef.current = window.setInterval(() => {
      setActiveJobModal((prev) => {
        if (!prev.open || prev.paused) return prev;
        const nextProg = Math.min(100, prev.progress + 12);
        const stepLabel =
          nextProg < 30
            ? `Querying ${source} for ${selectedCountry.name}...`
            : nextProg < 55
            ? 'Extracting pharmacy addresses, websites & business emails...'
            : nextProg < 80
            ? 'Running duplicate detection against existing database...'
            : nextProg < 100
            ? 'Contact Enrichment Agent verifying MX & register records...'
            : 'Completed — Ready to commit discovered pharmacies.';

        const targetCount = Math.min(maxResults, 15);
        const currentDiscovered = Math.max(1, Math.round((nextProg / 100) * targetCount));
        const dups = nextProg >= 55 ? Math.max(1, Math.floor(targetCount / 5)) : 0;
        const verified = nextProg >= 80 ? Math.max(1, currentDiscovered - 1) : 0;

        const nextRows =
          nextProg >= 100 && prev.previewRows.length === 0
            ? generateSampleBatch(targetCount)
            : prev.previewRows;

        return {
          ...prev,
          progress: nextProg,
          stepLabel,
          discoveredCount: currentDiscovered,
          duplicatesRemoved: dups,
          verifiedCount: verified,
          previewRows: nextRows,
        };
      });
    }, 380);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeJobModal.open, activeJobModal.paused]);

  const startDiscovery = (e: React.FormEvent) => {
    e.preventDefault();
    if (emergencyPaused) return;
    setActiveJobModal({
      open: true,
      paused: false,
      stepLabel: `Initializing Pharmacy Discovery Agent for ${selectedCountry.name}...`,
      progress: 8,
      discoveredCount: 0,
      duplicatesRemoved: 0,
      verifiedCount: 0,
      previewRows: [],
    });
  };

  const commitJob = () => {
    const batch = activeJobModal.previewRows.length > 0 ? activeJobModal.previewRows : generateSampleBatch(Math.min(maxResults, 10));
    const newJob: DiscoveryJob = {
      id: `JOB-2026-${String(discoveryJobs.length + 1).padStart(3, '0')}`,
      countryCode: selectedCountry.code,
      country: selectedCountry.name,
      region,
      city,
      source,
      pharmacyType,
      startDate: new Date().toISOString().slice(0, 16).replace('T', ' '),
      targetMax: maxResults,
      recordsDiscovered: batch.length,
      duplicatesRemoved: activeJobModal.duplicatesRemoved,
      verifiedContacts: batch.filter((b) => b.verificationStatus === 'Verified').length,
      failedRecords: batch.filter((b) => b.verificationStatus !== 'Verified').length,
      status: 'Completed',
    };
    addDiscoveredPharmacies(batch, newJob);
    setActiveJobModal((prev) => ({ ...prev, open: false }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">27 European Union Markets · Austria &amp; Germany Priority</p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Pharmacy Discovery
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('database')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#DEE7E4] bg-white hover:bg-[#EDF3F1] text-xs font-semibold text-[#243A40]"
        >
          <Database className="w-3.5 h-3.5 text-[#2C5058]" />
          <span>Open Pharmacy Database</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left: Discovery Job Configuration */}
        <form onSubmit={startDiscovery} className="xl:col-span-5 bg-white border border-[#DEE7E4] rounded-xl p-6 space-y-4">
          <div className="border-b border-[#DEE7E4] pb-3">
            <h2 className="text-sm font-semibold text-[#243A40]">Configure Discovery Job</h2>
            <p className="text-xs text-[#647B80] mt-0.5">
              Simulated extraction from authorized registers and directories
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-medium text-[#243A40] mb-1">Target EU Country</label>
              <select
                value={countryCode}
                onChange={(e) => {
                  const c = countries.find((x) => x.code === e.target.value);
                  setCountryCode(e.target.value);
                  if (c) {
                    setCity(c.code === 'AT' ? 'Wien' : c.code === 'DE' ? 'München' : c.name);
                    setRegion(c.code === 'AT' ? 'Wien' : c.code === 'DE' ? 'Bayern' : c.name);
                  }
                }}
                className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white text-[#243A40]"
              >
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name} {c.priority === 'Priority' ? '(Priority Market)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#243A40] mb-1">Target Region / State</label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#243A40] mb-1">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#243A40] mb-1">Max Results (Demo Cap)</label>
              <input
                type="number"
                min={3}
                max={50}
                value={maxResults}
                onChange={(e) => setMaxResults(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243A40] mb-1">Pharmacy Business Type</label>
            <select
              value={pharmacyType}
              onChange={(e) => setPharmacyType(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
            >
              <option>All Types</option>
              <option>Independent Community Pharmacy</option>
              <option>Pharmacy Chain / Group</option>
              <option>Hospital-Affiliated Pharmacy</option>
              <option>Compounding Pharmacy</option>
              <option>Specialty Pharmacy</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#243A40] mb-1">Discovery Source</label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[#DEE7E4] rounded-lg bg-white"
            >
              {discoverySources.map((src) => (
                <option key={src} value={src}>{src}</option>
              ))}
            </select>
          </div>

          <div className="pt-2 space-y-2 border-t border-[#DEE7E4]">
            <div className="text-xs font-semibold text-[#243A40]">Extraction &amp; Quality Filters</div>
            {[
              { label: 'Website availability required', checked: requireWebsite, set: setRequireWebsite },
              { label: 'Phone / contact availability required', checked: requireContact, set: setRequireContact },
              { label: 'Business email address required', checked: requireBusinessEmail, set: setRequireBusinessEmail },
              { label: 'Auto-run contact verification simulation', checked: requireVerification, set: setRequireVerification },
            ].map((item) => (
              <label key={item.label} className="flex items-center gap-2 text-xs text-[#243A40] cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.set(e.target.checked)}
                  className="rounded border-[#DEE7E4] text-[#2C5058]"
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>

          <button
            type="submit"
            disabled={emergencyPaused}
            className="w-full py-2.5 px-4 rounded-lg bg-[#2C5058] hover:bg-[#234148] disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Search className="w-4 h-4 text-[#CBAA60]" />
            <span>{emergencyPaused ? 'Automation Paused — Resume to Run' : 'Start Discovery'}</span>
          </button>
        </form>

        {/* Right: Discovery History Table */}
        <div className="xl:col-span-7 bg-white border border-[#DEE7E4] rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#243A40]">Discovery Job History</h2>
              <p className="text-xs text-[#647B80]">{discoveryJobs.length} completed &amp; recorded jobs</p>
            </div>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#DEE7E4] text-[#647B80]">
                  <th className="py-2.5 pr-3 font-semibold">Job ID</th>
                  <th className="py-2.5 px-3 font-semibold">Country</th>
                  <th className="py-2.5 px-3 font-semibold">Source</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Discovered</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Dups</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Verified</th>
                  <th className="py-2.5 px-3 font-semibold">Status</th>
                  <th className="py-2.5 pl-3 font-semibold text-right">Inspect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DEE7E4]">
                {discoveryJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-[#EDF3F1]/40">
                    <td className="py-2.5 pr-3 font-mono font-medium text-[#243A40] whitespace-nowrap">{job.id}</td>
                    <td className="py-2.5 px-3 text-[#243A40] whitespace-nowrap">{job.country} ({job.city})</td>
                    <td className="py-2.5 px-3 text-[#647B80] max-w-[160px] truncate">{job.source}</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold">{job.recordsDiscovered}</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#647B80]">{job.duplicatesRemoved}</td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-[#27866D] font-semibold">{job.verifiedContacts}</td>
                    <td className="py-2.5 px-3">
                      <StatusBadge label={job.status} tone={getToneForStatus(job.status)} />
                    </td>
                    <td className="py-2.5 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => setInspectJob(job)}
                        className="inline-flex items-center gap-1 text-[#2C5058] hover:underline font-medium"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Live Processing Modal */}
      {activeJobModal.open && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-2xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-[#647B80]">
                  Simulated Extraction · {selectedCountry.flag} {selectedCountry.name} ({city})
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#243A40]">
                  Pharmacy Discovery Agent Running
                </h3>
              </div>
              <span className="font-mono text-sm font-semibold text-[#2C5058] tabular-nums">
                {activeJobModal.progress}%
              </span>
            </div>

            <div>
              <div className="w-full h-2.5 bg-[#EDF3F1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2C5058] transition-all duration-300"
                  style={{ width: `${activeJobModal.progress}%` }}
                />
              </div>
              <p className="text-xs text-[#243A40] mt-2 font-medium">{activeJobModal.stepLabel}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 bg-[#EDF3F1]/60 border border-[#DEE7E4] rounded-lg p-3.5 text-center">
              <div>
                <div className="font-mono text-xl font-semibold text-[#243A40] tabular-nums">{activeJobModal.discoveredCount}</div>
                <div className="text-[11px] text-[#647B80]">Records Discovered</div>
              </div>
              <div>
                <div className="font-mono text-xl font-semibold text-[#D99C35] tabular-nums">{activeJobModal.duplicatesRemoved}</div>
                <div className="text-[11px] text-[#647B80]">Duplicates Removed</div>
              </div>
              <div>
                <div className="font-mono text-xl font-semibold text-[#27866D] tabular-nums">{activeJobModal.verifiedCount}</div>
                <div className="text-[11px] text-[#647B80]">Verified Contacts</div>
              </div>
            </div>

            {activeJobModal.previewRows.length > 0 && (
              <div className="max-h-44 overflow-y-auto border border-[#DEE7E4] rounded-lg divide-y divide-[#DEE7E4] text-xs">
                {activeJobModal.previewRows.map((row) => (
                  <div key={row.id} className="px-3 py-2 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-semibold text-[#243A40]">{row.name}</span>
                      <span className="text-[#647B80] ml-2 font-mono">{row.email}</span>
                    </div>
                    <StatusBadge label={row.verificationStatus} tone={getToneForStatus(row.verificationStatus)} />
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-[#DEE7E4]">
              <div className="flex items-center gap-2">
                {activeJobModal.progress < 100 && (
                  <button
                    type="button"
                    onClick={() => setActiveJobModal((p) => ({ ...p, paused: !p.paused }))}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DEE7E4] text-xs font-medium text-[#243A40]"
                  >
                    {activeJobModal.paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    <span>{activeJobModal.paused ? 'Resume' : 'Pause'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveJobModal((p) => ({ ...p, open: false }))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C85858]/30 text-xs font-medium text-[#C85858]"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Cancel Job</span>
                </button>
              </div>

              {activeJobModal.progress >= 100 && (
                <button
                  type="button"
                  onClick={commitJob}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#27866D] hover:bg-[#1f6d58] text-white text-xs font-semibold"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Add {activeJobModal.previewRows.length} Pharmacies to Database</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Inspect Completed Job Modal */}
      {inspectJob && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="font-mono text-xs text-[#647B80]">{inspectJob.id}</span>
                <h3 className="font-serif text-xl font-semibold text-[#243A40]">
                  {inspectJob.country} — {inspectJob.city}
                </h3>
              </div>
              <button onClick={() => setInspectJob(null)} className="p-1 text-[#647B80]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs bg-[#EDF3F1]/50 p-4 rounded-lg border border-[#DEE7E4]">
              <div><span className="text-[#647B80]">Source:</span> <strong className="text-[#243A40]">{inspectJob.source}</strong></div>
              <div><span className="text-[#647B80]">Start Date:</span> <strong className="font-mono">{inspectJob.startDate}</strong></div>
              <div><span className="text-[#647B80]">Discovered:</span> <strong className="font-mono">{inspectJob.recordsDiscovered}</strong></div>
              <div><span className="text-[#647B80]">Duplicates Removed:</span> <strong className="font-mono">{inspectJob.duplicatesRemoved}</strong></div>
              <div><span className="text-[#647B80]">Verified Contacts:</span> <strong className="font-mono text-[#27866D]">{inspectJob.verifiedContacts}</strong></div>
              <div><span className="text-[#647B80]">Failed / Unverified:</span> <strong className="font-mono text-[#C85858]">{inspectJob.failedRecords}</strong></div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setInspectJob(null);
                  navigate('database');
                }}
                className="px-4 py-2 rounded-lg bg-[#2C5058] text-white text-xs font-semibold"
              >
                View Records in Database
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
