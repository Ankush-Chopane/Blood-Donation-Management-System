import React from 'react';
import Icon from './Icon';
import Button from './Button';

export const DemoBadge = ({ label = 'Demo data' }) => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[12px] font-semibold bg-amber-light text-[#8A5A00] border border-amber/40">
    <Icon name="info" size={12} />
    {label}
  </span>
);

export const VerifiedBadge = ({ label = 'Verified', compact = false }) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full font-semibold bg-teal-light text-teal-dark border border-teal/25 ${
      compact ? 'px-2 py-0.5 text-[12px]' : 'px-2.5 py-1 text-[13px]'
    }`}
  >
    <Icon name="verified" size={compact ? 12 : 14} />
    {label}
  </span>
);

export const LoadingList = ({ count = 3 }) => (
  <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading">
    {Array.from({ length: count }, (_, idx) => (
      <div
        key={idx}
        className="bg-white rounded-[12px] border border-borderSoft p-4 flex gap-3 items-center"
      >
        <div className="w-14 h-14 rounded-[10px] skeleton-shimmer shrink-0" />
        <div className="flex-1 flex flex-col gap-2">
          <div className="h-4 w-2/3 rounded skeleton-shimmer" />
          <div className="h-3.5 w-1/2 rounded skeleton-shimmer" />
        </div>
      </div>
    ))}
  </div>
);

export const EmptyState = ({
  icon = 'search',
  title = 'Nothing found',
  description,
  actionLabel,
  actionVariant = 'sos',
  onAction,
}) => (
  <div className="bg-white rounded-[12px] border border-dashed border-borderSoft p-6 text-center flex flex-col items-center gap-3">
    <div className="w-12 h-12 rounded-full bg-canvas flex items-center justify-center text-charcoal-muted">
      <Icon name={icon} size={24} />
    </div>
    <div>
      <h3 className="text-[17px] font-bold text-charcoal">{title}</h3>
      {description && (
        <p className="text-[15px] text-charcoal-muted mt-1 max-w-[280px] mx-auto">
          {description}
        </p>
      )}
    </div>
    {actionLabel && onAction && (
      <Button variant={actionVariant} onClick={onAction} className="mt-1">
        {actionLabel}
      </Button>
    )}
  </div>
);

export const ErrorState = ({
  title = 'Something went wrong',
  description = 'We could not load this right now. Please try again.',
  onRetry,
}) => (
  <div
    role="alert"
    className="bg-coral-light/70 rounded-[12px] border border-coral/30 p-5 text-center flex flex-col items-center gap-2.5"
  >
    <Icon name="sos" size={24} className="text-coral-dark" />
    <h3 className="text-[16px] font-bold text-charcoal">{title}</h3>
    <p className="text-[14px] text-charcoal-muted">{description}</p>
    {onRetry && (
      <Button variant="outline" size="sm" onClick={onRetry} className="mt-1">
        <Icon name="refresh" size={16} />
        Try again
      </Button>
    )}
  </div>
);
