import React from 'react';
import { EventSlotInfo } from '../types';

interface SlotBadgeProps {
  slotInfo?: EventSlotInfo;
  isLoading: boolean;
  hasData: boolean;
  error: string | null;
  compact?: boolean;
}

export const SlotBadge: React.FC<SlotBadgeProps> = ({
  slotInfo,
  isLoading,
  hasData,
  error,
  compact = false,
}) => {
  if (isLoading && !hasData) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-mono text-slate-400 animate-pulse ${
          compact ? 'text-[10px]' : 'text-xs'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70" />
        <span>Checking...</span>
      </span>
    );
  }

  if (!hasData && error) {
    return (
      <span
        className={`inline-flex items-center font-mono text-rose-400 ${
          compact ? 'text-[10px] px-2 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/30' : 'text-xs'
        }`}
      >
        Unavailable
      </span>
    );
  }

  if (!slotInfo || slotInfo.status === 'unknown') {
    return (
      <span
        className={`inline-flex items-center font-mono text-slate-400 ${
          compact ? 'text-[10px] px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700' : 'text-xs'
        }`}
      >
        Unavailable
      </span>
    );
  }

  const styleByStatus: Record<EventSlotInfo['status'], { text: string; pill: string; dot: string }> = {
    full: {
      text: 'text-rose-400',
      pill: 'bg-rose-500/15 border-rose-500/40 text-rose-300',
      dot: 'bg-rose-400',
    },
    low: {
      text: 'text-amber-300',
      pill: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
      dot: 'bg-amber-400',
    },
    unlimited: {
      text: 'text-emerald-400',
      pill: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
      dot: 'bg-emerald-400',
    },
    available: {
      text: 'text-purple-300',
      pill: 'bg-purple-500/15 border-purple-500/40 text-purple-300',
      dot: 'bg-cyan-400',
    },
    unknown: {
      text: 'text-slate-400',
      pill: 'bg-slate-800/80 border-slate-700 text-slate-400',
      dot: 'bg-slate-500',
    },
  };

  const styles = styleByStatus[slotInfo.status];

  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${styles.pill}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
        <span>{slotInfo.label}</span>
      </span>
    );
  }

  return (
    <span className={`font-semibold ${styles.text}`}>
      {slotInfo.label}
    </span>
  );
};
