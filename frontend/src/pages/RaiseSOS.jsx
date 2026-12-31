import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAppState } from '../context/AppStateContext';
import { BLOOD_GROUPS } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import Card from '../components/ui/Card';
import Field from '../components/ui/Field';
import Button from '../components/ui/Button';
import { StepDots, UnitsStepper } from '../components/ui/Stepper';
import Icon from '../components/ui/Icon';
import { DemoBadge } from '../components/ui/StateViews';

const RaiseSOS = () => {
  const navigate = useNavigate();
  const { searchFilters, demoUser, addRequest } = useAppState();

  const [step, setStep] = useState(1); // 1: Patient details, 2: Confirm location, 3: Confirm & success
  const [submitted, setSubmitted] = useState(null);

  const [bloodGroup, setBloodGroup] = useState(searchFilters.bloodGroup || 'O+');
  const [units, setUnits] = useState(searchFilters.units || 2);
  const [hospital, setHospital] = useState('Civil Hospital, Phagwara');
  const [city, setCity] = useState(searchFilters.location || 'Phagwara');
  const [contactPhone, setContactPhone] = useState(demoUser?.phone || '9876543210');
  const [patientName, setPatientName] = useState('');
  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    const next = {};
    if (!hospital.trim()) next.hospital = 'Enter hospital or clinic name';
    const cleaned = contactPhone.replace(/\D/g, '');
    if (cleaned.length !== 10) next.contactPhone = 'Enter a valid 10-digit contact number';
    if (units < 1 || units > 10) next.units = 'Units must be between 1 and 10';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNextStep1 = (e) => {
    e.preventDefault();
    if (!validateStep1()) return;
    setStep(2);
  };

  const handleConfirmSOS = () => {
    const req = addRequest({
      patientName: patientName.trim() || 'Emergency patient',
      bloodGroup,
      units,
      hospital: hospital.trim(),
      city: city.trim() || 'Phagwara',
      contactPhone: `+91 ${contactPhone.replace(/\D/g, '')}`,
      urgency: 'now',
      isSOS: true,
      isMock: true,
    });
    setSubmitted(req);
    setStep(3);
    toast.success('SOS broadcast sent to nearby donors & banks');
  };

  return (
    <AppShell showTabBar={false} className="bg-canvas">
      {/* Header with close icon + step dots */}
      <header className="sticky top-0 z-30 bg-surface border-b border-borderSoft px-3 py-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate('/home')}
          aria-label="Close SOS flow"
          className="w-11 h-11 rounded-full flex items-center justify-center text-charcoal hover:bg-canvas cursor-pointer"
        >
          <Icon name="close" size={22} />
        </button>

        <div className="flex flex-col items-center gap-1">
          <StepDots current={step} total={3} tone="coral" />
          <p className="text-[13px] font-semibold text-charcoal-muted">
            {step === 1 && 'Step 1 of 3 · Patient details'}
            {step === 2 && 'Step 2 of 3 · Confirm location'}
            {step === 3 && (submitted ? 'SOS sent · Confirmed' : 'Step 3 of 3 · Confirm')}
          </p>
        </div>

        <DemoBadge label="Demo" />
      </header>

      <div className="flex-1 p-4 flex flex-col gap-4">
        {/* STEP 1: Patient details */}
        {step === 1 && (
          <form onSubmit={handleNextStep1} className="flex flex-col gap-4" noValidate>
            <div className="rounded-[12px] bg-coral-light border border-coral/30 p-3.5 flex items-start gap-2.5">
              <Icon name="sos" size={18} className="text-coral shrink-0 mt-0.5" />
              <p className="text-[14px] font-medium text-charcoal">
                Alerts verified donors and banks nearby immediately.
              </p>
            </div>

            <Card className="flex flex-col gap-4">
              <Field
                id="sos-group"
                label="Blood group"
                as="select"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
              >
                {BLOOD_GROUPS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </Field>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <label htmlFor="sos-units" className="text-[14px] font-semibold text-charcoal block">
                    Units needed
                  </label>
                  <span className="text-[13px] text-charcoal-subtle">1 to 10 units</span>
                </div>
                <UnitsStepper id="sos-units" value={units} onChange={setUnits} min={1} max={10} />
              </div>

              <Field
                id="sos-hospital"
                label="Hospital / location"
                icon="pin"
                placeholder="e.g. Civil Hospital, Phagwara"
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                error={errors.hospital}
              />

              <Field
                id="sos-phone"
                label="Contact number"
                icon="call"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                error={errors.contactPhone}
              />

              <Field
                id="sos-patient"
                label="Patient name (optional)"
                icon="profile"
                placeholder="For hospital desk coordination"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
              />
            </Card>

            <Button type="submit" variant="sos" size="lg" fullWidth>
              Next
              <Icon name="arrowRight" size={18} />
            </Button>
          </form>
        )}

        {/* STEP 2: Confirm location & send */}
        {step === 2 && (
          <div className="flex flex-col gap-4">
            <Card padding="p-0" className="overflow-hidden">
              <div className="h-44 bg-gradient-to-br from-[#0D1A2B] via-[#132238] to-[#2B171D] relative flex items-center justify-center">
                <svg viewBox="0 0 360 180" className="absolute inset-0 w-full h-full opacity-45" aria-hidden="true">
                  <path d="M0 50 H360 M0 120 H360" stroke="#2D425E" strokeWidth="2" />
                  <path d="M90 0 V180 M220 0 V180" stroke="#2D425E" strokeWidth="2" />
                  <path d="M0 150 L200 70 L360 30" stroke="#476082" strokeWidth="6" />
                </svg>
                <div className="relative flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-coral text-white flex items-center justify-center shadow-sos border-4 border-surface">
                    <Icon name="pin" size={22} />
                  </div>
                  <span className="mt-2 px-3 py-1 rounded-full bg-surface text-charcoal text-[13px] font-bold shadow">
                    {hospital}
                  </span>
                </div>
              </div>
              <div className="p-4 flex flex-col gap-3">
                <Field
                  id="sos-city"
                  label="Confirm city / area"
                  icon="pin"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
                <div className="grid grid-cols-2 gap-3 pt-1 text-[14px]">
                  <div className="p-3 rounded-[10px] bg-canvas">
                    <p className="text-charcoal-subtle text-[12px]">Blood group</p>
                    <p className="font-bold text-charcoal text-[17px]">{bloodGroup}</p>
                  </div>
                  <div className="p-3 rounded-[10px] bg-canvas">
                    <p className="text-charcoal-subtle text-[12px]">Units needed</p>
                    <p className="font-bold text-charcoal text-[17px]">{units} unit(s)</p>
                  </div>
                </div>
                <p className="text-[13px] text-charcoal-subtle">
                  Alerts will be sent to verified donors and blood banks within 15 km of{' '}
                  <strong className="text-charcoal">{city || 'Phagwara'}</strong>.
                </p>
              </div>
            </Card>

            <Button variant="sos" size="lg" fullWidth onClick={handleConfirmSOS}>
              <Icon name="sos" size={18} />
              Confirm & send SOS now
            </Button>
            <Button variant="outline" fullWidth onClick={() => setStep(1)}>
              <Icon name="back" size={18} />
              Back to edit details
            </Button>
          </div>
        )}

        {/* STEP 3: Confirmation message */}
        {step === 3 && submitted && (
          <div className="flex-1 flex flex-col justify-center gap-4 py-4">
            <Card className="p-6 text-center flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-teal-light text-teal flex items-center justify-center">
                <Icon name="checkCircle" size={36} />
              </div>
              <h2 className="text-[22px] font-extrabold text-charcoal">
                SOS alert broadcast!
              </h2>
              <p className="text-[15px] text-charcoal-muted leading-relaxed">
                Request <strong>{submitted.id}</strong> for{' '}
                <strong>
                  {submitted.units} unit(s) of {submitted.bloodGroup}
                </strong>{' '}
                at <strong>{submitted.hospital}</strong> has been sent to nearby verified
                donors and blood banks.
              </p>

              <div className="w-full mt-2 p-3.5 rounded-[10px] bg-teal-soft border border-teal/20 text-left flex flex-col gap-1">
                <p className="text-[13px] font-bold text-teal-dark">What happens next</p>
                <p className="text-[14px] text-charcoal-muted">
                  14 verified donors & 4 licensed blood banks notified (demo simulation).
                </p>
              </div>
            </Card>

            <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/sos/responses')}>
              View live responses
            </Button>
            <Button variant="outline" fullWidth onClick={() => navigate('/home')}>
              Back to Home
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  );
};

export default RaiseSOS;
