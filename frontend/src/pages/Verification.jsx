import React from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';
import { VerifiedBadge } from '../components/ui/StateViews';

const VERIFICATION_STEPS = [
  {
    title: 'Licensed blood banks',
    desc: 'Blood banks marked Verified are checked against NBTC / State Blood Cell license details and contact records before appearing as verified.',
  },
  {
    title: 'Verified donors',
    desc: 'Donors earn a Verified badge after confirming their mobile number, blood group documentation, and at least one verified donation or hospital screen.',
  },
  {
    title: 'Demo data transparency',
    desc: 'When live backend stock is unavailable in this preview build, entries are clearly labelled "Demo data" and should never be treated as real-time hospital inventory.',
  },
];

const Verification = () => {
  const navigate = useNavigate();

  return (
    <AppShell>
      <TopBar title="Verification & about" showBack backTo="/home" />

      <div className="p-4 flex flex-col gap-4">
        <Card className="bg-teal-soft border-teal/25 flex flex-col gap-2.5">
          <VerifiedBadge label="Trust & safety" />
          <h2 className="text-[20px] font-extrabold text-charcoal leading-snug">
            How Every Drop Counts verifies banks and donors
          </h2>
          <p className="text-[15px] text-charcoal-muted leading-relaxed">
            Trust is one of the biggest concerns for families searching for blood during an
            emergency. Here is what the Verified shield badge means across the app.
          </p>
        </Card>

        <div className="flex flex-col gap-3">
          {VERIFICATION_STEPS.map((item, idx) => (
            <Card key={item.title} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-teal text-white font-bold text-[15px] flex items-center justify-center shrink-0">
                {idx + 1}
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-charcoal">{item.title}</h3>
                <p className="text-[14px] text-charcoal-muted mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>

        <Card className="flex flex-col gap-2">
          <h3 className="text-[16px] font-bold text-charcoal flex items-center gap-2">
            <Icon name="info" size={18} className="text-teal" />
            About Every Drop Counts
          </h3>
          <p className="text-[14px] text-charcoal-muted leading-relaxed">
            Built to stop families from calling blood banks one by one. One mobile-first app
            brings together live blood availability, emergency SOS broadcast, and verified
            donors with reminders.
          </p>
        </Card>

        <Button variant="primary" fullWidth onClick={() => navigate('/donate')}>
          Go to Become a donor
        </Button>
      </div>
    </AppShell>
  );
};

export default Verification;
