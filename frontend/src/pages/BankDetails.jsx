import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAppState } from '../context/AppStateContext';
import { BLOOD_GROUPS, DEMO_BANKS } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import StockBar from '../components/ui/StockBar';
import Icon from '../components/ui/Icon';
import { DemoBadge, VerifiedBadge } from '../components/ui/StateViews';

const BankDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { savedBankIds, toggleSavedBank, searchFilters, addRequest } = useAppState();

  const bank =
    location.state?.bank || DEMO_BANKS.find((b) => b.id === id) || DEMO_BANKS[0];
  const saved = savedBankIds.includes(bank.id);
  const selectedGroup = searchFilters.bloodGroup || 'O+';

  const handleSave = () => {
    toggleSavedBank(bank.id);
    toast.success(saved ? 'Removed from saved banks' : 'Saved to favourites');
  };

  const handleCall = () => {
    toast.success(`Calling ${bank.phone}`);
  };

  const handleDirections = () => {
    const query = encodeURIComponent(`${bank.name} ${bank.address}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank', 'noopener,noreferrer');
  };

  const handleRequestUnits = () => {
    const req = addRequest({
      patientName: 'Requested patient',
      bloodGroup: selectedGroup,
      units: searchFilters.units || 1,
      hospital: bank.name,
      city: bank.city,
      contactPhone: '+91 98765 43210',
      urgency: searchFilters.urgency || 'today',
      isSOS: false,
      isMock: true,
    });
    toast.success(`Request ${req.id} sent to ${bank.name}`);
    navigate('/profile/requests');
  };

  return (
    <AppShell>
      <TopBar
        title={bank.name}
        showBack
        backTo="/find/results"
        breadcrumb={[
          { label: 'Find blood', to: '/find' },
          { label: 'Results', to: '/find/results' },
          { label: 'Bank details' },
        ]}
        rightAction={
          <button
            type="button"
            onClick={handleSave}
            aria-label={saved ? 'Remove from saved' : 'Save bank'}
            aria-pressed={saved}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              saved ? 'text-coral' : 'text-charcoal hover:bg-canvas'
            }`}
          >
            <Icon name="heart" size={22} filled={saved} />
          </button>
        }
      />

      <div className="flex flex-col gap-4 pb-6">
        {/* Banner image */}
        <div
          className={`h-40 w-full bg-gradient-to-br ${bank.imageTone} p-5 flex flex-col justify-between text-white`}
        >
          <div className="flex items-center justify-between gap-2">
            {bank.verified ? (
              <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-[13px] font-semibold">
                <Icon name="verified" size={14} />
                Verified blood bank
              </span>
            ) : (
              <span />
            )}
            {bank.isMock && <DemoBadge label="Demo stock" />}
          </div>
          <div>
            <h2 className="text-[21px] font-extrabold leading-tight">{bank.name}</h2>
            <p className="text-[14px] text-white/90 mt-0.5">
              {bank.distanceKm} km away · {bank.hours}
            </p>
          </div>
        </div>

        <div className="px-4 flex flex-col gap-4">
          {/* Quick action buttons: Call | Directions */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href={`tel:${bank.phone.replace(/\s+/g, '')}`}
              onClick={handleCall}
              className="min-h-[50px] px-4 rounded-[10px] bg-surface border border-borderSoft text-charcoal font-semibold text-[16px] flex items-center justify-center gap-2 hover:border-teal hover:text-teal transition-colors"
            >
              <Icon name="call" size={18} />
              Call
            </a>
            <Button variant="outline" onClick={handleDirections}>
              <Icon name="directions" size={18} />
              Directions
            </Button>
          </div>

          {/* Primary request action */}
          <Button variant="primary" size="lg" fullWidth onClick={handleRequestUnits}>
            Request units ({searchFilters.units || 1} × {selectedGroup})
          </Button>

          {/* Stock bars */}
          <Card className="flex flex-col gap-2">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-[16px] font-bold text-charcoal">Blood stock</h3>
              <span className="text-[12px] text-charcoal-subtle">
                {bank.lastUpdated || 'Demo preview'}
              </span>
            </div>
            {BLOOD_GROUPS.map((group) => (
              <StockBar
                key={group}
                group={group}
                units={bank.stock?.[group] ?? 0}
                highlighted={group === selectedGroup}
              />
            ))}
            <p className="text-[12px] text-charcoal-subtle mt-2">
              Please call the blood bank to confirm real-time availability before travelling.
            </p>
          </Card>

          {/* Address & info */}
          <Card className="flex flex-col gap-3">
            <h3 className="text-[16px] font-bold text-charcoal">Location & hours</h3>
            <div className="flex items-start gap-3">
              <Icon name="pin" size={19} className="text-teal mt-0.5 shrink-0" />
              <p className="text-[15px] text-charcoal-muted leading-snug">{bank.address}</p>
            </div>
            <div className="flex items-center gap-3">
              <Icon name="clock" size={19} className="text-teal shrink-0" />
              <p className="text-[15px] text-charcoal-muted">{bank.hours}</p>
            </div>
            <div className="flex items-center gap-3">
              <Icon name="call" size={19} className="text-teal shrink-0" />
              <p className="text-[15px] text-charcoal-muted">{bank.phone}</p>
            </div>
            <div className="pt-2 border-t border-borderSoft/70 flex items-center justify-between">
              <VerifiedBadge label={bank.verifiedSource || 'Verified bank'} compact />
              <button
                type="button"
                onClick={() => navigate('/verification')}
                className="text-[13px] font-semibold text-teal hover:underline cursor-pointer"
              >
                Verified donor info
              </button>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
};

export default BankDetails;
