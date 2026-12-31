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

  const [mode, setMode] = useState('otp'); // 'otp' | 'email'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpSent, setOtpSent] = useState(false);
  const otpRefs = useRef([]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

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
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setErrors({ phone: 'Enter a valid 10-digit mobile number' });
      return;
    }
    setErrors({});
    setOtpSent(true);
    toast.success('Demo OTP sent — enter any 4 digits');
    otpRefs.current[0]?.focus();
  };

  const handleOtpLogin = (e) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    const code = otp.join('');
    const next = {};
    if (cleaned.length !== 10) next.phone = 'Enter a valid 10-digit phone number';
    if (code.length !== 4) next.otp = 'Enter any 4-digit demo OTP';
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setDemoUser({
      name: 'Rushi Patil',
      phone: cleaned,
      bloodGroup: 'O+',
      city: 'Phagwara',
      isDemo: true,
    });
    toast.success('Signed in (demo OTP)');
    navigate('/home');
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    const next = {};
    if (!email.includes('@')) next.email = 'Enter a valid email address';
    if (!password) next.password = 'Enter your password';
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const result = await login(email.trim(), password);
    setSubmitting(false);

    if (result.success) {
      toast.success('Logged in successfully');
      navigate('/home');
    } else {
      toast.error(result.error || 'Login failed');
    }
  };

  return (
    <AppShell showTabBar={false} className="bg-canvas">
      <TopBar title="Log in" showBack backTo="/" />

      <div className="flex-1 p-5 flex flex-col gap-5">
        <div>
          <h2 className="text-[24px] font-extrabold text-charcoal">Welcome back</h2>
          <p className="text-[15px] text-charcoal-muted mt-1">
            Sign in to track requests, raise SOS alerts, or manage donor reminders.
          </p>
        </div>

        {/* Method toggle */}
        <div
          className="grid grid-cols-2 bg-surface p-1 rounded-[12px] border border-borderSoft"
          role="tablist"
          aria-label="Login method"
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
          <form onSubmit={handleOtpLogin} className="flex flex-col gap-4" noValidate>
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-charcoal-muted">Simulated local login</span>
              <DemoBadge label="Demo OTP" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-phone" className="text-[14px] font-semibold text-charcoal">
                Phone number
              </label>
              <div className="flex gap-2">
                <div className="min-w-[66px] min-h-[48px] bg-surface border border-borderSoft rounded-[10px] flex items-center justify-center text-[15px] font-semibold text-charcoal">
                  +91
                </div>
                <input
                  id="login-phone"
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

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold text-charcoal">
                  4-digit OTP (any 4 digits)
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

            <Button type="submit" variant="primary" size="lg" fullWidth className="mt-2">
              Verify & log in
            </Button>
          </form>
        ) : (
          <form onSubmit={handleEmailLogin} className="flex flex-col gap-4" noValidate>
            <p className="text-[14px] text-charcoal-muted">
              Signs in with the live backend API (`/api/auth/login`).
            </p>
            <Field
              id="login-email"
              label="Email address"
              type="email"
              icon="mail"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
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
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-[14px] font-semibold text-teal hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
              {submitting ? 'Signing in...' : 'Log in'}
            </Button>
          </form>
        )}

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
