import React from 'react';

const Chip = ({
  children,
  active = false,
  tone = 'teal', // 'teal' | 'coral' | 'amber'
  onClick,
  className = '',
  type = 'button',
  ...rest
}) => {
  const activeStyles = {
    teal: 'bg-teal text-white border-teal shadow-sm',
    coral: 'bg-coral text-white border-coral shadow-sm',
    amber: 'bg-amber text-charcoal border-amber font-semibold',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 rounded-[10px] border text-[15px] font-semibold transition-all duration-150 cursor-pointer ${
        active
          ? activeStyles[tone] || activeStyles.teal
          : 'bg-surface text-charcoal border-borderSoft hover:border-teal/60 hover:bg-teal-soft/50'
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Chip;
