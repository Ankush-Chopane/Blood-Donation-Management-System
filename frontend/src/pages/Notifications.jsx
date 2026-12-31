import React from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAppState } from '../context/AppStateContext';
import AppShell from '../components/ui/AppShell';
import TopBar from '../components/ui/TopBar';
import Card from '../components/ui/Card';
import Icon from '../components/ui/Icon';
import { EmptyState } from '../components/ui/StateViews';

const Notifications = () => {
  const navigate = useNavigate();
  const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead } =
    useAppState();

  const handleOpen = (n) => {
    markNotificationRead(n.id);
    if (n.link) navigate(n.link);
  };

  const handleMarkAll = () => {
    markAllNotificationsRead();
    toast.success('All notifications marked read');
  };

  return (
    <AppShell>
      <TopBar
        title="Notifications"
        showBack
        backTo="/profile"
        breadcrumb={[
          { label: 'Profile', to: '/profile' },
          { label: 'Notifications' },
        ]}
        rightAction={
          unreadCount > 0 ? (
            <button
              type="button"
              onClick={handleMarkAll}
              className="mr-3 text-[13px] font-bold text-teal hover:underline cursor-pointer"
            >
              Mark all read
            </button>
          ) : null
        }
      />

      <div className="p-4 flex flex-col gap-3">
        {notifications.length === 0 ? (
          <EmptyState
            icon="bell"
            title="No notifications yet"
            description="Alerts for SOS replies, request updates, and donation reminders will appear here."
          />
        ) : (
          notifications.map((n) => (
            <Card
              key={n.id}
              interactive
              onClick={() => handleOpen(n)}
              className={`flex items-start gap-3 ${
                !n.read ? 'border-teal/40 bg-teal-soft/35' : ''
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  n.type === 'sos'
                    ? 'bg-coral-light text-coral'
                    : n.type === 'reminder'
                    ? 'bg-amber-light text-[#8A5A00]'
                    : 'bg-teal-light text-teal-dark'
                }`}
              >
                <Icon
                  name={
                    n.type === 'sos' ? 'sos' : n.type === 'reminder' ? 'calendar' : 'bell'
                  }
                  size={18}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[15px] font-bold text-charcoal leading-snug">{n.title}</p>
                  <span className="text-[12px] text-charcoal-subtle whitespace-nowrap">
                    {n.time}
                  </span>
                </div>
                <p className="text-[14px] text-charcoal-muted mt-0.5 leading-snug">{n.body}</p>
              </div>
              {!n.read && (
                <span className="w-2.5 h-2.5 rounded-full bg-coral shrink-0 mt-1.5" />
              )}
            </Card>
          ))
        )}
      </div>
    </AppShell>
  );
};

export default Notifications;
