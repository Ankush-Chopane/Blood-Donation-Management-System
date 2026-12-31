import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from './Icon';

const TopBar = ({
  title,
  onMenu,
  showBack = false,
  backTo,
  rightAction,
  breadcrumb, // e.g. [{ label: 'Find blood', to: '/find' }, { label: 'Results' }]
  className = '',
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backTo) navigate(backTo);
    else navigate(-1);
  };

  return (
    <header
      className={`sticky top-0 z-30 bg-surface/95 backdrop-blur border-b border-borderSoft ${className}`}
    >
      <div className="flex items-center justify-between min-h-[58px] px-2 gap-2">
        <div className="flex items-center min-w-0 flex-1">
          {onMenu ? (
            <button
              type="button"
              onClick={onMenu}
              aria-label="Open menu"
              className="w-12 h-12 shrink-0 flex items-center justify-center rounded-full text-charcoal hover:bg-canvas cursor-pointer"
            >
              <Icon name="menu" size={22} />
            </button>
          ) : showBack ? (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="w-12 h-12 shrink-0 flex items-center justify-center rounded-full text-charcoal hover:bg-canvas cursor-pointer"
            >
              <Icon name="back" size={24} />
            </button>
          ) : (
            <div className="w-2 shrink-0" />
          )}

          <h1 className="text-[18px] font-bold text-charcoal truncate leading-tight">
            {title}
          </h1>
        </div>

        <div className="flex items-center shrink-0">{rightAction}</div>
      </div>

      {breadcrumb && breadcrumb.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className="px-4 pb-2.5 flex items-center gap-1 text-[13px] text-charcoal-subtle overflow-x-auto"
        >
          {breadcrumb.map((item, idx) => {
            const isLast = idx === breadcrumb.length - 1;
            return (
              <React.Fragment key={item.label}>
                {idx > 0 && <Icon name="forward" size={14} className="shrink-0 opacity-60" />}
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className="font-medium text-teal hover:underline whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-charcoal whitespace-nowrap">
                    {item.label}
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default TopBar;
