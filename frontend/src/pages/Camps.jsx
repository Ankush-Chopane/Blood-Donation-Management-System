import React from 'react';
import toast from 'react-hot-toast';
import { useAppState } from '../context/AppStateContext';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { DemoBadge, VerifiedBadge } from '../components/ui/StateViews';

const Camps = () => {
  const { camps, toggleCampRegistration } = useAppState();

  const handleToggle = (camp) => {
    toggleCampRegistration(camp.id);
    toast.success(
      camp.registered ? `Cancelled spot for ${camp.title}` : `Registered for ${camp.title}`
    );
  };

  return (
    <AppShell>
      <TopBar
        title="Camps & drives"
        showBack
        backTo="/donate"
        breadcrumb={[
          { label: 'Become a donor', to: '/donate' },
          { label: 'Camps & drives' },
        ]}
        rightAction={<div className="mr-3"><DemoBadge label="Demo" /></div>}
      />

      <div className="p-4 flex flex-col gap-4">
        <p className="text-[15px] text-charcoal-muted">
          Upcoming verified blood donation camps near Phagwara & Jalandhar.
        </p>

        {camps.map((camp) => (
          <Card key={camp.id} padding="p-0" className="overflow-hidden">
            <div
              className={`h-28 bg-gradient-to-br ${camp.imageTone} p-4 flex flex-col justify-between text-white`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  <Icon name="calendar" size={13} />
                  {camp.date}
                </span>
                {camp.verified && <VerifiedBadge label="Verified" compact />}
              </div>
              <h2 className="text-[18px] font-bold leading-tight">{camp.title}</h2>
            </div>

            <div className="p-4 flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <p className="text-[14px] font-semibold text-charcoal flex items-center gap-1.5">
                  <Icon name="pin" size={15} className="text-teal" />
                  {camp.venue}
                </p>
                <p className="text-[13px] text-charcoal-subtle pl-5">
                  {camp.organizer} · {camp.distanceKm} km away · {camp.spotsLeft} spots left
                </p>
              </div>
              <Button
                variant={camp.registered ? 'soft' : 'primary'}
                fullWidth
                onClick={() => handleToggle(camp)}
              >
                {camp.registered ? (
                  <>
                    <Icon name="check" size={18} />
                    Spot reserved (tap to cancel)
                  </>
                ) : (
                  'Reserve a slot'
                )}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
};

export default Camps;
