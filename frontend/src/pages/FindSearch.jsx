import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAppState } from '../context/AppStateContext';
import { BLOOD_GROUPS, URGENCY_OPTIONS } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Chip from '../components/ui/Chip';
import Field from '../components/ui/Field';
import Button from '../components/ui/Button';
import { UnitsStepper } from '../components/ui/Stepper';
import Icon from '../components/ui/Icon';

const FindSearch = () => {
  const navigate = useNavigate();
  const { searchFilters, updateSearchFilters } = useAppState();

  const [bloodGroup, setBloodGroup] = useState(searchFilters.bloodGroup || 'O+');
  const [units, setUnits] = useState(searchFilters.units || 2);
  const [location, setLocation] = useState(searchFilters.location || 'Phagwara');
  const [urgency, setUrgency] = useState(searchFilters.urgency || 'now');
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState('');

  const handleUseLocation = () => {
    setLocating(true);
    if (!navigator.geolocation) {
      setLocation('Phagwara, Punjab');
      setLocating(false);
      toast.success('Using default area: Phagwara');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      () => {
        setLocation('Phagwara (Current location)');
        setLocating(false);
        toast.success('Location detected');
      },
      () => {
        setLocation('Phagwara, Punjab');
        setLocating(false);
        toast('Location access unavailable — using Phagwara');
      },
      { timeout: 4000 }
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!location.trim()) {
      setError('Please enter a city or hospital area');
      return;
    }
    setError('');
    updateSearchFilters({ bloodGroup, units, location: location.trim(), urgency });
    navigate('/find/results');
  };

  return (
    <AppShell>
      <TopBar title="Find blood" showBack backTo="/home" />

      <form onSubmit={handleSearch} className="p-4 flex flex-col gap-5" noValidate>
        {/* Blood group */}
        <Card className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-charcoal">Blood group</h2>
            <span className="text-[13px] font-semibold text-teal">{bloodGroup} selected</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {BLOOD_GROUPS.map((group) => (
              <Chip
                key={group}
                active={bloodGroup === group}
                onClick={() => setBloodGroup(group)}
                className="px-2"
              >
                {group}
              </Chip>
            ))}
          </div>
        </Card>

        {/* Units stepper */}
        <Card className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-bold text-charcoal">Units needed</h2>
            <p className="text-[13px] text-charcoal-subtle">Select between 1 and 10 units</p>
          </div>
          <UnitsStepper value={units} onChange={setUnits} min={1} max={10} id="units-stepper" />
        </Card>

        {/* Location */}
        <Card className="flex flex-col gap-3">
          <Field
            id="search-location"
            label="Location"
            icon="pin"
            placeholder="City, hospital, or area"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            error={error}
          />
          <button
            type="button"
            onClick={handleUseLocation}
            disabled={locating}
            className="min-h-[48px] px-4 rounded-[10px] bg-teal-soft text-teal-dark border border-teal/20 text-[15px] font-semibold flex items-center justify-center gap-2 hover:bg-teal-light transition-colors cursor-pointer"
          >
            <Icon name="locate" size={18} />
            {locating ? 'Detecting location...' : 'Use my current location'}
          </button>
        </Card>

        {/* Urgency */}
        <Card className="flex flex-col gap-3">
          <h2 className="text-[16px] font-bold text-charcoal">How urgent?</h2>
          <div className="grid grid-cols-3 gap-2">
            {URGENCY_OPTIONS.map((opt) => (
              <Chip
                key={opt.id}
                active={urgency === opt.id}
                tone={opt.id === 'now' ? 'coral' : 'teal'}
                onClick={() => setUrgency(opt.id)}
                className="px-2 text-[14px]"
              >
                {opt.label}
              </Chip>
            ))}
          </div>
          <p className="text-[13px] text-charcoal-subtle">
            {URGENCY_OPTIONS.find((o) => o.id === urgency)?.hint}
          </p>
        </Card>

        <Button type="submit" variant="primary" size="lg" fullWidth>
          <Icon name="search" size={19} />
          Search
        </Button>

        <button
          type="button"
          onClick={() => navigate('/sos')}
          className="w-full min-h-[48px] rounded-[10px] border border-dashed border-coral/60 bg-coral-light/60 text-coral-dark text-[15px] font-semibold flex items-center justify-center gap-2 hover:bg-coral-light cursor-pointer"
        >
          <Icon name="sos" size={17} />
          Critical emergency? Raise an SOS instead
        </button>
      </form>
    </AppShell>
  );
};

export default FindSearch;
