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
            Use your phone number or email to continue.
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
