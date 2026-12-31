import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';
import { useAuth } from '../hooks/useAuth';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Drawer from '../components/ui/Drawer';
import Card from '../components/ui/Card';
import StatusChip from '../components/ui/StatusChip';
import Icon from '../components/ui/Icon';
import { DemoBadge } from '../components/ui/StateViews';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { requests, camps, unreadCount, demoUser, searchFilters, updateSearchFilters } =
    useAppState();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');

  const displayName = user?.name || demoUser?.name || 'Rushi';
  const firstName = displayName.split(' ')[0];
  const activeRequest = requests.find((r) => r.status !== 'Closed') || requests[0];
  const nextCamp = camps[0];

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const q = quickQuery.trim();
    if (q) {
      updateSearchFilters({ location: q });
    }
    navigate('/find');
  };

  return (
    <AppShell>
      <TopBar
        title="Every Drop Counts"
        onMenu={() => setDrawerOpen(true)}
        rightAction={
          <button
            type="button"
            onClick={() => navigate('/profile/notifications')}
            aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ''}`}
            className="relative w-12 h-12 rounded-full flex items-center justify-center text-charcoal hover:bg-canvas cursor-pointer"
          >
            <Icon name="bell" size={22} />
            {unreadCount > 0 && (
              <span className="absolute top-2.5 right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-coral text-white text-[11px] font-bold flex items-center justify-center leading-none">
                {unreadCount}
              </span>
            )}
          </button>
        }
      />

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <div className="p-4 flex flex-col gap-4">
        {/* Greeting */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <div>
            <p className="text-[14px] text-charcoal-subtle">Hi {firstName}, stay ready</p>
            <h2 className="text-[22px] font-extrabold text-charcoal leading-tight">
              {searchFilters.location || 'Phagwara'}
            </h2>
          </div>
          <DemoBadge label="Demo preview" />
        </div>

        {/* Quick search bar */}
        <form onSubmit={handleQuickSearch} className="relative">
          <Icon
            name="search"
            size={20}
            className="text-charcoal-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Blood group, city..."
            aria-label="Search blood group or city"
            className="w-full min-h-[52px] pl-12 pr-4 rounded-[12px] bg-surface border border-borderSoft shadow-card text-[16px] text-charcoal placeholder:text-charcoal-subtle focus:border-teal focus:ring-2 focus:ring-teal/15 outline-none"
          />
        </form>

        {/* Big coral SOS card */}
        <button
          type="button"
          onClick={() => navigate('/sos')}
          className="w-full text-left rounded-[12px] bg-coral text-white p-5 shadow-sos hover:bg-coral-dark active:scale-[0.99] transition-all cursor-pointer"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full mb-2.5">
                <Icon name="sos" size={14} />
                Emergency SOS
              </span>
              <h3 className="text-[22px] font-extrabold leading-snug">
                Need blood now?
                <br />
                Raise an SOS
              </h3>
              <p className="text-[14px] text-white/90 mt-1.5">
                Alert verified donors and banks nearby in seconds.
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-1">
              <Icon name="arrowRight" size={24} />
            </div>
          </div>
        </button>

        {/* Active request card */}
        <section aria-labelledby="active-req-heading" className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h3 id="active-req-heading" className="text-[16px] font-bold text-charcoal">
              Active request
            </h3>
            <button
              type="button"
              onClick={() => navigate('/profile/requests')}
              className="text-[14px] font-semibold text-teal hover:underline cursor-pointer"
            >
              My requests
            </button>
          </div>

          {activeRequest ? (
            <Card
              interactive
              onClick={() =>
                navigate(activeRequest.isSOS ? '/sos/responses' : '/profile/requests')
              }
              className="flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-[10px] bg-teal-light text-teal-dark flex items-center justify-center font-extrabold text-[17px] shrink-0">
                    {activeRequest.bloodGroup}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[16px] font-bold text-charcoal truncate">
                      {activeRequest.units} units · {activeRequest.hospital}
                    </p>
                    <p className="text-[13px] text-charcoal-subtle">
                      {activeRequest.id} · {activeRequest.createdAt}
                    </p>
                  </div>
                </div>
                <StatusChip status={activeRequest.status} />
              </div>

              <div className="flex items-center justify-between text-[14px] pt-2 border-t border-borderSoft/70">
                <span className="text-charcoal-muted">
                  {activeRequest.responsesCount} verified response(s)
                </span>
                <span className="font-semibold text-teal inline-flex items-center gap-1">
                  View live
                  <Icon name="forward" size={16} />
                </span>
              </div>
            </Card>
          ) : (
            <Card className="text-center py-5">
              <p className="text-[15px] text-charcoal-muted">No active requests right now.</p>
            </Card>
          )}
        </section>

        {/* Camps near you card */}
        {nextCamp && (
          <section aria-labelledby="camps-heading" className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h3 id="camps-heading" className="text-[16px] font-bold text-charcoal">
                Camps near you
              </h3>
              <button
                type="button"
                onClick={() => navigate('/donate/camps')}
                className="text-[14px] font-semibold text-teal hover:underline cursor-pointer"
              >
                See all
              </button>
            </div>

            <Card
              padding="p-0"
              interactive
              onClick={() => navigate('/donate/camps')}
              className="overflow-hidden"
            >
              <div
                className={`h-28 w-full bg-gradient-to-br ${nextCamp.imageTone} p-4 flex flex-col justify-between text-white`}
              >
                <span className="self-start inline-flex items-center gap-1.5 text-[12px] font-semibold bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  <Icon name="calendar" size={13} />
                  {nextCamp.date}
                </span>
                <p className="text-[17px] font-bold leading-tight">{nextCamp.title}</p>
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-charcoal truncate">
                    {nextCamp.venue}
                  </p>
                  <p className="text-[13px] text-charcoal-subtle">
                    {nextCamp.distanceKm} km away · {nextCamp.spotsLeft} spots left
                  </p>
                </div>
                <Icon name="forward" size={20} className="text-charcoal-subtle shrink-0" />
              </div>
            </Card>
          </section>
        )}

        {/* Trust footer link */}
        <button
          type="button"
          onClick={() => navigate('/verification')}
          className="w-full min-h-[48px] px-4 rounded-[12px] bg-surface border border-borderSoft flex items-center justify-between text-[14px] font-semibold text-charcoal hover:border-teal/50 cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 text-teal-dark">
            <Icon name="verified" size={18} />
            Verified donor info & how we check banks
          </span>
          <Icon name="forward" size={18} className="text-charcoal-subtle" />
        </button>
      </div>
    </AppShell>
  );
};

export default Home;
