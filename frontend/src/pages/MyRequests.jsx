import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import StatusChip from '../components/ui/StatusChip';
import Icon from '../components/ui/Icon';
import { DemoBadge, EmptyState } from '../components/ui/StateViews';

const FILTERS = ['All', 'Open', 'Matched', 'Closed'];

const MyRequests = () => {
  const navigate = useNavigate();
  const { requests, updateRequestStatus } = useAppState();
  const [filter, setFilter] = useState('All');

  const visible =
    filter === 'All' ? requests : requests.filter((r) => r.status === filter);

  return (
    <AppShell>
      <TopBar
        title="My requests"
        showBack
        backTo="/profile"
        breadcrumb={[
          { label: 'Profile', to: '/profile' },
          { label: 'My requests' },
        ]}
        rightAction={<div className="mr-3"><DemoBadge label="Demo" /></div>}
      />

      <div className="p-4 flex flex-col gap-4">
        {/* Status filter pills (Open, Matched, Closed) */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`min-h-[42px] px-4 rounded-full text-[14px] font-semibold border whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-teal text-white border-teal'
                    : 'bg-surface text-charcoal border-borderSoft hover:border-teal/50'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <EmptyState
            icon="file"
            title={`No ${filter.toLowerCase()} requests`}
            description="Raise an SOS or search blood banks to submit a request."
            actionLabel="Raise an SOS"
            onAction={() => navigate('/sos')}
          />
        ) : (
          visible.map((req) => (
            <Card key={req.id} className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-[10px] font-extrabold text-[17px] flex items-center justify-center shrink-0 ${
                      req.isSOS
                        ? 'bg-coral-light text-coral-dark'
                        : 'bg-teal-light text-teal-dark'
                    }`}
                  >
                    {req.bloodGroup}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[16px] font-bold text-charcoal truncate">
                      {req.units} unit(s) · {req.hospital}
                    </p>
                    <p className="text-[13px] text-charcoal-subtle">
                      {req.id} · {req.createdAt}
                      {req.isSOS ? ' · SOS' : ''}
                    </p>
                  </div>
                </div>
                <StatusChip status={req.status} />
              </div>

              {/* Status timeline */}
              {Array.isArray(req.timeline) && (
                <div className="pl-2 pt-2 border-t border-borderSoft/70 flex flex-col gap-2">
                  {req.timeline.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-[14px]">
                      <span
                        className={`mt-1 w-2.5 h-2.5 rounded-full shrink-0 ${
                          step.done ? 'bg-teal' : 'bg-amber'
                        }`}
                      />
                      <div className="flex-1 flex items-center justify-between gap-2">
                        <span
                          className={
                            step.done ? 'text-charcoal font-medium' : 'text-charcoal-subtle'
                          }
                        >
                          {step.label}
                        </span>
                        <span className="text-[12px] text-charcoal-subtle whitespace-nowrap">
                          {step.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-1">
                {req.isSOS && (
                  <button
                    type="button"
                    onClick={() => navigate('/sos/responses')}
                    className="flex-1 min-h-[44px] rounded-[10px] bg-teal-soft text-teal-dark text-[14px] font-semibold hover:bg-teal-light cursor-pointer"
                  >
                    Live responses
                  </button>
                )}
                {req.status === 'Open' && (
                  <button
                    type="button"
                    onClick={() => updateRequestStatus(req.id, 'Matched')}
                    className="flex-1 min-h-[44px] rounded-[10px] bg-surface border border-borderSoft text-charcoal text-[14px] font-semibold hover:border-teal cursor-pointer"
                  >
                    Mark Matched
                  </button>
                )}
                {req.status === 'Matched' && (
                  <button
                    type="button"
                    onClick={() => updateRequestStatus(req.id, 'Closed')}
                    className="flex-1 min-h-[44px] rounded-[10px] bg-surface border border-borderSoft text-charcoal text-[14px] font-semibold hover:border-teal cursor-pointer inline-flex items-center justify-center gap-1.5"
                  >
                    <Icon name="check" size={16} />
                    Mark Closed
                  </button>
                )}
              </div>
            </Card>
          ))
        )}
      </div>
    </AppShell>
  );
};

export default MyRequests;
