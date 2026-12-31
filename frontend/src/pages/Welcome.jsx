import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';
import { LANGUAGES } from '../mocks/appData';
import AppShell from '../components/ui/AppShell';
import Button from '../components/ui/Button';
import Icon from '../components/ui/Icon';

const Welcome = () => {
  const navigate = useNavigate();
  const { language, setLanguage } = useAppState();

  return (
    <AppShell showTabBar={false} className="bg-surface">
      <div className="flex-1 flex flex-col justify-between px-6 pt-8 pb-8">
        {/* Top bar with logo + language picker */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-[12px] bg-teal text-white flex items-center justify-center shadow-sm">
              <Icon name="drop" size={22} filled />
            </div>
            <div>
              <p className="text-[16px] font-extrabold text-charcoal leading-tight">
                Every Drop Counts
              </p>
              <p className="text-[12px] text-charcoal-subtle">Punjab · India</p>
            </div>
          </div>

          <div className="relative flex items-center">
            <Icon
              name="globe"
              size={16}
              className="text-charcoal-muted absolute left-2.5 pointer-events-none"
            />
            <select
              aria-label="Select language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="min-h-[40px] pl-8 pr-3 rounded-[10px] border border-borderSoft bg-canvas text-[14px] font-medium text-charcoal outline-none focus:border-teal"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Illustration + hero copy */}
        <div className="my-8 flex flex-col items-center text-center">
          <div className="w-full max-w-[280px] aspect-[4/3] rounded-[20px] bg-teal-soft border border-teal/15 flex items-center justify-center p-5 mb-7">
            <svg
              viewBox="0 0 260 190"
              className="w-full h-full"
              role="img"
              aria-label="Illustration connecting verified blood donors and nearby hospitals"
            >
              <circle cx="130" cy="95" r="72" fill="#2E1622" />
              <circle cx="130" cy="95" r="52" fill="#111A29" stroke="#EF233C" strokeWidth="2" strokeDasharray="6 6" />
              {/* Center blood drop */}
              <path
                d="M130 50 C130 50 98 86 98 108 A32 32 0 0 0 162 108 C162 86 130 50 130 50Z"
                fill="#EF233C"
              />
              <path
                d="M118 112 A14 14 0 0 0 132 126"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Left donor node */}
              <circle cx="48" cy="68" r="20" fill="#111A29" stroke="#EF233C" strokeWidth="2.5" />
              <path d="M40 68 L45 73 L56 62" fill="none" stroke="#EF233C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              {/* Right bank node */}
              <circle cx="212" cy="68" r="20" fill="#111A29" stroke="#E8F0F8" strokeWidth="2.5" />
              <path d="M212 60 V76 M204 68 H220" stroke="#E8F0F8" strokeWidth="2.5" strokeLinecap="round" />
              {/* Bottom SOS pulse node */}
              <circle cx="198" cy="144" r="18" fill="#F4663B" />
              <path d="M198 136 V146 M198 151 V152" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              {/* Connecting lines */}
              <line x1="68" y1="76" x2="96" y2="90" stroke="#EF233C" strokeWidth="2" />
              <line x1="192" y1="76" x2="164" y2="90" stroke="#E8F0F8" strokeWidth="2" />
              <line x1="181" y1="138" x2="156" y2="124" stroke="#F4663B" strokeWidth="2" strokeDasharray="4 4" />
            </svg>
          </div>

          <h1 className="text-[28px] font-extrabold text-charcoal leading-tight tracking-tight">
            Find blood fast.
            <br />
            <span className="text-teal">Save a life nearby.</span>
          </h1>
          <p className="text-[16px] text-charcoal-muted leading-relaxed mt-3 max-w-[320px]">
            Check live blood availability, broadcast an emergency SOS, and connect with verified donors—all in one app.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-teal-dark bg-teal-light px-3 py-1.5 rounded-full">
              <Icon name="verified" size={14} />
              Verified banks & donors
            </span>
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-charcoal bg-canvas px-3 py-1.5 rounded-full border border-borderSoft">
              <Icon name="clock" size={14} />
              3 taps to match
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/register')}>
            Register
          </Button>
          <Button variant="secondary" size="lg" fullWidth onClick={() => navigate('/login')}>
            Log in
          </Button>
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="min-h-[44px] text-[15px] font-semibold text-charcoal-muted hover:text-teal transition-colors cursor-pointer"
          >
            Continue as guest to explore →
          </button>
        </div>
      </div>
    </AppShell>
  );
};

export default Welcome;
