import React from 'react';

const STATUS_STYLES = {
  Open: 'bg-amber-light text-[#8A5A00] border-amber/50',
  Matched: 'bg-teal-light text-teal-dark border-teal/30',
  Closed: 'bg-[#EEF2F3] text-charcoal-muted border-borderSoft',
};

/**
 * Exact request status labels required: Open, Matched, Closed.
 */
const StatusChip = ({ status = 'Open', className = '' }) => {
  const normalized = STATUS_STYLES[status] ? status : 'Open';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[13px] font-semibold border whitespace-nowrap ${STATUS_STYLES[normalized]} ${className}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
          normalized === 'Open'
            ? 'bg-amber-dark'
            : normalized === 'Matched'
            ? 'bg-teal'
            : 'bg-charcoal-subtle'
        }`}
      />
      {normalized}
    </span>
  );
};

export default StatusChip;
