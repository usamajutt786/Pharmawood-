import React, { useState } from 'react';
import { Globe, ArrowRight, CheckCircle2, PauseCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EUMapSvg } from '../components/EUMapSvg';
import { StatusBadge, getToneForStatus } from '../components/StatusBadge';
import { EUCountryData } from '../types/pharmawood';

export const EUCoverageMap: React.FC = () => {
  const { countries, updateCountry, setDatabaseCountryFilter, navigate } = useApp();
  const [selectedCode, setSelectedCode] = useState<string>('AT');

  const selected = countries.find((c) => c.code === selectedCode) || countries[0];

  const handleOpenDatabase = (c: EUCountryData) => {
    setDatabaseCountryFilter(c.code);
    navigate('database');
  };

  const coveragePct = Math.min(
    100,
    Math.round((selected.discovered / Math.max(1, selected.monthlyDiscoveryTarget)) * 100)
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#647B80]">
          27 EU Member States · Simulated Demonstration Coverage &amp; Expansion Strategy
        </p>
        <h1 className="font-serif text-2xl lg:text-[28px] font-semibold text-[#243A40]">
          EU Pharmacy Coverage Map
        </h1>
      </div>

      {/* Map + Country Analytics Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 bg-white border border-[#DEE7E4] rounded-xl p-5">
          <EUMapSvg
            countries={countries}
            selectedCountryCode={selectedCode}
            onSelectCountry={(c) => setSelectedCode(c.code)}
          />
        </div>

        <div className="xl:col-span-4 bg-white border border-[#DEE7E4] rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-medium text-[#647B80]">Selected Market</div>
                <h2 className="font-serif text-2xl font-semibold text-[#243A40] mt-0.5">
                  {selected.flag} {selected.name}
                </h2>
              </div>
              <StatusBadge
                label={selected.priority}
                tone={selected.priority === 'Priority' ? 'gold' : 'info'}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-[#EDF3F1]/60 border border-[#DEE7E4]">
                <div className="text-[#647B80]">Est. Target Pharmacies</div>
                <div className="font-mono text-lg font-semibold text-[#243A40] tabular-nums mt-0.5">
                  {selected.estimatedTotalPharmacies.toLocaleString()}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#EDF3F1]/60 border border-[#DEE7E4]">
                <div className="text-[#647B80]">Discovered (Demo)</div>
                <div className="font-mono text-lg font-semibold text-[#2C5058] tabular-nums mt-0.5">
                  {selected.discovered}
                </div>
              </div>
              <div className="p-3 rounded-lg border border-[#DEE7E4]">
                <div className="text-[#647B80]">Verified Contacts</div>
                <div className="font-mono text-base font-semibold text-[#243A40] tabular-nums">{selected.verified}</div>
              </div>
              <div className="p-3 rounded-lg border border-[#DEE7E4]">
                <div className="text-[#647B80]">Outreach Eligible</div>
                <div className="font-mono text-base font-semibold text-[#27866D] tabular-nums">{selected.eligible}</div>
              </div>
              <div className="p-3 rounded-lg border border-[#DEE7E4]">
                <div className="text-[#647B80]">Emails Sent</div>
                <div className="font-mono text-base font-semibold text-[#243A40] tabular-nums">{selected.emailsSent}</div>
              </div>
              <div className="p-3 rounded-lg border border-[#DEE7E4]">
                <div className="text-[#647B80]">Interested / Reg.</div>
                <div className="font-mono text-base font-semibold text-[#2C5058] tabular-nums">
                  {selected.interested} / {selected.registered}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-[#647B80]">Monthly Discovery Target Progress</span>
                <span className="font-mono font-semibold tabular-nums">{coveragePct}%</span>
              </div>
              <div className="w-full h-2 bg-[#EDF3F1] rounded-full overflow-hidden">
                <div className="h-full bg-[#2C5058]" style={{ width: `${coveragePct}%` }} />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#DEE7E4] space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#647B80]">Language Rule:</span>
                <span className="font-medium text-[#243A40]">{selected.defaultLanguage}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#647B80]">Policy Status:</span>
                <StatusBadge label={selected.policyStatus} tone={getToneForStatus(selected.policyStatus)} showIcon={false} />
              </div>
              <p className="text-[11px] text-[#647B80] pt-1">{selected.permissionRequirement}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="button"
              onClick={() => handleOpenDatabase(selected)}
              className="w-full py-2 px-3 rounded-lg bg-[#2C5058] hover:bg-[#234148] text-white text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <span>Filter Pharmacy Database ({selected.code})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() =>
                updateCountry(selected.code, {
                  active: !selected.active,
                  campaignStatus: !selected.active ? 'Active' : 'Paused',
                })
              }
              className="w-full py-2 px-3 rounded-lg border border-[#DEE7E4] hover:bg-[#EDF3F1] text-xs font-medium text-[#243A40] flex items-center justify-center gap-1.5"
            >
              {selected.active ? <PauseCircle className="w-3.5 h-3.5 text-[#D99C35]" /> : <CheckCircle2 className="w-3.5 h-3.5 text-[#27866D]" />}
              <span>{selected.active ? 'Pause Market Expansion' : 'Activate Market Expansion'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Country Expansion Strategy Table */}
      <div className="bg-white border border-[#DEE7E4] rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-semibold text-[#243A40]">EU Country Expansion Strategy</h2>
            <p className="text-xs text-[#647B80]">Configure priority tier, monthly targets, language, and activation per country</p>
          </div>
          <Globe className="w-4 h-4 text-[#2C5058]" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#DEE7E4] text-[#647B80]">
                <th className="py-2.5 pr-3 font-semibold">Country</th>
                <th className="py-2.5 px-3 font-semibold">Priority</th>
                <th className="py-2.5 px-3 font-semibold">Language</th>
                <th className="py-2.5 px-3 font-semibold">Policy</th>
                <th className="py-2.5 px-3 font-semibold text-right">Discovered</th>
                <th className="py-2.5 px-3 font-semibold text-right">Monthly Target</th>
                <th className="py-2.5 px-3 font-semibold text-right">Outreach Target</th>
                <th className="py-2.5 pl-3 font-semibold text-right">Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DEE7E4]">
              {countries.map((c) => (
                <tr
                  key={c.code}
                  className={`hover:bg-[#EDF3F1]/40 ${selectedCode === c.code ? 'bg-[#EDF3F1]/60' : ''}`}
                  onClick={() => setSelectedCode(c.code)}
                >
                  <td className="py-2.5 pr-3 font-semibold text-[#243A40] whitespace-nowrap cursor-pointer">
                    {c.flag} {c.name}
                  </td>
                  <td className="py-2.5 px-3" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={c.priority}
                      onChange={(e) => updateCountry(c.code, { priority: e.target.value as EUCountryData['priority'] })}
                      className="px-2 py-1 border border-[#DEE7E4] rounded bg-white text-xs"
                    >
                      <option value="Priority">Priority</option>
                      <option value="Secondary">Secondary</option>
                      <option value="Monitor">Monitor</option>
                    </select>
                  </td>
                  <td className="py-2.5 px-3" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={c.defaultLanguage}
                      onChange={(e) => updateCountry(c.code, { defaultLanguage: e.target.value as EUCountryData['defaultLanguage'] })}
                      className="px-2 py-1 border border-[#DEE7E4] rounded bg-white text-xs"
                    >
                      <option value="German (Formal Sie)">German (Formal Sie)</option>
                      <option value="English">English</option>
                    </select>
                  </td>
                  <td className="py-2.5 px-3">
                    <StatusBadge label={c.policyStatus} tone={getToneForStatus(c.policyStatus)} showIcon={false} />
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums">{c.discovered}</td>
                  <td className="py-2.5 px-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="number"
                      value={c.monthlyDiscoveryTarget}
                      onChange={(e) => updateCountry(c.code, { monthlyDiscoveryTarget: Number(e.target.value) })}
                      className="w-20 px-2 py-1 text-right font-mono border border-[#DEE7E4] rounded"
                    />
                  </td>
                  <td className="py-2.5 px-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="number"
                      value={c.monthlyOutreachTarget}
                      onChange={(e) => updateCountry(c.code, { monthlyOutreachTarget: Number(e.target.value) })}
                      className="w-20 px-2 py-1 text-right font-mono border border-[#DEE7E4] rounded"
                    />
                  </td>
                  <td className="py-2.5 pl-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => updateCountry(c.code, { active: !c.active })}
                      className={`px-2.5 py-1 rounded text-[11px] font-semibold ${
                        c.active ? 'bg-[#27866D]/15 text-[#27866D]' : 'bg-[#EDF3F1] text-[#647B80]'
                      }`}
                    >
                      {c.active ? 'Active' : 'Paused'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
