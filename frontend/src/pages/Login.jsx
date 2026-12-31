import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { useAppState } from '../context/AppStateContext';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Field from '../components/ui/Field';
import Button from '../components/ui/Button';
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

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { setDemoUser } = useAppState();

  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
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
      setErrors({ identifier: 'Enter a valid 10-digit mobile number' });
      return;
    }
    setErrors({});
    setOtpSent(true);
    toast.success('Demo OTP sent — enter any 4 digits');
    otpRefs.current[0]?.focus();
  };

  const handleGoogleContinue = () => {
    setDemoUser({
      name: 'Rushi Patil',
      phone: '9876543210',
      bloodGroup: 'O+',
      city: 'Phagwara',
      isDemo: true,
    });
    toast.success('Signed in with Google (demo)');
    navigate('/home');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!trimmed) {
      setErrors({ identifier: 'Enter your 10-digit phone number or email' });
      return;
    }

    if (isEmailMode) {
      const next = {};
      if (!trimmed.includes('@')) next.identifier = 'Enter a valid email address';
      if (!password) next.password = 'Enter your password';
      if (Object.keys(next).length > 0) {
        setErrors(next);
        return;
      }

      setErrors({});
      setSubmitting(true);
      const result = await login(trimmed, password);
      setSubmitting(false);

      if (result.success) {
        toast.success('Logged in successfully');
        navigate('/home');
      } else {
        toast.error(result.error || 'Login failed');
      }
      return;
    }

    // Phone + Demo OTP mode
    const next = {};
    if (phoneDigits.length !== 10) next.identifier = 'Enter a valid 10-digit phone number';
    if (otp.join('').length !== 4) next.otp = 'Enter any 4-digit demo OTP';
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setDemoUser({
      name: 'Rushi Patil',
      phone: phoneDigits,
      bloodGroup: 'O+',
      city: 'Phagwara',
      isDemo: true,
    });
    toast.success('Signed in (demo OTP)');
    navigate('/home');
  };

  return (
    <AppShell showTabBar={false} className="bg-canvas">
      <TopBar title="Log in" showBack backTo="/" />

      <div className="flex-1 p-5 flex flex-col gap-5">
        <div>
          <h2 className="text-[24px] font-extrabold text-charcoal">Welcome back</h2>
          <p className="text-[15px] text-charcoal-muted mt-1">
            Use your phone number, email, or Google to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <Field
            id="login-identifier"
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
                ? 'Phone uses a 4-digit demo OTP · Email uses your backend password'
                : undefined
            }
          />

          {/* Automatically shows OTP inputs when user types a phone number */}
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

          {/* Automatically shows Password input when user types an email */}
          {isEmailMode && (
            <>
              <Field
                id="login-password"
                label="Password"
                type="password"
                icon="lock"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
              />
              <div className="flex justify-end -mt-1">
                <Link
                  to="/forgot-password"
                  className="text-[14px] font-semibold text-teal hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
            </>
          )}

          <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting} className="mt-1">
            {submitting
              ? 'Signing in...'
              : isEmailMode
              ? 'Log in with email'
              : isPhoneMode
              ? 'Verify & log in'
              : 'Continue'}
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

        <p className="text-center text-[15px] text-charcoal-muted mt-auto pb-4">
          New to Every Drop Counts?{' '}
          <Link to="/register" className="font-bold text-teal hover:underline">
            Register
          </Link>
        </p>
      </div>
    </AppShell>
  );
};

export default Login;
