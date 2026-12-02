import React, { useEffect, useState } from 'react';

interface CountdownTimerProps {
  compact?: boolean;
}

// Anchored 3 days, 14 hours, 42 minutes ahead from initial mount for a live editorial countdown
export const CountdownTimer: React.FC<CountdownTimerProps> = ({ compact = false }) => {
  const [remainingSeconds, setRemainingSeconds] = useState(3 * 86400 + 14 * 3600 + 42 * 60 + 19);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 3 * 86400));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const days = Math.floor(remainingSeconds / 86400);
  const hours = Math.floor((remainingSeconds % 86400) / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  const units = [
    { label: 'Days', value: String(days).padStart(2, '0') },
    { label: 'Hours', value: String(hours).padStart(2, '0') },
    { label: 'Mins', value: String(minutes).padStart(2, '0') },
    { label: 'Secs', value: String(seconds).padStart(2, '0') },
  ];

  return (
    <div
      className={`inline-flex items-center ${compact ? 'gap-2.5' : 'gap-3 sm:gap-4'}`}
      aria-label={`Sale ends in ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className={`flex flex-col items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-md ${
            compact ? 'min-w-[54px] px-2.5 py-2' : 'min-w-[68px] sm:min-w-[78px] px-3.5 py-3'
          }`}
        >
          <span
            className={`font-semibold tabular-nums text-white leading-none ${
              compact ? 'text-lg' : 'text-2xl sm:text-3xl'
            }`}
          >
            {unit.value}
          </span>
          <span className="mt-1.5 text-[11px] text-[#9A9A9F]">{unit.label}</span>
        </div>
      ))}
    </div>
  );
};
