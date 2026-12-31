import React from 'react';

const StockBar = ({ group, units = 0, maxUnits = 24, highlighted = false }) => {
  const pct = Math.min(100, Math.round((units / maxUnits) * 100));
  const isEmpty = units <= 0;
  const isLow = units > 0 && units <= 3;

  const barColor = isEmpty
    ? 'bg-borderSoft'
    : isLow
    ? 'bg-amber'
    : 'bg-teal';

  return (
    <div
      className={`flex items-center gap-3 py-2 px-2.5 rounded-[10px] ${
        highlighted ? 'bg-teal-soft border border-teal/25' : ''
      }`}
    >
      <span
        className={`w-10 shrink-0 text-[15px] font-bold ${
          highlighted ? 'text-teal-dark' : 'text-charcoal'
        }`}
      >
        {group}
      </span>
      <div className="flex-1 h-2.5 bg-[#EAF0F1] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span
        className={`w-16 text-right text-[14px] font-semibold tabular-nums ${
          isEmpty ? 'text-charcoal-subtle' : isLow ? 'text-[#8A5A00]' : 'text-charcoal'
        }`}
      >
        {units} {units === 1 ? 'unit' : 'units'}
      </span>
    </div>
  );
};

export default StockBar;
