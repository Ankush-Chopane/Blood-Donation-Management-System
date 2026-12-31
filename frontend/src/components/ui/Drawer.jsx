import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useAppState } from '../../context/AppStateContext';
import Icon from './Icon';
import toast from 'react-hot-toast';

const DRAWER_LINKS = [
  { label: 'Account', icon: 'profile', to: '/profile/details' },
  { label: 'Help centre', icon: 'help', to: '/help' },
  { label: 'Verification & about', icon: 'verified', to: '/verification' },
  { label: 'Settings', icon: 'settings', to: '/profile' },
];

const Drawer = ({ open, onClose }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { demoUser, clearDemoUser } = useAppState();

  if (!open) return null;

  const displayName = user?.name || demoUser?.name || 'Rushi Patil';
  const displaySub =
    user?.email || (demoUser?.phone ? `+91 ${demoUser.phone} · Demo` : 'Guest preview');

  const handleGo = (to) => {
    onClose();
    navigate(to);
  };

  const handleLogout = () => {
    logout();
    clearDemoUser();
    onClose();
    toast.success('Signed out');
    navigate('/');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="App menu"
    >
      <div
        className="fixed inset-0 bg-charcoal/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-[430px] h-full pointer-events-none flex">
        <aside className="pointer-events-auto w-[300px] max-w-[82vw] h-full bg-surface shadow-2xl flex flex-col">
          <div className="p-5 bg-teal text-white flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center mb-3">
                <Icon name="drop" size={22} className="text-white" />
              </div>
              <p className="text-[17px] font-bold truncate">{displayName}</p>
              <p className="text-[13px] text-white/85 truncate">{displaySub}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/15 cursor-pointer"
            >
              <Icon name="close" size={22} />
            </button>
          </div>

          <div className="flex-1 py-2 overflow-y-auto">
            {DRAWER_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleGo(item.to)}
                className="w-full min-h-[54px] px-5 flex items-center gap-3.5 text-left text-[16px] font-medium text-charcoal hover:bg-teal-soft transition-colors cursor-pointer"
              >
                <Icon name={item.icon} size={20} className="text-teal shrink-0" />
                <span className="flex-1">{item.label}</span>
                <Icon name="forward" size={18} className="text-charcoal-subtle" />
              </button>
            ))}

            <div className="mx-5 my-3 border-t border-borderSoft" />

            <button
              type="button"
              onClick={() => handleGo('/dashboard')}
              className="w-full min-h-[50px] px-5 flex items-center gap-3.5 text-left text-[15px] font-medium text-charcoal-muted hover:bg-canvas transition-colors cursor-pointer"
            >
              <Icon name="file" size={19} className="text-charcoal-subtle shrink-0" />
              <span className="flex-1">Staff / Bank Dashboard</span>
              <Icon name="forward" size={18} className="text-charcoal-subtle" />
            </button>
          </div>

          <div className="p-4 border-t border-borderSoft safe-bottom">
            <button
              type="button"
              onClick={handleLogout}
              className="w-full min-h-[48px] px-4 rounded-[10px] flex items-center justify-center gap-2 text-[16px] font-semibold text-coral-dark bg-coral-light hover:bg-coral/15 transition-colors cursor-pointer"
            >
              <Icon name="logout" size={18} />
              Log out
            </button>
            <p className="text-center text-[12px] text-charcoal-subtle mt-3">
              Every Drop Counts · Demo build
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Drawer;
