import React from 'react';

const VARIANTS = {
  primary:
    'bg-teal text-white hover:bg-teal-dark active:scale-[0.99] shadow-sm disabled:bg-teal/40',
  secondary:
    'bg-surface text-teal border border-teal hover:bg-teal-soft active:scale-[0.99] disabled:opacity-50',
  outline:
    'bg-surface text-charcoal border border-borderSoft hover:border-teal hover:text-teal active:scale-[0.99]',
  ghost:
    'bg-transparent text-charcoal hover:bg-charcoal/5 active:scale-[0.99]',
  sos:
    'bg-coral text-white hover:bg-coral-dark active:scale-[0.99] shadow-sos disabled:bg-coral/40',
  soft:
    'bg-teal-light text-teal-dark hover:bg-teal-light/80 active:scale-[0.99]',
};

const SIZES = {
  sm: 'min-h-[48px] px-4 text-[15px]',
  md: 'min-h-[50px] px-5 text-[16px]',
  lg: 'min-h-[54px] px-6 text-[16px]',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  disabled = false,
  ...rest
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold leading-none transition-all duration-150 select-none ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${fullWidth ? 'w-full' : ''} ${
        disabled ? 'cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
