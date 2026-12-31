import React from 'react';
import { useLocation } from 'react-router-dom';
import Loader from '../components/Loader';

/**
 * Clean mobile-first shell wrapper.
 * Legacy Dashboard (/dashboard) opts into data-legacy-dashboard so its existing
 * dark theme remains intact without leaking styles into Every Drop Counts screens.
 */
const MainLayout = ({ children }) => {
  const { pathname } = useLocation();
  const isLegacyDashboard = pathname.startsWith('/dashboard');

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Loader />
      <main
        id="main-content"
        data-legacy-dashboard={isLegacyDashboard ? 'true' : undefined}
        className="min-h-screen focus:outline-none"
        tabIndex="-1"
      >
        {children}
      </main>
    </>
  );
};

export default MainLayout;
