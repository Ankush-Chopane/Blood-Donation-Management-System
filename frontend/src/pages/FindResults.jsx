import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAppState } from '../context/AppStateContext';
import { DEMO_BANKS, DEMO_DONORS } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Icon from '../components/ui/Icon';
import {
  DemoBadge,
  EmptyState,
  ErrorState,
  LoadingList,
  VerifiedBadge,
} from '../components/ui/StateViews';

const RESULT_TABS = [
  { id: 'banks', label: 'Blood banks' },
  { id: 'donors', label: 'Donors' },
  { id: 'map', label: 'Map' },
];

const FindResults = () => {
  const navigate = useNavigate();
  const { searchFilters, savedBankIds, toggleSavedBank } = useAppState();
  const [activeTab, setActiveTab] = useState('banks'); // Option A: list-first
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [banks, setBanks] = useState([]);
  const [usingMock, setUsingMock] = useState(true);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const selectedGroup = searchFilters.bloodGroup || 'O+';
  const neededUnits = searchFilters.units || 1;
  const queryLocation = (searchFilters.location || '').toLowerCase();

  const loadBanks = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/banks');
      const liveBanks = res.data?.data;
      if (Array.isArray(liveBanks) && liveBanks.length > 0) {
        const mapped = liveBanks.map((b, idx) => ({
          id: b._id || `live-bank-${idx}`,
          name: b.name || 'Blood Bank',
          city: b.city || b.address || 'Nearby',
          area: b.address || b.city || '',
          address: b.address || b.city || '',
          distanceKm: Number((1.8 + idx * 2.1).toFixed(1)),
          phone: b.phone || b.contact || '+91 1824 517000',
          hours: b.operatingHours || 'Open 24 hours',
          verified: Boolean(b.isVerified ?? b.verified ?? true),
          verifiedSource: 'Backend directory',
          lastUpdated: 'Live directory',
          stock: b.stock || {
            'A+': 0,
            'A-': 0,
            'B+': 0,
            'B-': 0,
            'O+': 0,
            'O-': 0,
            'AB+': 0,
            'AB-': 0,
          },
          imageTone: 'from-teal-dark via-teal to-[#28a8aa]',
          isMock: !b.stock,
        }));
        setBanks(mapped);
        setUsingMock(false);
      } else {
        setBanks(DEMO_BANKS);
        setUsingMock(true);
      }
    } catch {
      // Backend offline or unavailable — fall back cleanly to clearly labelled demo data
      setBanks(DEMO_BANKS);
      setUsingMock(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBanks();
  }, []);

  const filteredBanks = useMemo(() => {
    return banks.filter((bank) => {
      if (verifiedOnly && !bank.verified) return false;
      if (
        queryLocation &&
        !queryLocation.includes('current') &&
        !bank.city.toLowerCase().includes(queryLocation) &&
        !bank.area.toLowerCase().includes(queryLocation) &&
        !bank.name.toLowerCase().includes(queryLocation)
      ) {
        // Keep all if user searched a broad region like "Punjab"
        return queryLocation.includes('punjab') || queryLocation.length < 2;
      }
      return true;
    });
  }, [banks, queryLocation, verifiedOnly]);

  const filteredDonors = useMemo(() => {
    return DEMO_DONORS.filter((donor) => {
      if (verifiedOnly && !donor.verified) return false;
      if (donor.bloodGroup !== selectedGroup) return false;
      return true;
    });
  }, [selectedGroup, verifiedOnly]);

  const donorFallback = useMemo(
    () => DEMO_DONORS.filter((d) => (!verifiedOnly || d.verified) && d.bloodGroup !== selectedGroup),
    [selectedGroup, verifiedOnly]
  );

  return (
    <AppShell>
      <TopBar
        title="Results"
        showBack
        backTo="/find"
        breadcrumb={[
          { label: 'Find blood', to: '/find' },
          { label: 'Results' },
        ]}
        rightAction={
          <button
            type="button"
            onClick={() => {
              setVerifiedOnly((v) => !v);
              toast(verifiedOnly ? 'Showing all listings' : 'Showing verified only');
            }}
            aria-label="Toggle verified only filter"
            aria-pressed={verifiedOnly}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              verifiedOnly
                ? 'bg-teal-light text-teal-dark'
                : 'text-charcoal hover:bg-canvas'
            }`}
          >
            <Icon name="filter" size={20} />
          </button>
        }
      />

      {/* Search summary pill + clearly highlighted local tabs */}
      <div className="bg-surface border-b border-borderSoft px-4 pt-3 pb-0">
        <div className="flex items-center justify-between gap-2 mb-3">
          <p className="text-[14px] text-charcoal-muted truncate">
            <strong className="text-charcoal">{selectedGroup}</strong> · {neededUnits}{' '}
            {neededUnits === 1 ? 'unit' : 'units'} · {searchFilters.location || 'Phagwara'}
          </p>
          {usingMock && <DemoBadge label="Demo data" />}
        </div>

        {/* Blood banks | Donors | Map tabs — active tab clearly highlighted */}
        <div
          className="grid grid-cols-3 gap-1"
          role="tablist"
          aria-label="Result categories"
        >
          {RESULT_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[48px] px-2 text-[15px] font-bold border-b-[3px] transition-colors cursor-pointer ${
                  active
                    ? 'border-teal text-teal bg-teal-soft/70 rounded-t-[8px]'
                    : 'border-transparent text-charcoal-subtle hover:text-charcoal'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3">
        {verifiedOnly && (
          <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-teal-soft border border-teal/20 text-[13px] font-semibold text-teal-dark">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="verified" size={14} />
              Filter: Verified only
            </span>
            <button
              type="button"
              onClick={() => setVerifiedOnly(false)}
              className="underline cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}

        {error && <ErrorState description={error} onRetry={loadBanks} />}

        {/* Tab 1: Blood banks (LIST FIRST - Option A) */}
        {activeTab === 'banks' && (
          <>
            {loading ? (
              <LoadingList count={3} />
            ) : filteredBanks.length === 0 ? (
              <EmptyState
                icon="search"
                title="No banks found, raise an SOS"
                description={`No blood banks matched "${searchFilters.location}" right now. Try broadening your search or raise an SOS.`}
                actionLabel="Raise an SOS"
                onAction={() => navigate('/sos')}
              />
            ) : (
              filteredBanks.map((bank) => {
                const groupUnits = bank.stock?.[selectedGroup] ?? 0;
                const saved = savedBankIds.includes(bank.id);
                return (
                  <Card
                    key={bank.id}
                    interactive
                    padding="p-3.5"
                    onClick={() =>
                      navigate(`/find/banks/${bank.id}`, { state: { bank } })
                    }
                  >
                    <div className="flex items-center gap-3">
                      {/* Thumbnail */}
                      <div
                        className={`w-16 h-16 rounded-[10px] bg-gradient-to-br ${bank.imageTone} text-white flex flex-col items-center justify-center shrink-0`}
                      >
                        <Icon name="drop" size={20} filled />
                        <span className="text-[11px] font-bold mt-0.5 tabular-nums">
                          {groupUnits} {selectedGroup}
                        </span>
                      </div>

                      {/* Main info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h2 className="text-[16px] font-bold text-charcoal truncate">
                            {bank.name}
                          </h2>
                          {bank.verified && (
                            <Icon
                              name="verified"
                              size={16}
                              className="text-teal shrink-0"
                              aria-label="Verified blood bank"
                            />
                          )}
                        </div>
                        <p className="text-[13px] text-charcoal-subtle truncate mt-0.5">
                          {bank.area || bank.city} · {bank.distanceKm} km
                        </p>
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                          <span
                            className={`text-[13px] font-bold px-2 py-0.5 rounded-full ${
                              groupUnits >= neededUnits
                                ? 'bg-teal-light text-teal-dark'
                                : groupUnits > 0
                                ? 'bg-amber-light text-amber'
                                : 'bg-borderSoft text-charcoal-subtle'
                            }`}
                          >
                            {groupUnits} units of {selectedGroup}
                          </span>
                          {saved && (
                            <span className="text-[12px] font-semibold text-teal">
                              Saved
                            </span>
                          )}
                        </div>
                      </div>

                      <Icon name="forward" size={20} className="text-charcoal-subtle shrink-0" />
                    </div>
                  </Card>
                );
              })
            )}
          </>
        )}

        {/* Tab 2: Donors */}
        {activeTab === 'donors' && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <p className="text-[14px] text-charcoal-muted">
                Matching <strong className="text-charcoal">{selectedGroup}</strong> donors
              </p>
              <button
                type="button"
                onClick={() => navigate('/verification')}
                className="text-[13px] font-semibold text-teal hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Icon name="verified" size={14} />
                Verified donor info
              </button>
            </div>

            {filteredDonors.length === 0 ? (
              <EmptyState
                icon="profile"
                title={`No ${selectedGroup} donors listed nearby`}
                description="Raise an SOS to notify verified compatible donors in the area."
                actionLabel="Raise an SOS"
                onAction={() => navigate('/sos')}
              />
            ) : (
              filteredDonors.map((donor) => (
                <Card key={donor.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-full bg-teal-light text-teal-dark font-extrabold text-[16px] flex items-center justify-center shrink-0">
                      {donor.bloodGroup}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <p className="text-[16px] font-bold text-charcoal truncate">
                          {donor.name}
                        </p>
                        {donor.verified && <VerifiedBadge label="Verified" compact />}
                      </div>
                      <p className="text-[13px] text-charcoal-subtle truncate">
                        {donor.area} · {donor.distanceKm} km · {donor.responseTime}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      toast.success(`Request ping sent to ${donor.name} (demo)`)
                    }
                    className="min-h-[48px] px-3.5 rounded-[10px] bg-teal text-white text-[14px] font-semibold hover:bg-teal-dark shrink-0 cursor-pointer"
                  >
                    Ping
                  </button>
                </Card>
              ))
            )}

            {donorFallback.length > 0 && (
              <div className="mt-2 flex flex-col gap-2">
                <p className="text-[13px] font-semibold text-charcoal-subtle uppercase tracking-wider">
                  Other nearby donors (demo)
                </p>
                {donorFallback.slice(0, 3).map((donor) => (
                  <Card key={donor.id} className="flex items-center justify-between gap-3 opacity-90">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-full bg-canvas border border-borderSoft text-charcoal font-bold text-[14px] flex items-center justify-center shrink-0">
                        {donor.bloodGroup}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-[15px] font-semibold text-charcoal truncate">
                            {donor.name}
                          </p>
                          {donor.verified && <VerifiedBadge label="Verified" compact />}
                        </div>
                        <p className="text-[13px] text-charcoal-subtle">
                          {donor.area} · {donor.distanceKm} km
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Map (secondary tab, NOT map-first) */}
        {activeTab === 'map' && (
          <Card padding="p-0" className="overflow-hidden">
            <div className="relative h-[300px] bg-gradient-to-br from-[#0D1A2B] via-[#132238] to-[#261420]">
              {/* Subtle street grid */}
              <svg
                viewBox="0 0 360 300"
                className="w-full h-full opacity-45"
                aria-hidden="true"
              >
                <path d="M0 70 H360 M0 150 H360 M0 230 H360" stroke="#2D425E" strokeWidth="2" />
                <path d="M80 0 V300 M180 0 V300 M280 0 V300" stroke="#2D425E" strokeWidth="2" />
                <path d="M0 240 L190 140 L360 55" stroke="#476082" strokeWidth="7" strokeLinecap="round" />
                <path d="M55 0 L175 180 L250 300" stroke="#364D6B" strokeWidth="5" strokeLinecap="round" />
              </svg>

              {/* Pins */}
              {filteredBanks.slice(0, 4).map((bank, idx) => {
                const positions = [
                  { left: '26%', top: '34%' },
                  { left: '62%', top: '28%' },
                  { left: '46%', top: '62%' },
                  { left: '76%', top: '68%' },
                ];
                const pos = positions[idx % positions.length];
                return (
                  <button
                    key={bank.id}
                    type="button"
                    onClick={() => navigate(`/find/banks/${bank.id}`, { state: { bank } })}
                    style={{ left: pos.left, top: pos.top }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group"
                  >
                    <span className="px-2.5 py-1 rounded-full bg-teal text-white text-[12px] font-bold shadow-md group-hover:bg-teal-dark whitespace-nowrap">
                      {bank.stock?.[selectedGroup] ?? 0} {selectedGroup}
                    </span>
                    <span className="w-3 h-3 bg-teal rotate-45 -mt-1.5" />
                  </button>
                );
              })}

              <div className="absolute bottom-3 left-3 right-3 bg-surface/95 backdrop-blur rounded-[10px] p-3 border border-borderSoft shadow-sm flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[14px] font-bold text-charcoal truncate">
                    {filteredBanks.length} blood banks near {searchFilters.location}
                  </p>
                  <p className="text-[12px] text-charcoal-subtle">
                    Tap any pin to open bank details (demo map preview)
                  </p>
                </div>
                <Icon name="map" size={20} className="text-teal shrink-0" />
              </div>
            </div>
          </Card>
        )}

        {/* Contextual dashed link at bottom of Results */}
        <button
          type="button"
          onClick={() => navigate('/sos')}
          className="mt-2 w-full min-h-[54px] px-4 rounded-[12px] border-2 border-dashed border-coral/60 bg-coral-light/60 text-coral-dark text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-coral-light transition-colors cursor-pointer"
        >
          <Icon name="sos" size={18} />
          No match? Raise an SOS
        </button>
      </div>
    </AppShell>
  );
};

export default FindResults;
