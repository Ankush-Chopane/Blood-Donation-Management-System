import React from 'react';
import Icon from './Icon';

/**
 * Units stepper (min 1, max 10) with 48x48px touch targets.
 */
export const UnitsStepper = ({ value, onChange, min = 1, max = 10, id }) => {
  const dec = () => onChange(Math.max(min, Number(value) - 1));
  const inc = () => onChange(Math.min(max, Number(value) + 1));

  return (
    <div
      id={id}
      className="inline-flex items-center bg-surface border border-borderSoft rounded-[10px] overflow-hidden"
      role="group"
      aria-label="Number of units"
    >
      <button
        type="button"
        onClick={dec}
        disabled={value <= min}
        aria-label="Decrease units"
        className="w-12 h-12 flex items-center justify-center text-charcoal hover:bg-canvas disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
      >
        <Icon name="minus" size={18} />
      </button>
      <span className="min-w-[52px] text-center text-[18px] font-bold text-charcoal tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={inc}
        disabled={value >= max}
        aria-label="Increase units"
        className="w-12 h-12 flex items-center justify-center text-teal hover:bg-teal-soft disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
      >
        <Icon name="plus" size={18} />
      </button>
    </div>
  );
};

/**
 * Linear step indicator dots for multi-step flows (e.g. Raise SOS 1-2-3).
 */
export const StepDots = ({ current = 1, total = 3, tone = 'teal', className = '' }) => {
  const activeBg = tone === 'coral' ? 'bg-coral' : 'bg-teal';
  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      role="progressbar"
      aria-valuenow={current}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-label={`Step ${current} of ${total}`}
    >
      {Array.from({ length: total }, (_, idx) => {
        const step = idx + 1;
        const active = step === current;
        const done = step < current;
        return (
          <React.Fragment key={step}>
            <span
              className={`h-2.5 rounded-full transition-all duration-200 ${
                active
                  ? `w-7 ${activeBg}`
                  : done
                  ? `w-2.5 ${activeBg}/70`
                  : 'w-2.5 bg-borderSoft'
              }`}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default UnitsStepper;
