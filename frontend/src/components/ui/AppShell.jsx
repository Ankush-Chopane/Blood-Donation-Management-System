import React from 'react';
import TabBar from './TabBar';

/**
 * Mobile-first container (designed at 390x844, centered up to 430px on desktop).
 * Ensures the persistent 5-tab bar sits cleanly at the bottom of every main screen.
 */
const AppShell = ({ children, showTabBar = true, className = '' }) => {
  return (
    <div className="min-h-screen w-full bg-[#040B14] flex justify-center">
      <div
        className={`relative w-full max-w-[430px] min-h-screen bg-canvas flex flex-col md:shadow-[0_0_40px_rgba(22,34,42,0.12)] ${
          showTabBar ? 'pb-tabbar' : ''
        } ${className}`}
      >
        {children}
        {showTabBar && <TabBar />}
      </div>
    </div>
  );
};

export default AppShell;
