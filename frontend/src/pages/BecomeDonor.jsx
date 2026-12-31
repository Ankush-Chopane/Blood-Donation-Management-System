import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useAppState } from '../context/AppStateContext';
import { ELIGIBILITY_CHECKS } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { VerifiedBadge } from '../components/ui/StateViews';

const BecomeDonor = () => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const { donorPrefs, updateDonorPrefs } = useAppState();
  const [checks, setChecks] = useState({
    age: true,
    weight: true,
    gap: true,
    health: true,
  });

  const eligible = Object.values(checks).every(Boolean);

  const toggleAvailability = async () => {
    const next = !donorPrefs.available;
    updateDonorPrefs({ available: next });

    if (token) {
      try {
        await api.patch('/donors/me/availability', { isAvailable: next });
      } catch {
        // Keep local preference updated even if donor profile isn't created yet
      }
    }
    toast.success(next ? 'You are marked available to donate' : 'Availability paused');
  };

  const toggleReminders = () => {
    const next = !donorPrefs.remindersEnabled;
    updateDonorPrefs({ remindersEnabled: next });
    toast.success(next ? '90-day reminders turned on' : 'Reminders turned off');
  };

  return (
    <AppShell>
      <TopBar title="Become a donor" />

      <div className="p-4 flex flex-col gap-4">
        {/* Status hero card */}
        <Card className="bg-gradient-to-br from-teal to-teal-dark text-white border-0 p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-white/20 px-2.5 py-1 rounded-full">
              <Icon name="verified" size={13} />
              Verified donor programme
            </span>
            <span className="text-[18px] font-extrabold">{donorPrefs.bloodGroup}</span>
          </div>
          <h2 className="text-[21px] font-extrabold leading-snug">
            {donorPrefs.available ? 'Ready to save lives nearby' : 'Donor alerts paused'}
          </h2>
          <p className="text-[14px] text-white/90">
            37% of people are willing to donate but have never been asked. Turn on reminders so we notify you when eligible.
          </p>

          <button
            type="button"
            onClick={toggleAvailability}
            role="switch"
            aria-checked={donorPrefs.available}
            className="mt-1 min-h-[48px] px-4 rounded-[10px] bg-surface text-charcoal flex items-center justify-between font-semibold text-[15px] cursor-pointer"
          >
            <span>Available for urgent alerts</span>
            <span
              className={`w-12 h-7 rounded-full p-0.5 transition-colors flex items-center ${
                donorPrefs.available ? 'bg-teal justify-end' : 'bg-borderSoft justify-start'
              }`}
            >
              <span className="w-6 h-6 rounded-full bg-surface shadow" />
            </span>
          </button>
        </Card>

        {/* Visible Verified donor info link (peer review requirement) */}
        <button
          type="button"
          onClick={() => navigate('/verification')}
          className="w-full min-h-[52px] px-4 rounded-[12px] bg-teal-soft border border-teal/25 flex items-center justify-between text-left cursor-pointer hover:bg-teal-light transition-colors"
        >
          <span className="inline-flex items-center gap-2 text-[15px] font-bold text-teal-dark">
            <Icon name="verified" size={18} />
            Verified donor info
          </span>
          <Icon name="forward" size={18} className="text-teal-dark" />
        </button>

        {/* Eligibility checklist */}
        <Card className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-bold text-charcoal">Quick eligibility check</h3>
            <VerifiedBadge
              label={eligible ? 'Eligible' : 'Review'}
              compact
            />
          </div>
          <div className="flex flex-col gap-2">
            {ELIGIBILITY_CHECKS.map((item) => {
              const checked = checks[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => setChecks((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                  className={`min-h-[48px] px-3 py-2 rounded-[10px] border flex items-center gap-3 text-left text-[15px] cursor-pointer transition-colors ${
                    checked
                      ? 'bg-teal-soft/70 border-teal/35 text-charcoal'
                      : 'bg-surface border-borderSoft text-charcoal-muted'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-[6px] flex items-center justify-center shrink-0 border ${
                      checked
                        ? 'bg-teal border-teal text-white'
                        : 'bg-surface border-borderSoft'
                    }`}
                  >
                    {checked && <Icon name="check" size={14} />}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Reminders */}
        <Card className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-[16px] font-bold text-charcoal">Donation reminders</h3>
            <p className="text-[13px] text-charcoal-subtle">
              Remind me every {donorPrefs.reminderDays} days when eligible again
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={donorPrefs.remindersEnabled}
            aria-label="Toggle donation reminders"
            onClick={toggleReminders}
            className={`w-12 h-7 rounded-full p-0.5 transition-colors flex items-center shrink-0 cursor-pointer ${
              donorPrefs.remindersEnabled ? 'bg-teal justify-end' : 'bg-borderSoft justify-start'
            }`}
          >
            <span className="w-6 h-6 rounded-full bg-surface shadow" />
          </button>
        </Card>

        {/* Sub-pages */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="secondary" onClick={() => navigate('/donate/camps')}>
            <Icon name="calendar" size={18} />
            Camps & drives
          </Button>
          <Button variant="outline" onClick={() => navigate('/donate/history')}>
            <Icon name="award" size={18} />
            History
          </Button>
        </div>
      </div>
    </AppShell>
  );
};

export default BecomeDonor;
