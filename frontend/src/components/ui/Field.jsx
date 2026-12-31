import React from 'react';
import Icon from './Icon';

const Field = ({
  label,
  id,
  icon,
  error,
  helper,
  className = '',
  inputClassName = '',
  as = 'input',
  children,
  ...rest
}) => {
  const baseInput = `w-full min-h-[48px] bg-surface text-charcoal placeholder:text-charcoal-subtle/70 border rounded-[10px] text-[16px] leading-snug outline-none transition-colors ${
    icon ? 'pl-11 pr-4' : 'px-4'
  } ${
    error
      ? 'border-coral focus:border-coral focus:ring-2 focus:ring-coral/20'
      : 'border-borderSoft focus:border-teal focus:ring-2 focus:ring-teal/15'
  } ${inputClassName}`;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-[14px] font-semibold text-charcoal">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal-muted pointer-events-none">
            <Icon name={icon} size={18} />
          </span>
        )}
        {as === 'select' ? (
          <select id={id} className={baseInput} {...rest}>
            {children}
          </select>
        ) : as === 'textarea' ? (
          <textarea id={id} className={`${baseInput} py-3 min-h-[88px] resize-y`} {...rest} />
        ) : (
          <input id={id} className={baseInput} {...rest} />
        )}
      </div>
      {error && (
        <p role="alert" className="text-[13px] font-medium text-coral-dark">
          {error}
        </p>
      )}
      {!error && helper && (
        <p className="text-[13px] text-charcoal-subtle">{helper}</p>
      )}
    </div>
  );
};

export default Field;
