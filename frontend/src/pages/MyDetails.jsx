import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { useAppState } from '../context/AppStateContext';
import { BLOOD_GROUPS } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Field from '../components/ui/Field';
import Chip from '../components/ui/Chip';
import Button from '../components/ui/Button';

const MyDetails = () => {
  const { user } = useAuth();
  const { demoUser, setDemoUser, donorPrefs } = useAppState();

  const [name, setName] = useState(user?.name || demoUser?.name || 'Rushi Patil');
  const [phone, setPhone] = useState(user?.phone || demoUser?.phone || '9876543210');
  const [bloodGroup, setBloodGroup] = useState(
    demoUser?.bloodGroup || donorPrefs.bloodGroup || 'O+'
  );
  const [city, setCity] = useState(demoUser?.city || donorPrefs.city || 'Phagwara');
  const [error, setError] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Full name is required');
      return;
    }
    if (cleaned.length !== 10) {
      setError('Enter a valid 10-digit phone number');
      return;
    }
    setError('');
    setDemoUser({
      name: name.trim(),
      phone: cleaned,
      bloodGroup,
      city: city.trim() || 'Phagwara',
      isDemo: true,
    });
    toast.success('Profile details saved');
  };

  return (
    <AppShell>
      <TopBar
        title="My details"
        showBack
        backTo="/profile"
        breadcrumb={[
          { label: 'Profile', to: '/profile' },
          { label: 'My details' },
        ]}
      />

      <form onSubmit={handleSave} className="p-4 flex flex-col gap-4" noValidate>
        <Card className="flex flex-col gap-4">
          <Field
            id="det-name"
            label="Full name"
            icon="profile"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Field
            id="det-phone"
            label="Phone number"
            icon="call"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
          />
          <Field
            id="det-city"
            label="City / area"
            icon="pin"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <div className="flex flex-col gap-2">
            <span className="text-[14px] font-semibold text-charcoal">Blood group</span>
            <div className="grid grid-cols-4 gap-2">
              {BLOOD_GROUPS.map((g) => (
                <Chip
                  key={g}
                  active={bloodGroup === g}
                  onClick={() => setBloodGroup(g)}
                  className="px-2"
                >
                  {g}
                </Chip>
              ))}
            </div>
          </div>

          {error && (
            <p role="alert" className="text-[13px] font-medium text-coral-dark">
              {error}
            </p>
          )}
        </Card>

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Save details
        </Button>
      </form>
    </AppShell>
  );
};

export default MyDetails;
