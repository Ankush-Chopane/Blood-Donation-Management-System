import React from 'react';

const Card = ({
  children,
  className = '',
  padding = 'p-4',
  interactive = false,
  onClick,
  ...rest
}) => {
  const interactiveClasses = interactive
    ? 'cursor-pointer hover:shadow-cardHover hover:border-teal/40 active:scale-[0.995] transition-all duration-150'
    : '';

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`w-full text-left bg-surface rounded-[12px] border border-borderSoft/80 shadow-card ${padding} ${interactiveClasses} ${className}`}
        {...rest}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      className={`bg-surface rounded-[12px] border border-borderSoft/80 shadow-card ${padding} ${interactiveClasses} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Card;
