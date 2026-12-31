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

const GoogleMark = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

const Register = () => {
  const navigate = useNavigate();
  const { register: registerBackend } = useAuth();
  const { setDemoUser } = useAppState();

  const [role, setRole] = useState('donor'); // ONLY 2 options: 'donor' (Donor & Recipient) | 'bank' (Blood Bank)
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState(''); // Phone OR Email in one input
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [password, setPassword] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [city, setCity] = useState('Phagwara');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const otpRefs = useRef([]);

  const trimmed = identifier.trim();
  const isEmailMode = trimmed.includes('@') || /[a-zA-Z]/.test(trimmed);
  const phoneDigits = trimmed.replace(/\D/g, '');
  const isPhoneMode = trimmed.length > 0 && !isEmailMode;

  const handleOtpChange = (idx, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[idx] = digit;
    setOtp(next);
    if (digit && idx < 3) otpRefs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleSendOtp = () => {
    if (phoneDigits.length !== 10) {
      setErrors((prev) => ({ ...prev, identifier: 'Enter a valid 10-digit mobile number' }));
      return;
    }
    setErrors((prev) => ({ ...prev, identifier: undefined }));
    setOtpSent(true);
    toast.success('Demo OTP sent — enter any 4 digits');
    otpRefs.current[0]?.focus();
  };

  const handleGoogleContinue = () => {
    setDemoUser({
      name: fullName.trim() || (role === 'bank' ? 'Demo Blood Bank' : 'Rushi Patil'),
      phone: '9876543210',
      bloodGroup: role === 'bank' ? undefined : bloodGroup,
      city: city.trim() || 'Phagwara',
      accountType: role === 'bank' ? 'bank' : 'member',
      isDemo: true,
    });
    toast.success('Account ready with Google (demo)');
    navigate('/home');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName =
        role === 'bank' ? 'Please enter the blood bank name' : 'Please enter your full name';
    }
    if (!trimmed) {
      nextErrors.identifier = 'Enter your 10-digit phone number or email';
    }

    if (isEmailMode) {
      if (!trimmed.includes('@')) nextErrors.identifier = 'Enter a valid email address';
      if (password.length < 6) nextErrors.password = 'Password must be at least 6 characters';
      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }

      setErrors({});
      setSubmitting(true);
      const result = await registerBackend(
        fullName.trim(),
        trimmed,
        password,
        role
      );
      setSubmitting(false);

      if (result.success) {
        toast.success('Account created!');
        navigate('/home');
      } else {
        toast.error(result.error || 'Could not register. Please try again.');
      }
      return;
    }

    // Phone + Demo OTP mode
    if (trimmed && phoneDigits.length !== 10) {
      nextErrors.identifier = 'Enter a valid 10-digit phone number';
    }
    if (isPhoneMode && otp.join('').length !== 4) {
      nextErrors.otp = 'Enter any 4-digit demo OTP';
    }
    if (!city.trim()) nextErrors.city = 'Enter your city or area';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setDemoUser({
      name: fullName.trim(),
      phone: phoneDigits,
      bloodGroup: role === 'bank' ? undefined : bloodGroup,
      city: city.trim(),
      accountType: role === 'bank' ? 'bank' : 'member',
      isDemo: true,
    });
    toast.success('Account created (demo mode)');
    navigate('/home');
  };

  return (
    <AppShell showTabBar={false} className="bg-canvas">
      <TopBar
        title="Create account"
        showBack
        backTo="/"
        rightAction={
          <span className="mr-3 text-[13px] font-bold text-teal bg-teal-light px-2.5 py-1 rounded-full">
            1/2
          </span>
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
                <Icon
                  name="drop"
                  size={16}
                  className={role === 'donor' ? 'text-teal' : 'text-charcoal-subtle'}
                />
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
                <Icon
                  name="verified"
                  size={16}
                  className={role === 'bank' ? 'text-teal' : 'text-charcoal-subtle'}
                />
                <span>Blood Bank</span>
              </div>
              <p className="text-[12px] text-charcoal-subtle mt-1 leading-snug">
                Manage stock & requests
              </p>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <Field
            id="reg-name"
            label={role === 'bank' ? 'Blood bank name' : 'Full name'}
            icon={role === 'bank' ? 'verified' : 'profile'}
            placeholder={role === 'bank' ? 'e.g. Civil Hospital Blood Centre' : 'e.g. Rushi Patil'}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
          />

          <Field
            id="reg-identifier"
            label="Phone number or email"
            icon={isEmailMode ? 'mail' : 'call'}
            type={isEmailMode ? 'email' : 'text'}
            placeholder="9876543210 or you@example.com"
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (errors.identifier) setErrors((prev) => ({ ...prev, identifier: undefined }));
            }}
            error={errors.identifier}
            helper={
              !isPhoneMode && !isEmailMode
                ? 'Phone uses a 4-digit demo OTP · Email creates a live backend account'
                : undefined
            }
          />

          {/* Auto-show OTP when typing a phone number */}
          {isPhoneMode && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-semibold text-charcoal">4-digit OTP</span>
                  <DemoBadge label="Demo OTP" />
                </div>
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
          )}

          {/* Auto-show Password when typing an email */}
          {isEmailMode && (
            <Field
              id="reg-password"
              label="Password"
              type="password"
              icon="lock"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />
          )}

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
          {!isEmailMode && (
            <Field
              id="reg-city"
              label="City / area"
              icon="pin"
              placeholder="e.g. Phagwara, Punjab"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              error={errors.city}
            />
          )}

          <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting} className="mt-1">
            {submitting
              ? 'Creating account...'
              : role === 'bank'
              ? 'Create Blood Bank account'
              : isEmailMode
              ? 'Create account'
              : 'Verify and continue'}
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-borderSoft" />
          <span className="text-[13px] font-medium text-charcoal-subtle">or</span>
          <div className="flex-1 h-px bg-borderSoft" />
        </div>

        {/* Continue with Google */}
        <Button
          type="button"
          variant="outline"
          size="lg"
          fullWidth
          onClick={handleGoogleContinue}
          className="gap-3"
        >
          <GoogleMark />
          Continue with Google
        </Button>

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
