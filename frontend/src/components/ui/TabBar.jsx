import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from './Icon';

const TAB_ITEMS = [
  { key: 'home', label: 'Home', to: '/home', icon: 'home', match: ['/home'] },
  { key: 'find', label: 'Find', to: '/find', icon: 'search', match: ['/find'] },
  { key: 'sos', label: 'SOS', to: '/sos', icon: 'sos', match: ['/sos'], isCenter: true },
  { key: 'donate', label: 'Donate', to: '/donate', icon: 'drop', match: ['/donate'] },
  { key: 'profile', label: 'Profile', to: '/profile', icon: 'profile', match: ['/profile'] },
];

const TabBar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isActive = (item) =>
    item.match.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-surface border-t border-borderSoft shadow-tabbar z-40 safe-bottom"
    >
      <div className="grid grid-cols-5 items-end h-[68px] px-1">
        {TAB_ITEMS.map((item) => {
          const active = isActive(item);

          if (item.isCenter) {
            return (
              <div key={item.key} className="flex flex-col items-center justify-end pb-1.5">
                <button
                  type="button"
                  onClick={() => navigate(item.to)}
                  aria-label="Raise Emergency SOS"
                  className="-mt-6 w-14 h-14 rounded-full bg-coral text-white flex flex-col items-center justify-center shadow-sos border-4 border-surface hover:bg-coral-dark active:scale-95 transition-all cursor-pointer"
                >
                  <Icon name="sos" size={22} />
                </button>
                <span className="text-[12px] font-bold text-coral mt-0.5 leading-none">
                  {item.label}
                </span>
              </div>
            );
          }

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => navigate(item.to)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-h-[56px] gap-1 transition-colors cursor-pointer ${
                active ? 'text-teal' : 'text-charcoal-subtle hover:text-charcoal'
              }`}
            >
              <Icon name={item.icon} size={22} strokeWidth={active ? 2.4 : 2} />
              <span className={`text-[12px] leading-none ${active ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default TabBar;
