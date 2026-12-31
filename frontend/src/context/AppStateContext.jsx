import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEMO_CAMPS,
  DEMO_NOTIFICATIONS,
  DEMO_REQUESTS,
} from '../mocks/appData';

const STORAGE_KEY = 'edc_app_state_v1';

const defaultState = {
  language: 'en',
  demoUser: null, // { name, phone, bloodGroup, city, isDemo: true }
  savedBankIds: ['bank-lpu-care'],
  searchFilters: {
    bloodGroup: 'O+',
    units: 2,
    location: 'Phagwara',
    urgency: 'now',
  },
  requests: DEMO_REQUESTS,
  notifications: DEMO_NOTIFICATIONS,
  registeredCampIds: [],
  donorPrefs: {
    available: true,
    remindersEnabled: true,
    reminderDays: 90,
    bloodGroup: 'O+',
    city: 'Phagwara',
  },
  latestSOSId: DEMO_REQUESTS[0]?.id || null,
};

const loadInitialState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      searchFilters: { ...defaultState.searchFilters, ...(parsed.searchFilters || {}) },
      donorPrefs: { ...defaultState.donorPrefs, ...(parsed.donorPrefs || {}) },
    };
  } catch {
    return defaultState;
  }
};

const AppStateContext = createContext(null);

export const AppStateProvider = ({ children }) => {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const setLanguage = (language) => {
    setState((prev) => ({ ...prev, language }));
  };

  const setDemoUser = (demoUser) => {
    setState((prev) => ({
      ...prev,
      demoUser,
      donorPrefs: demoUser
        ? {
            ...prev.donorPrefs,
            bloodGroup: demoUser.bloodGroup || prev.donorPrefs.bloodGroup,
            city: demoUser.city || prev.donorPrefs.city,
          }
        : prev.donorPrefs,
    }));
  };

  const clearDemoUser = () => {
    setState((prev) => ({ ...prev, demoUser: null }));
  };

  const updateSearchFilters = (patch) => {
    setState((prev) => ({
      ...prev,
      searchFilters: { ...prev.searchFilters, ...patch },
    }));
  };

  const toggleSavedBank = (bankId) => {
    setState((prev) => {
      const exists = prev.savedBankIds.includes(bankId);
      return {
        ...prev,
        savedBankIds: exists
          ? prev.savedBankIds.filter((id) => id !== bankId)
          : [...prev.savedBankIds, bankId],
      };
    });
  };

  const toggleCampRegistration = (campId) => {
    setState((prev) => {
      const exists = prev.registeredCampIds.includes(campId);
      return {
        ...prev,
        registeredCampIds: exists
          ? prev.registeredCampIds.filter((id) => id !== campId)
          : [...prev.registeredCampIds, campId],
      };
    });
  };

  const updateDonorPrefs = (patch) => {
    setState((prev) => ({
      ...prev,
      donorPrefs: { ...prev.donorPrefs, ...patch },
    }));
  };

  const addRequest = (payload) => {
    const id = `REQ-${Math.floor(4100 + Math.random() * 890)}`;
    const nowLabel = 'Just now';
    const newReq = {
      id,
      patientName: payload.patientName || 'Patient',
      bloodGroup: payload.bloodGroup,
      units: Number(payload.units) || 1,
      hospital: payload.hospital,
      city: payload.city || 'Phagwara',
      contactPhone: payload.contactPhone,
      urgency: payload.urgency || (payload.isSOS ? 'now' : 'today'),
      status: 'Open',
      isSOS: Boolean(payload.isSOS),
      createdAt: nowLabel,
      responsesCount: payload.isSOS ? 3 : 0,
      timeline: payload.isSOS
        ? [
            { label: 'SOS raised', time: nowLabel, done: true },
            { label: 'Alert broadcast to nearby verified donors & banks', time: nowLabel, done: true },
            { label: 'Waiting for confirmations', time: 'Live', done: false },
          ]
        : [
            { label: 'Request submitted', time: nowLabel, done: true },
            { label: 'Sent to selected blood bank', time: nowLabel, done: true },
            { label: 'Waiting for bank confirmation', time: 'Pending', done: false },
          ],
      isMock: payload.isMock ?? true,
    };

    const newNotif = {
      id: `notif-${Date.now()}`,
      title: payload.isSOS
        ? `SOS broadcast sent for ${newReq.bloodGroup}`
        : `Request ${id} submitted`,
      body: payload.isSOS
        ? `${newReq.units} unit(s) requested at ${newReq.hospital}. Monitoring live replies.`
        : `${newReq.units} unit(s) of ${newReq.bloodGroup} requested at ${newReq.hospital}.`,
      time: 'Just now',
      type: payload.isSOS ? 'sos' : 'status',
      read: false,
      link: payload.isSOS ? '/sos/responses' : '/profile/requests',
    };

    setState((prev) => ({
      ...prev,
      requests: [newReq, ...prev.requests],
      notifications: [newNotif, ...prev.notifications],
      latestSOSId: payload.isSOS ? id : prev.latestSOSId,
    }));

    return newReq;
  };

  const updateRequestStatus = (reqId, status) => {
    setState((prev) => ({
      ...prev,
      requests: prev.requests.map((r) => (r.id === reqId ? { ...r, status } : r)),
    }));
  };

  const markNotificationRead = (notifId) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === notifId ? { ...n, read: true } : n
      ),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const unreadCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  );

  const camps = useMemo(
    () =>
      DEMO_CAMPS.map((camp) => ({
        ...camp,
        registered: state.registeredCampIds.includes(camp.id),
      })),
    [state.registeredCampIds]
  );

  const value = {
    ...state,
    camps,
    unreadCount,
    setLanguage,
    setDemoUser,
    clearDemoUser,
    updateSearchFilters,
    toggleSavedBank,
    toggleCampRegistration,
    updateDonorPrefs,
    addRequest,
    updateRequestStatus,
    markNotificationRead,
    markAllNotificationsRead,
  };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
};
