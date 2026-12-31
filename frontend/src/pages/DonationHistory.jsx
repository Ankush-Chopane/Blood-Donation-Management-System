import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { DEMO_HISTORY } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Icon from '../components/ui/Icon';
import { DemoBadge, EmptyState, LoadingList, VerifiedBadge } from '../components/ui/StateViews';

const DonationHistory = () => {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [loading, setLoading] = useState(Boolean(token));
  const [items, setItems] = useState(DEMO_HISTORY);
  const [isDemo, setIsDemo] = useState(true);

  useEffect(() => {
    if (!token) return;
    let active = true;
    (async () => {
      try {
        const res = await api.get('/donations');
        const list = res.data?.data;
        if (active && Array.isArray(list) && list.length > 0) {
          setItems(
            list.map((d, idx) => ({
              id: d._id || `don-${idx}`,
              date: d.donationDate ? new Date(d.donationDate).toLocaleDateString() : 'Recorded',
              location: d.bloodBank?.name || d.location || 'Blood Bank',
              city: d.city || '',
              units: d.unitsDonated || d.units || 1,
              bloodGroup: d.bloodGroup || 'O+',
              certificateId: d._id ? `EDC-${String(d._id).slice(-6).toUpperCase()}` : 'Verified',
              status: 'Verified',
            }))
          );
          setIsDemo(false);
        }
      } catch {
        // Keep demo history fallback
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [token]);

  const totalUnits = items.reduce((sum, i) => sum + Number(i.units || 1), 0);

  return (
    <AppShell>
      <TopBar
        title="Donation history"
        showBack
        backTo="/donate"
        breadcrumb={[
          { label: 'Become a donor', to: '/donate' },
          { label: 'History' },
        ]}
        rightAction={isDemo ? <div className="mr-3"><DemoBadge label="Demo" /></div> : null}
      />

      <div className="p-4 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <Card className="text-center py-4">
            <p className="text-[28px] font-extrabold text-teal leading-none">{totalUnits}</p>
            <p className="text-[13px] font-medium text-charcoal-subtle mt-1">Units donated</p>
          </Card>
          <Card className="text-center py-4">
            <p className="text-[28px] font-extrabold text-charcoal leading-none">
              {totalUnits * 3}
            </p>
            <p className="text-[13px] font-medium text-charcoal-subtle mt-1">Lives impacted</p>
          </Card>
        </div>

        {loading ? (
          <LoadingList count={3} />
        ) : items.length === 0 ? (
          <EmptyState
            icon="drop"
            title="No donations yet"
            description="Reserve a slot at a camp near you to make your first donation."
            actionLabel="Browse camps"
            actionVariant="primary"
            onAction={() => navigate('/donate/camps')}
          />
        ) : (
          items.map((item) => (
            <Card key={item.id} className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-11 h-11 rounded-[10px] bg-teal-light text-teal-dark flex items-center justify-center shrink-0">
                  <Icon name="award" size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-[16px] font-bold text-charcoal truncate">{item.location}</p>
                  <p className="text-[13px] text-charcoal-subtle mt-0.5">
                    {item.date} · {item.units} unit ({item.bloodGroup})
                  </p>
                  <p className="text-[12px] text-charcoal-subtle mt-1">
                    Cert: {item.certificateId}
                  </p>
                </div>
              </div>
              <VerifiedBadge label={item.status} compact />
            </Card>
          ))
        )}
      </div>
    </AppShell>
  );
};

export default DonationHistory;
