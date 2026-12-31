import React from 'react';
import {
  FiHome,
  FiSearch,
  FiUser,
  FiChevronLeft,
  FiChevronRight,
  FiMenu,
  FiBell,
  FiDroplet,
  FiMapPin,
  FiPhone,
  FiSliders,
  FiHeart,
  FiCalendar,
  FiShield,
  FiSettings,
  FiX,
  FiMap,
  FiPlus,
  FiMinus,
  FiEdit2,
  FiAlertTriangle,
  FiNavigation,
  FiClock,
  FiCheck,
  FiCheckCircle,
  FiHelpCircle,
  FiLogOut,
  FiGlobe,
  FiFileText,
  FiRefreshCw,
  FiCrosshair,
  FiInfo,
  FiLock,
  FiMail,
  FiArrowRight,
  FiShare2,
  FiAward,
} from 'react-icons/fi';

const ICONS = {
  home: FiHome,
  search: FiSearch,
  profile: FiUser,
  back: FiChevronLeft,
  forward: FiChevronRight,
  menu: FiMenu,
  bell: FiBell,
  drop: FiDroplet,
  pin: FiMapPin,
  call: FiPhone,
  filter: FiSliders,
  heart: FiHeart,
  calendar: FiCalendar,
  verified: FiShield,
  settings: FiSettings,
  close: FiX,
  map: FiMap,
  plus: FiPlus,
  minus: FiMinus,
  edit: FiEdit2,
  sos: FiAlertTriangle,
  directions: FiNavigation,
  clock: FiClock,
  check: FiCheck,
  checkCircle: FiCheckCircle,
  help: FiHelpCircle,
  logout: FiLogOut,
  globe: FiGlobe,
  file: FiFileText,
  refresh: FiRefreshCw,
  locate: FiCrosshair,
  info: FiInfo,
  lock: FiLock,
  mail: FiMail,
  arrowRight: FiArrowRight,
  share: FiShare2,
  award: FiAward,
};

/**
 * Single consistent line-icon wrapper (Feather Icons, 2px stroke, rounded caps/joins).
 */
const Icon = ({ name, size = 20, strokeWidth = 2, className = '', filled = false, ...rest }) => {
  const Component = ICONS[name] || FiInfo;
  return (
    <Component
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      aria-hidden="true"
      {...rest}
    />
  );
};

export default Icon;
