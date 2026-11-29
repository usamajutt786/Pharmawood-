import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Download,
  Upload,
  CheckCircle2,
  Trash2,
  Edit3,
  Columns,
  Bookmark,
  Ban,
  CopyCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Pharmacy, PharmacyType } from '../types/pharmawood';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';
import { downloadCsv } from '../utils/exportCsv';

export const PharmacyDatabase: React.FC = () => {
  const {
    pharmacies,
    countries,
    campaigns,
    team,
    databaseCountryFilter,
    setDatabaseCountryFilter,
    setSelectedPharmacyId,
    addPharmacy,
    updatePharmacy,
    deletePharmacy,
    verifyPharmacies,
    addSuppression,
    savedPharmacyFilters,
    addSavedFilter,
    addToast,
  } = useApp();

  const [query, setQuery] = useState('');
  const [verFilter, setVerFilter] = useState('ALL');
  const [eligFilter, setEligFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState<'name' | 'leadScore' | 'lastUpdated'>('leadScore');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const pageSize = 14;

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showColMenu, setShowColMenu] = useState(false);
  const [visibleCols, setVisibleCols] = useState({
    address: false,
    website: false,
    phone: false,
    source: true,
    owner: false,
  });

  const [editModal, setEditModal] = useState<{ open: boolean; pharmacy?: Pharmacy }>({ open: false });
  const [deleteConfirm, setDeleteConfirm] = useState<Pharmacy | null>(null);
  const [importModal, setImportModal] = useState(false);
  const [csvText, setCsvText] = useState('Alpen-Apotheke Innsbruck,AT,Innsbruck,kontakt@alpen-ibk.example,+43 512 555 901');
  const [bulkCampaignId, setBulkCampaignId] = useState(campaigns[0]?.id || 'CMP-001');

  const [formState, setFormState] = useState({
    name: '',
    countryCode: 'AT',
    city: 'Wien',
    address: '',
    email: '',
    website: '',
    phone: '',
    pharmacyType: 'Independent Community Pharmacy' as PharmacyType,
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pharmacies
      .filter((p) => {
        if (databaseCountryFilter !== 'ALL' && p.countryCode !== databaseCountryFilter) return false;
        if (verFilter !== 'ALL' && p.verificationStatus !== verFilter) return false;
        if (eligFilter !== 'ALL' && p.outreachEligibility !== eligFilter) return false;
        if (
          q &&
          !p.name.toLowerCase().includes(q) &&
          !p.city.toLowerCase().includes(q) &&
          !p.email.toLowerCase().includes(q) &&
          !p.country.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const dir = sortDir === 'asc' ? 1 : -1;
        if (sortBy === 'leadScore') return (a.leadScore - b.leadScore) * dir;
        if (sortBy === 'lastUpdated') return a.lastUpdated.localeCompare(b.lastUpdated) * dir;
        return a.name.localeCompare(b.name) * dir;
      });
  }, [pharmacies, databaseCountryFilter, verFilter, eligFilter, query, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleSelectAll = () => {
    const pageIds = currentRows.map((r) => r.id);
    const allSelected = pageIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const openAddModal = () => {
    setFormState({
      name: '',
      countryCode: 'AT',
      city: 'Wien',
      address: '',
      email: '',
      website: '',
      phone: '+43 1 555 ',
      pharmacyType: 'Independent Community Pharmacy',
    });
    setEditModal({ open: true });
  };

  const openEditModal = (p: Pharmacy) => {
    setFormState({
      name: p.name,
      countryCode: p.countryCode,
      city: p.city,
      address: p.address,
      email: p.email,
      website: p.website,
      phone: p.phone,
      pharmacyType: p.pharmacyType,
    });
    setEditModal({ open: true, pharmacy: p });
  };

  const saveForm = (e: React.FormEvent) => {
    e.preventDefault();
    const countryObj = countries.find((c) => c.code === formState.countryCode) || countries[0];
    if (editModal.pharmacy) {
      updatePharmacy(editModal.pharmacy.id, {
        ...formState,
        country: countryObj.name,
      }, 'Edited pharmacy details');
      addToast('Pharmacy Updated', formState.name, 'success');
    } else {
      const id = `PHW-${Math.floor(3000 + Math.random() * 6000)}`;
      addPharmacy({
        id,
        name: formState.name || 'New Demo Pharmacy',
        countryCode: countryObj.code,
        country: countryObj.name,
        region: formState.city,
        city: formState.city,
        address: formState.address || `${formState.city} Zentrum`,
        website: formState.website || `https://pharmacy-${id.toLowerCase()}.example`,
        email: formState.email || `kontakt@${id.toLowerCase()}.example`,
        phone: formState.phone || '+43 1 555 0000',
        pharmacyType: formState.pharmacyType,
        verificationStatus: 'Pending',
        emailVerified: false,
        websiteVerified: false,
        businessVerified: false,
        phoneAvailable: Boolean(formState.phone),
        confidenceScore: 60,
        lastVerifiedDate: '—',
        leadScore: 62,
        leadClassification: 'Warm Lead',
        pipelineStage: 'Discovered',
        outreachEligibility: 'Pending Review',
        outreachStatus: 'Not Contacted',
        registrationStatus: 'Not Invited',
        dataSource: 'Manual Entry',
        sourceReliability: 'High',
        assignedOwner: team[0]?.name || 'Maximilian Gruber',
        assignedCampaignIds: [],
        tags: ['Manual Entry'],
        lastUpdated: new Date().toISOString().slice(0, 10),
        verifiedFacts: {
          registerId: `${countryObj.code}-MAN-${id}`,
          operatingModel: formState.pharmacyType,
          primaryLanguage: countryObj.defaultLanguage,
          publicDirectoryListed: false,
        },
        aiInferred: {
          summary: 'Manually entered pharmacy record awaiting verification.',
          potentialSourcingNeeds: ['Regional B2B shortage support'],
          potentialInventoryOpportunities: ['Peer inventory balancing'],
          scoreFactors: [{ label: 'Manual Entry Base', points: 62, note: 'Awaiting contact verification' }],
        },
        notes: [],
        timeline: [
          {
            id: `TL-${Date.now()}`,
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            actor: 'Workspace User',
            title: 'Manual Record Created',
            detail: 'Added via Pharmacy Database',
          },
        ],
      });
    }
    setEditModal({ open: false });
  };

  const handleImportCsv = () => {
    const lines = csvText.split('\n').map((l) => l.trim()).filter(Boolean);
    let added = 0;
    lines.forEach((line, idx) => {
      const [name, cc = 'AT', city = 'Wien', email, phone = '+43 1 555 4400'] = line.split(',').map((s) => s.trim());
      if (!name) return;
      const countryObj = countries.find((c) => c.code === cc.toUpperCase()) || countries[0];
      const id = `PHW-CSV-${Date.now().toString().slice(-4)}-${idx}`;
      addPharmacy({
        id,
        name,
        countryCode: countryObj.code,
        country: countryObj.name,
        region: city,
        city,
        address: `${city} Main Street`,
        website: `https://${id.toLowerCase()}.example`,
        email: email || `kontakt@${id.toLowerCase()}.example`,
        phone,
        pharmacyType: 'Independent Community Pharmacy',
        verificationStatus: 'Pending',
        emailVerified: false,
        websiteVerified: false,
        businessVerified: false,
        phoneAvailable: true,
        confidenceScore: 65,
        lastVerifiedDate: '—',
        leadScore: 68,
        leadClassification: 'Warm Lead',
        pipelineStage: 'Discovered',
        outreachEligibility: 'Pending Review',
        outreachStatus: 'Not Contacted',
        registrationStatus: 'Not Invited',
        dataSource: 'CSV Import',
        sourceReliability: 'Medium',
        assignedOwner: 'Clara Hofer',
        assignedCampaignIds: [],
        tags: ['CSV Import'],
        lastUpdated: new Date().toISOString().slice(0, 10),
        verifiedFacts: {
          registerId: `${countryObj.code}-CSV-${idx + 100}`,
          operatingModel: 'Independent Community Pharmacy',
          primaryLanguage: countryObj.defaultLanguage,
          publicDirectoryListed: false,
        },
        aiInferred: {
          summary: 'Imported via CSV data import; pending MX & compliance check.',
          potentialSourcingNeeds: ['Shortage sourcing'],
          potentialInventoryOpportunities: ['Surplus balancing'],
          scoreFactors: [{ label: 'CSV Import Base', points: 68, note: 'Awaiting verification' }],
        },
        notes: [],
        timeline: [],
      });
      added++;
    });
    setImportModal(false);
    addToast('CSV Imported', `Added ${added} pharmacy record(s) to database.`, 'success');
  };

  const handleExport = () => {
    downloadCsv(
      `pharmawood-pharmacies-${new Date().toISOString().slice(0, 10)}.csv`,
      ['ID', 'Name', 'Country', 'City', 'Email', 'Phone', 'Type', 'Verification', 'Lead Score', 'Eligibility', 'Outreach Status', 'Registration Status', 'Source'],
      filtered.map((p) => [
        p.id,
        p.name,
        p.country,
        p.city,
        p.email,
        p.phone,
        p.pharmacyType,
        p.verificationStatus,
        p.leadScore,
        p.outreachEligibility,
        p.outreachStatus,
        p.registrationStatus,
        p.dataSource,
      ])
    );
    addToast('CSV Exported', `Downloaded ${filtered.length} pharmacy records.`, 'success');
  };

  const checkDuplicates = () => {
    const seen = new Set<string>();
    let dups = 0;
    pharmacies.forEach((p) => {
      const key = `${p.name.toLowerCase()}-${p.city.toLowerCase()}`;
      if (seen.has(key)) dups++;
      seen.add(key);
    });
    addToast('Duplicate Scan Complete', `Scanned ${pharmacies.length} records: ${dups} duplicate candidate(s) found.`, dups > 0 ? 'warning' : 'success');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#647B80]">
            {filtered.length} matching records · {pharmacies.length} total in repository
          </p>
          <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
            Pharmacy Database
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={checkDuplicates}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DEE7E4] bg-white hover:bg-[#EDF3F1] text-xs font-medium text-[#243A40]"
          >
            <CopyCheck className="w-3.5 h-3.5 text-[#2C5058]" />
            <span>Check Duplicates</span>
          </button>
          <button
            type="button"
            onClick={() => setImportModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DEE7E4] bg-white hover:bg-[#EDF3F1] text-xs font-medium text-[#243A40]"
          >
            <Upload className="w-3.5 h-3.5 text-[#2C5058]" />
            <span>Import CSV</span>
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DEE7E4] bg-white hover:bg-[#EDF3F1] text-xs font-medium text-[#243A40]"
          >
            <Download className="w-3.5 h-3.5 text-[#2C5058]" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5 text-[#CBAA60]" />
            <span>Add Pharmacy</span>
          </button>
        </div>
      </div>

      {/* Filter & Saved Filters Bar */}
      <div className="bg-white border border-[#DEE7E4] rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-[#647B80] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search pharmacy name, city, email..."
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-[#DEE7E4] rounded-lg focus:outline-none focus:border-[#2C5058]"
            />
          </div>

          <select
            value={databaseCountryFilter}
            onChange={(e) => {
              setDatabaseCountryFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-1.5 text-xs border border-[#DEE7E4] rounded-lg bg-white"
          >
            <option value="ALL">All EU Countries (27)</option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.name} ({c.discovered})
              </option>
            ))}
          </select>

          <select
            value={verFilter}
            onChange={(e) => {
              setVerFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-1.5 text-xs border border-[#DEE7E4] rounded-lg bg-white"
          >
            <option value="ALL">All Verification</option>
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
            <option value="Unverified">Unverified</option>
            <option value="Invalid">Invalid</option>
            <option value="Requires Review">Requires Review</option>
          </select>

          <select
            value={eligFilter}
            onChange={(e) => {
              setEligFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-1.5 text-xs border border-[#DEE7E4] rounded-lg bg-white"
          >
            <option value="ALL">All Eligibility</option>
            <option value="Eligible">Eligible</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Restricted">Restricted</option>
            <option value="Do Not Contact">Do Not Contact</option>
            <option value="Unsubscribed">Unsubscribed</option>
          </select>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowColMenu(!showColMenu)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DEE7E4] text-xs font-medium text-[#243A40] hover:bg-[#EDF3F1]"
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Columns</span>
            </button>
            {showColMenu && (
              <div className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-[#DEE7E4] rounded-lg shadow-lg p-2.5 z-20 space-y-1.5 text-xs">
                {Object.entries(visibleCols).map(([key, val]) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer capitalize">
                    <input
                      type="checkbox"
                      checked={val}
                      onChange={() => setVisibleCols((prev) => ({ ...prev, [key]: !val }))}
                    />
                    <span>{key}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Saved Filters & Bulk Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#DEE7E4] text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[#647B80] inline-flex items-center gap-1">
              <Bookmark className="w-3.5 h-3.5" /> Saved views:
            </span>
            {savedPharmacyFilters.map((sf) => (
              <button
                key={sf.id}
                type="button"
                onClick={() => {
                  setDatabaseCountryFilter(sf.country);
                  setEligFilter(sf.status === 'Eligible' ? 'Eligible' : 'ALL');
                  setVerFilter(sf.status === 'Verified' ? 'Verified' : 'ALL');
                  setPage(1);
                }}
                className="px-2.5 py-1 rounded bg-[#EDF3F1] hover:bg-[#D5E4DF] text-[#243A40] font-medium"
              >
                {sf.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                addSavedFilter(`View (${databaseCountryFilter})`, databaseCountryFilter, eligFilter !== 'ALL' ? eligFilter : verFilter);
                addToast('Filter Saved', 'Added quick filter view.', 'success');
              }}
              className="text-[#2C5058] hover:underline font-medium"
            >
              + Save Current Filter
            </button>
          </div>

          {selectedIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono font-semibold text-[#2C5058]">{selectedIds.length} selected</span>
              <button
                type="button"
                onClick={() => {
                  verifyPharmacies(selectedIds);
                  setSelectedIds([]);
                }}
                className="px-2.5 py-1 rounded bg-[#2C5058] text-white font-medium"
              >
                Verify Selected
              </button>
              <select
                value={bulkCampaignId}
                onChange={(e) => setBulkCampaignId(e.target.value)}
                className="px-2 py-1 border border-[#DEE7E4] rounded text-xs"
              >
                {campaigns.map((c) => (
                  <option key={c.id} value={c.id}>{c.name.slice(0, 28)}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  selectedIds.forEach((id) => {
                    const p = pharmacies.find((x) => x.id === id);
                    if (p) {
                      updatePharmacy(id, {
                        assignedCampaignIds: Array.from(new Set([...p.assignedCampaignIds, bulkCampaignId])),
                      });
                    }
                  });
                  addToast('Assigned to Campaign', `Linked ${selectedIds.length} pharmacies to ${bulkCampaignId}.`, 'success');
                  setSelectedIds([]);
                }}
                className="px-2.5 py-1 rounded border border-[#DEE7E4] hover:bg-[#EDF3F1] font-medium"
              >
                Assign Campaign
              </button>
              <button
                type="button"
                onClick={() => {
                  selectedIds.forEach((id) => {
                    const p = pharmacies.find((x) => x.id === id);
                    if (p) {
                      updatePharmacy(id, { outreachEligibility: 'Do Not Contact' });
                      addSuppression({
                        pharmacyName: p.name,
                        email: p.email,
                        country: p.country,
                        reason: 'Blocked',
                        addedBy: 'Bulk Action',
                      });
                    }
                  });
                  setSelectedIds([]);
                }}
                className="px-2.5 py-1 rounded border border-[#C85858]/30 text-[#C85858] font-medium"
              >
                Mark Do-Not-Contact
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-[#DEE7E4] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#EDF3F1]/65 border-b border-[#DEE7E4] text-[#647B80]">
                <th className="py-3 px-3 w-9">
                  <input
                    type="checkbox"
                    checked={currentRows.length > 0 && currentRows.every((r) => selectedIds.includes(r.id))}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th
                  className="py-3 px-3 font-semibold cursor-pointer hover:text-[#243A40]"
                  onClick={() => {
                    setSortBy('name');
                    setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
                  }}
                >
                  Pharmacy Name
                </th>
                <th className="py-3 px-3 font-semibold">Country · City</th>
                {visibleCols.address && <th className="py-3 px-3 font-semibold">Address</th>}
                {visibleCols.website && <th className="py-3 px-3 font-semibold">Website</th>}
                <th className="py-3 px-3 font-semibold">Business Email</th>
                {visibleCols.phone && <th className="py-3 px-3 font-semibold">Phone</th>}
                <th className="py-3 px-3 font-semibold">Type</th>
                <th className="py-3 px-3 font-semibold">Verification</th>
                <th
                  className="py-3 px-3 font-semibold text-right cursor-pointer hover:text-[#243A40]"
                  onClick={() => {
                    setSortBy('leadScore');
                    setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
                  }}
                >
                  Score
                </th>
                <th className="py-3 px-3 font-semibold">Eligibility</th>
                <th className="py-3 px-3 font-semibold">Outreach</th>
                <th className="py-3 px-3 font-semibold">Registration</th>
                {visibleCols.source && <th className="py-3 px-3 font-semibold">Source</th>}
                {visibleCols.owner && <th className="py-3 px-3 font-semibold">Owner</th>}
                <th className="py-3 px-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DEE7E4]">
              {currentRows.map((p) => {
                const flag = countries.find((c) => c.code === p.countryCode)?.flag || '';
                return (
                  <tr
                    key={p.id}
                    className="hover:bg-[#EDF3F1]/45 transition-colors cursor-pointer"
                    onClick={() => setSelectedPharmacyId(p.id)}
                  >
                    <td className="py-2.5 px-3" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(p.id)}
                        onChange={(e) =>
                          setSelectedIds((prev) =>
                            e.target.checked ? [...prev, p.id] : prev.filter((id) => id !== p.id)
                          )
                        }
                      />
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-[#243A40] whitespace-nowrap">
                      {p.name}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap text-[#243A40]">
                      {flag} {p.country} · <span className="text-[#647B80]">{p.city}</span>
                    </td>
                    {visibleCols.address && <td className="py-2.5 px-3 text-[#647B80] max-w-[160px] truncate">{p.address}</td>}
                    {visibleCols.website && <td className="py-2.5 px-3 font-mono text-[#2C5058] max-w-[140px] truncate">{p.website}</td>}
                    <td className="py-2.5 px-3 font-mono text-[#243A40] max-w-[180px] truncate">{p.email}</td>
                    {visibleCols.phone && <td className="py-2.5 px-3 font-mono text-[#647B80] whitespace-nowrap">{p.phone}</td>}
                    <td className="py-2.5 px-3 text-[#647B80] max-w-[150px] truncate">{p.pharmacyType}</td>
                    <td className="py-2.5 px-3">
                      <StatusBadge label={p.verificationStatus} tone={getToneForStatus(p.verificationStatus)} />
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-semibold text-[#243A40] tabular-nums">
                      {p.leadScore}
                    </td>
                    <td className="py-2.5 px-3">
                      <StatusBadge label={p.outreachEligibility} tone={getToneForStatus(p.outreachEligibility)} showIcon={false} />
                    </td>
                    <td className="py-2.5 px-3 text-[#243A40] whitespace-nowrap">{p.outreachStatus}</td>
                    <td className="py-2.5 px-3 text-[#243A40] whitespace-nowrap">{p.registrationStatus}</td>
                    {visibleCols.source && <td className="py-2.5 px-3 text-[#647B80] max-w-[140px] truncate">{p.dataSource}</td>}
                    {visibleCols.owner && <td className="py-2.5 px-3 text-[#647B80] whitespace-nowrap">{p.assignedOwner}</td>}
                    <td className="py-2.5 px-3 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => verifyPharmacies([p.id])}
                          className="p-1 text-[#27866D] hover:bg-[#EDF3F1] rounded"
                          title="Verify Contact"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(p)}
                          className="p-1 text-[#2C5058] hover:bg-[#EDF3F1] rounded"
                          title="Edit"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            updatePharmacy(p.id, { outreachEligibility: 'Do Not Contact' });
                            addToast('Marked Do-Not-Contact', p.name, 'warning');
                          }}
                          className="p-1 text-[#D99C35] hover:bg-[#EDF3F1] rounded"
                          title="Block / Do Not Contact"
                        >
                          <Ban className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirm(p)}
                          className="p-1 text-[#C85858] hover:bg-[#EDF3F1] rounded"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-[#DEE7E4] flex items-center justify-between text-xs text-[#647B80]">
          <span className="tabular-nums">
            Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} pharmacies
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-2.5 py-1 border border-[#DEE7E4] rounded disabled:opacity-40 hover:bg-[#EDF3F1]"
            >
              Prev
            </button>
            <span className="font-mono px-2 tabular-nums">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-2.5 py-1 border border-[#DEE7E4] rounded disabled:opacity-40 hover:bg-[#EDF3F1]"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {editModal.open && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <form onSubmit={saveForm} className="bg-white border border-[#DEE7E4] rounded-xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#243A40]">
                {editModal.pharmacy ? 'Edit Pharmacy Record' : 'Add Pharmacy Record'}
              </h3>
              <button type="button" onClick={() => setEditModal({ open: false })} className="p-1 text-[#647B80]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-medium mb-1">Pharmacy Name</label>
                <input
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Country</label>
                <select
                  value={formState.countryCode}
                  onChange={(e) => setFormState({ ...formState, countryCode: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white"
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">City</label>
                <input
                  required
                  value={formState.city}
                  onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Business Email</label>
                <input
                  required
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg"
                />
              </div>
              <div>
                <label className="block font-medium mb-1">Phone</label>
                <input
                  value={formState.phone}
                  onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-medium mb-1">Pharmacy Type</label>
                <select
                  value={formState.pharmacyType}
                  onChange={(e) => setFormState({ ...formState, pharmacyType: e.target.value as PharmacyType })}
                  className="w-full px-3 py-2 border border-[#DEE7E4] rounded-lg bg-white"
                >
                  <option>Independent Community Pharmacy</option>
                  <option>Pharmacy Chain / Group</option>
                  <option>Hospital-Affiliated Pharmacy</option>
                  <option>Compounding Pharmacy</option>
                  <option>Specialty Pharmacy</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditModal({ open: false })} className="px-4 py-2 text-xs border border-[#DEE7E4] rounded-lg">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 text-xs font-semibold bg-[#2C5058] text-white rounded-lg">
                Save Pharmacy
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-sm w-full p-6 shadow-xl">
            <h3 className="font-serif text-lg font-semibold text-[#243A40]">Delete Pharmacy Record?</h3>
            <p className="text-xs text-[#647B80] mt-2">
              Remove <strong>{deleteConfirm.name}</strong> from the demonstration database?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setDeleteConfirm(null)} className="px-3.5 py-1.5 text-xs border border-[#DEE7E4] rounded-lg">
                Cancel
              </button>
              <button
                onClick={() => {
                  deletePharmacy(deleteConfirm.id);
                  setDeleteConfirm(null);
                }}
                className="px-3.5 py-1.5 text-xs font-semibold bg-[#C85858] text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSV Import Modal */}
      {importModal && (
        <div className="fixed inset-0 z-50 bg-[#243A40]/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DEE7E4] rounded-xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#243A40]">Import Pharmacies via CSV</h3>
              <button onClick={() => setImportModal(false)} className="p-1 text-[#647B80]"><X className="w-4 h-4" /></button>
            </div>
            <p className="text-xs text-[#647B80]">Paste CSV lines (`Name, CountryCode, City, Email, Phone`):</p>
            <textarea
              rows={5}
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              className="w-full p-3 text-xs font-mono border border-[#DEE7E4] rounded-lg"
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setImportModal(false)} className="px-4 py-2 text-xs border border-[#DEE7E4] rounded-lg">Cancel</button>
              <button onClick={handleImportCsv} className="px-4 py-2 text-xs font-semibold bg-[#2C5058] text-white rounded-lg">
                Import Records
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
