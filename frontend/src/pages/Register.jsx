import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { useAppState } from '../context/AppStateContext';
import { BLOOD_GROUPS } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Field from '../components/ui/Field';
import Button from '../components/ui/Button';
import Chip from '../components/ui/Chip';
import Icon from '../components/ui/Icon';
import { DemoBadge } from '../components/ui/StateViews';

const Register = () => {
  const navigate = useNavigate();
  const { register: registerBackend } = useAuth();
  const { setDemoUser } = useAppState();

  const [mode, setMode] = useState('otp'); // 'otp' | 'email'
  const [step, setStep] = useState(1); // 1 or 2

  // Demo phone + OTP form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [city, setCity] = useState('Phagwara');
  const [errors, setErrors] = useState({});
  const otpRefs = useRef([]);

  // Existing backend email/password form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('donor');
  const [submitting, setSubmitting] = useState(false);

  const handleOtpChange = (idx, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[idx] = digit;
    setOtp(next);
    if (digit && idx < 3) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleSendOtp = () => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setErrors((prev) => ({ ...prev, phone: 'Enter a valid 10-digit mobile number' }));
      return;
    }
    setErrors((prev) => ({ ...prev, phone: undefined }));
    setOtpSent(true);
    toast.success('Demo OTP sent — enter any 4 digits');
    otpRefs.current[0]?.focus();
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const cleanedPhone = phone.replace(/\D/g, '');
    const otpCode = otp.join('');

    if (!fullName.trim()) nextErrors.fullName = 'Please enter your full name';
    if (cleanedPhone.length !== 10) nextErrors.phone = 'Enter a valid 10-digit phone number';
    if (otpCode.length !== 4) nextErrors.otp = 'Enter a 4-digit demo OTP code';
    if (!city.trim()) nextErrors.city = 'Enter your city or area';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setStep(2);
    setDemoUser({
      name: fullName.trim(),
      phone: cleanedPhone,
      bloodGroup: role === 'bank' ? undefined : bloodGroup,
      city: city.trim(),
      accountType: role === 'bank' ? 'bank' : 'member',
      isDemo: true,
    });
    toast.success('Account created (demo mode)');
    navigate('/home');
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!email.includes('@')) nextErrors.email = 'Enter a valid email address';
    if (password.length < 6) nextErrors.password = 'Password must be at least 6 characters';
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const result = await registerBackend(
      fullName.trim(),
      email.trim(),
      password,
      role,
      phone.replace(/\D/g, '') || undefined
    );
    setSubmitting(false);

    if (result.success) {
      toast.success('Account created!');
      navigate('/home');
    } else {
      toast.error(result.error || 'Could not register. Please try again.');
    }
  };

  return (
    <AppShell showTabBar={false} className="bg-canvas">
      <TopBar
        title="Create account"
        showBack
        backTo="/"
        rightAction={
          mode === 'otp' ? (
            <span className="mr-3 text-[13px] font-bold text-teal bg-teal-light px-2.5 py-1 rounded-full">
              {step}/2
            </span>
          ) : null
        }
      />

      <div className="flex-1 p-5 flex flex-col gap-5">
        {/* Account type selector — ONLY two options: combined Donor & Recipient vs Blood Bank */}
        <div className="flex flex-col gap-2">
          <span className="text-[14px] font-semibold text-charcoal">Account type</span>
          <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Account type">
            <button
              type="button"
              role="radio"
              aria-checked={role === 'donor'}
              onClick={() => {
                setRole('donor');
                setErrors({});
              }}
              className={`min-h-[64px] p-3 rounded-[12px] border text-left transition-all cursor-pointer ${
                role === 'donor'
                  ? 'bg-teal-light border-teal text-charcoal shadow-sm'
                  : 'bg-surface border-borderSoft text-charcoal-muted hover:border-teal/50'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-[14px]">
                <Icon name="drop" size={16} className={role === 'donor' ? 'text-teal' : 'text-charcoal-subtle'} />
                <span>Donor & Recipient</span>
              </div>
              <p className="text-[12px] text-charcoal-subtle mt-1 leading-snug">
                Donate or request blood
              </p>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={role === 'bank'}
              onClick={() => {
                setRole('bank');
                setErrors({});
              }}
              className={`min-h-[64px] p-3 rounded-[12px] border text-left transition-all cursor-pointer ${
                role === 'bank'
                  ? 'bg-teal-light border-teal text-charcoal shadow-sm'
                  : 'bg-surface border-borderSoft text-charcoal-muted hover:border-teal/50'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-[14px]">
                <Icon name="verified" size={16} className={role === 'bank' ? 'text-teal' : 'text-charcoal-subtle'} />
                <span>Blood Bank</span>
              </div>
              <p className="text-[12px] text-charcoal-subtle mt-1 leading-snug">
                Manage stock & requests
              </p>
            </button>
          </div>
        </div>

        {/* Mode toggle */}
        <div
          className="grid grid-cols-2 bg-surface p-1 rounded-[12px] border border-borderSoft"
          role="tablist"
          aria-label="Registration method"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'otp'}
            onClick={() => {
              setMode('otp');
              setErrors({});
            }}
            className={`min-h-[44px] rounded-[9px] text-[14px] font-semibold transition-colors cursor-pointer ${
              mode === 'otp' ? 'bg-teal text-white' : 'text-charcoal-muted hover:text-charcoal'
            }`}
          >
            Phone + OTP
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'email'}
            onClick={() => {
              setMode('email');
              setErrors({});
            }}
            className={`min-h-[44px] rounded-[9px] text-[14px] font-semibold transition-colors cursor-pointer ${
              mode === 'email' ? 'bg-teal text-white' : 'text-charcoal-muted hover:text-charcoal'
            }`}
          >
            Use email & password
          </button>
        </div>

        {mode === 'otp' ? (
          <form onSubmit={handleOtpSubmit} className="flex flex-col gap-4" noValidate>
            <div className="flex items-center justify-between">
              <p className="text-[14px] text-charcoal-muted">
                Quick phone signup for emergencies
              </p>
              <DemoBadge label="Demo OTP" />
            </div>

            <Field
              id="reg-name"
              label={role === 'bank' ? 'Blood bank name' : 'Full name'}
              icon={role === 'bank' ? 'verified' : 'profile'}
              placeholder={role === 'bank' ? 'e.g. Civil Hospital Blood Centre' : 'e.g. Rushi Patil'}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              error={errors.fullName}
            />

            <div className="flex flex-col gap-1.5">
              <label htmlFor="reg-phone" className="text-[14px] font-semibold text-charcoal">
                Phone number
              </label>
              <div className="flex gap-2">
                <div className="min-w-[66px] min-h-[48px] bg-surface border border-borderSoft rounded-[10px] flex items-center justify-center text-[15px] font-semibold text-charcoal">
                  +91
                </div>
                <input
                  id="reg-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className={`flex-1 min-h-[48px] px-4 bg-surface border rounded-[10px] text-[16px] text-charcoal outline-none ${
                    errors.phone
                      ? 'border-coral'
                      : 'border-borderSoft focus:border-teal focus:ring-2 focus:ring-teal/15'
                  }`}
                />
              </div>
              {errors.phone && (
                <p role="alert" className="text-[13px] font-medium text-coral-dark">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* 4-box OTP */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold text-charcoal">
                  4-digit OTP (any 4 digits for demo)
                </span>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="text-[14px] font-semibold text-teal hover:underline cursor-pointer"
                >
                  {otpSent ? 'Resend OTP' : 'Send OTP'}
                </button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={`OTP digit ${idx + 1}`}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className={`h-14 text-center text-[22px] font-bold rounded-[10px] bg-surface border text-charcoal outline-none ${
                      errors.otp
                        ? 'border-coral'
                        : 'border-borderSoft focus:border-teal focus:ring-2 focus:ring-teal/20'
                    }`}
                  />
                ))}
              </div>
              {errors.otp && (
                <p role="alert" className="text-[13px] font-medium text-coral-dark">
                  {errors.otp}
                </p>
              )}
            </div>

            {/* Blood group chips (for combined Donor & Recipient accounts) */}
            {role !== 'bank' && (
              <div className="flex flex-col gap-2">
                <span className="text-[14px] font-semibold text-charcoal">Blood group</span>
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
              </div>
            )}

            {/* City/area */}
            <Field
              id="reg-city"
              label="City / area"
              icon="pin"
              placeholder="e.g. Phagwara, Punjab"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              error={errors.city}
            />

            <Button type="submit" variant="primary" size="lg" fullWidth className="mt-2">
              Verify and continue
            </Button>
          </form>
        ) : (
          <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4" noValidate>
            <p className="text-[14px] text-charcoal-muted">
              Uses your live Every Drop Counts backend account API.
            </p>

            <Field
              id="email-name"
              label={role === 'bank' ? 'Blood bank name' : 'Full name'}
              icon={role === 'bank' ? 'verified' : 'profile'}
              placeholder={role === 'bank' ? 'e.g. Civil Hospital Blood Centre' : 'Rushi Patil'}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              error={errors.fullName}
            />
            <Field
              id="email-addr"
              label="Email address"
              type="email"
              icon="mail"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <Field
              id="email-pass"
              label="Password"
              type="password"
              icon="lock"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />

            <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting} className="mt-2">
              {submitting
                ? 'Creating account...'
                : role === 'bank'
                ? 'Create Blood Bank account'
                : 'Create account'}
            </Button>
          </form>
        )}

        <p className="text-center text-[15px] text-charcoal-muted mt-1 pb-4">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-teal hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </AppShell>
  );
};

export default Register;
