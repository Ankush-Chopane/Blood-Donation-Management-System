import React from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { useAppState } from '../context/AppStateContext';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Icon from '../components/ui/Icon';
import { VerifiedBadge } from '../components/ui/StateViews';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { demoUser, clearDemoUser, requests, unreadCount, donorPrefs } = useAppState();

  const name = user?.name || demoUser?.name || 'Rushi Patil';
  const sub =
    user?.email || (demoUser?.phone ? `+91 ${demoUser.phone}` : 'LPU, Phagwara · Demo');
  const bloodGroup = demoUser?.bloodGroup || donorPrefs.bloodGroup || 'O+';

  const openCount = requests.filter((r) => r.status === 'Open').length;

  const menuItems = [
    {
      label: 'My requests',
      sub: openCount ? `${openCount} Open request(s)` : 'Track status timeline',
      icon: 'file',
      to: '/profile/requests',
      badge: openCount || null,
    },
    {
      label: 'My details',
      sub: 'Name, phone, blood group & city',
      icon: 'profile',
      to: '/profile/details',
    },
    {
      label: 'Notifications',
      sub: unreadCount ? `${unreadCount} unread` : 'All caught up',
      icon: 'bell',
      to: '/profile/notifications',
      badge: unreadCount || null,
    },
    {
      label: 'Help centre',
      sub: 'FAQs & emergency tips',
      icon: 'help',
      to: '/help',
    },
    {
      label: 'Verification & about',
      sub: 'Verified donor info & how we verify banks',
      icon: 'verified',
      to: '/verification',
    },
  ];

  const handleLogout = () => {
    logout();
    clearDemoUser();
    toast.success('Logged out');
    navigate('/');
  };

  return (
    <AppShell>
      <TopBar title="Profile" />

      <div className="p-4 flex flex-col gap-4">
        {/* User summary card */}
        <Card className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-full bg-teal text-white text-[20px] font-extrabold flex items-center justify-center shrink-0">
            {name
              .split(' ')
              .slice(0, 2)
              .map((p) => p[0])
              .join('')
              .toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-[18px] font-extrabold text-charcoal truncate">{name}</h2>
              <VerifiedBadge label={bloodGroup} compact />
            </div>
            <p className="text-[14px] text-charcoal-subtle truncate">{sub}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/profile/details')}
            aria-label="Edit profile"
            className="w-11 h-11 rounded-full flex items-center justify-center text-teal hover:bg-teal-soft cursor-pointer"
          >
            <Icon name="edit" size={19} />
          </button>
        </Card>

        {/* Menu list */}
        <Card padding="p-0" className="overflow-hidden divide-y divide-borderSoft/70">
          {menuItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.to)}
              className="w-full min-h-[64px] px-4 py-3 flex items-center gap-3.5 text-left hover:bg-teal-soft/50 transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 rounded-[10px] bg-teal-light text-teal-dark flex items-center justify-center shrink-0">
                <Icon name={item.icon} size={19} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[16px] font-semibold text-charcoal">{item.label}</p>
                <p className="text-[13px] text-charcoal-subtle truncate">{item.sub}</p>
              </div>
              {item.badge && (
                <span className="min-w-[24px] h-6 px-1.5 rounded-full bg-coral text-white text-[12px] font-bold flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              <Icon name="forward" size={19} className="text-charcoal-subtle shrink-0" />
            </button>
          ))}
        </Card>

        {/* Optional staff/bank dashboard link */}
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="w-full min-h-[50px] px-4 rounded-[12px] bg-surface border border-borderSoft text-[15px] font-semibold text-charcoal-muted flex items-center justify-between hover:border-teal/40 cursor-pointer"
        >
          <span>Open Staff / Bank Dashboard</span>
          <Icon name="forward" size={18} />
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full min-h-[50px] px-4 rounded-[12px] bg-coral-light text-coral-dark text-[16px] font-semibold flex items-center justify-center gap-2 hover:bg-coral/15 cursor-pointer"
        >
          <Icon name="logout" size={18} />
          Log out
        </button>
      </div>
    </AppShell>
  );
};

export default Profile;
