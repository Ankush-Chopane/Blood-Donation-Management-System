import React from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAppState } from '../context/AppStateContext';
import { DEMO_SOS_RESPONSES } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import StatusChip from '../components/ui/StatusChip';
import Icon from '../components/ui/Icon';
import { DemoBadge, VerifiedBadge } from '../components/ui/StateViews';

const LiveResponses = () => {
  const navigate = useNavigate();
  const { requests, latestSOSId, updateRequestStatus } = useAppState();
  const activeSOS =
    requests.find((r) => r.id === latestSOSId) ||
    requests.find((r) => r.isSOS) ||
    requests[0];

  const handleMarkMatched = () => {
    if (!activeSOS) return;
    updateRequestStatus(activeSOS.id, 'Matched');
    toast.success(`${activeSOS.id} marked as Matched`);
  };

  return (
    <AppShell>
      <TopBar
        title="Live responses"
        showBack
        backTo="/home"
        breadcrumb={[
          { label: 'Emergency SOS', to: '/sos' },
          { label: 'Live responses' },
        ]}
        rightAction={<div className="mr-3"><DemoBadge label="Demo" /></div>}
      />

      <div className="p-4 flex flex-col gap-4">
        {activeSOS && (
          <Card className="border-coral/35 bg-coral-light/40 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-coral-dark">
                  {activeSOS.id} · Broadcast active
                </p>
                <h2 className="text-[19px] font-extrabold text-charcoal mt-0.5">
                  {activeSOS.units} units · {activeSOS.bloodGroup}
                </h2>
                <p className="text-[14px] text-charcoal-muted">{activeSOS.hospital}</p>
              </div>
              <StatusChip status={activeSOS.status} />
            </div>
            <div className="flex gap-2">
              {activeSOS.status === 'Open' && (
                <Button variant="primary" size="sm" onClick={handleMarkMatched} className="flex-1">
                  Mark Matched
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/profile/requests')}
                className="flex-1"
              >
                My requests
              </Button>
            </div>
          </Card>
        )}

        <div className="flex items-center justify-between">
          <h3 className="text-[16px] font-bold text-charcoal">
            Replies ({DEMO_SOS_RESPONSES.length})
          </h3>
          <button
            type="button"
            onClick={() => navigate('/verification')}
            className="text-[13px] font-semibold text-teal hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <Icon name="verified" size={14} />
            Verified donor info
          </button>
        </div>

        {DEMO_SOS_RESPONSES.map((resp) => (
          <Card key={resp.id} className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-12 h-12 rounded-[10px] flex items-center justify-center shrink-0 ${
                    resp.type === 'bank'
                      ? 'bg-teal text-white'
                      : 'bg-teal-light text-teal-dark'
                  }`}
                >
                  <Icon name={resp.type === 'bank' ? 'drop' : 'profile'} size={22} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <p className="text-[16px] font-bold text-charcoal truncate">{resp.name}</p>
                    {resp.verified && <VerifiedBadge label="Verified" compact />}
                  </div>
                  <p className="text-[13px] text-charcoal-subtle">
                    {resp.distanceKm} km away · {resp.eta}
                  </p>
                </div>
              </div>
              <span className="text-[12px] font-semibold px-2.5 py-1 rounded-full bg-teal-soft text-teal-dark whitespace-nowrap">
                {resp.status}
              </span>
            </div>

            <div className="flex gap-2">
              <a
                href={`tel:${resp.phone.replace(/\s+/g, '')}`}
                onClick={() => toast.success(`Calling ${resp.name}`)}
                className="flex-1 min-h-[48px] rounded-[10px] bg-teal text-white text-[15px] font-semibold flex items-center justify-center gap-2 hover:bg-teal-dark"
              >
                <Icon name="call" size={17} />
                Call
              </a>
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => toast.success(`Confirmed coordination with ${resp.name}`)}
              >
                Confirm
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
};

export default LiveResponses;
