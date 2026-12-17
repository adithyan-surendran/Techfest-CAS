import React, { useMemo } from 'react';
import { RefreshCw, AlertTriangle, Radio, Clock, Layers } from 'lucide-react';
import { motion } from 'framer-motion';
import { EVENTS_DATA } from '../data/events';
import { Event } from '../types';
import { useSlotAvailability } from '../context/SlotAvailabilityContext';
import { SlotBadge } from './SlotBadge';

const CATEGORY_ORDER: Event['category'][] = [
  'Technical',
  'Workshop',
  'Creative',
  'Gaming',
  'Other',
];

const CATEGORY_STYLES: Record<
  Event['category'],
  { badge: string; border: string; accent: string }
> = {
  Technical: {
    badge: 'bg-cyan-500/15 text-cyber-cyan border-cyan-500/40',
    border: 'border-cyan-500/25 hover:border-cyan-400/50',
    accent: 'text-cyber-cyan',
  },
  Workshop: {
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/40',
    border: 'border-emerald-500/25 hover:border-emerald-400/50',
    accent: 'text-emerald-400',
  },
  Creative: {
    badge: 'bg-purple-500/15 text-cyber-purple border-purple-500/40',
    border: 'border-purple-500/25 hover:border-purple-400/50',
    accent: 'text-purple-400',
  },
  Gaming: {
    badge: 'bg-pink-500/15 text-cyber-pink border-pink-500/40',
    border: 'border-pink-500/25 hover:border-pink-400/50',
    accent: 'text-cyber-pink',
  },
  Other: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    border: 'border-amber-500/25 hover:border-amber-400/50',
    accent: 'text-amber-300',
  },
};

export const SlotAvailabilityOverview: React.FC = () => {
  const {
    slotsByEventId,
    isLoading,
    isRefreshing,
    error,
    lastUpdated,
    hasData,
    refresh,
  } = useSlotAvailability();

  const groupedEvents = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      events: EVENTS_DATA.filter((event) => event.category === category),
    })).filter((group) => group.events.length > 0);
  }, []);

  const formattedUpdatedTime = useMemo(() => {
    if (!lastUpdated) return null;
    return lastUpdated.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }, [lastUpdated]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="mt-6 glass-panel rounded-2xl p-5 sm:p-6 border border-slate-700/60 shadow-xl relative overflow-hidden"
    >
      {/* Top glowing edge line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyber-cyan via-purple-500 to-cyber-pink" />

      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-cyber-cyan uppercase tracking-wider mb-1">
            <Radio className={`w-3.5 h-3.5 ${error ? 'text-amber-400' : 'text-emerald-400 animate-pulse'}`} />
            <span>LIVE TELEMETRY // AUTO-SYNC 60S</span>
          </div>
          <h3 className="font-cyber font-bold text-lg sm:text-xl text-white uppercase">
            SLOT AVAILABILITY OVERVIEW
          </h3>
          <p className="text-slate-400 text-xs font-sans mt-0.5">
            Real-time category-wise seat availability directly from the registration desk.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {formattedUpdatedTime && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] font-mono text-slate-300">
              <Clock className="w-3.5 h-3.5 text-cyber-cyan" />
              <span>Synced {formattedUpdatedTime}</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => void refresh()}
            disabled={isLoading || isRefreshing}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-cyber-cyan hover:bg-cyan-500 hover:text-black disabled:opacity-60 disabled:cursor-not-allowed transition-all text-xs font-cyber font-bold"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading || isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isLoading || isRefreshing ? 'SYNCING...' : 'REFRESH'}</span>
          </button>
        </div>
      </div>

      {/* Error State Banner (handles both initial failure and refresh failure with retained data) */}
      {error && (
        <div
          className={`mb-5 p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs font-mono ${
            hasData
              ? 'bg-amber-500/10 border-amber-500/35 text-amber-200'
              : 'bg-rose-500/10 border-rose-500/35 text-rose-200'
          }`}
        >
          <div className="flex items-start sm:items-center gap-2">
            <AlertTriangle
              className={`w-4 h-4 flex-shrink-0 mt-0.5 sm:mt-0 ${
                hasData ? 'text-amber-400' : 'text-rose-400'
              }`}
            />
            <span>
              {hasData
                ? `Live refresh failed (${error}). Retaining last successfully loaded slot data.`
                : `Unable to load live slot counts (${error}).`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => void refresh()}
            disabled={isLoading || isRefreshing}
            className="self-start sm:self-auto px-3 py-1 rounded-lg bg-slate-900/80 border border-current text-[11px] font-bold hover:opacity-80 transition-opacity flex-shrink-0"
          >
            RETRY
          </button>
        </div>
      )}

      {/* Initial Loading Skeleton State */}
      {isLoading && !hasData ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groupedEvents.map(({ category, events }) => (
            <div
              key={category}
              className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 animate-pulse"
            >
              <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-800">
                <div className="h-5 w-24 rounded-full bg-slate-800" />
                <div className="h-4 w-16 rounded bg-slate-800" />
              </div>
              <div className="space-y-2.5">
                {events.map((evt) => (
                  <div key={evt.id} className="flex items-center justify-between gap-2">
                    <div className="h-3.5 w-32 rounded bg-slate-800" />
                    <div className="h-5 w-20 rounded-full bg-slate-800" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Category-Wise Slot Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groupedEvents.map(({ category, events }) => {
            const theme = CATEGORY_STYLES[category];
            const openCount = events.filter((evt) => {
              const info = slotsByEventId[evt.id];
              return (
                info &&
                (info.status === 'available' ||
                  info.status === 'low' ||
                  info.status === 'unlimited')
              );
            }).length;

            return (
              <div
                key={category}
                className={`bg-slate-900/70 border rounded-xl p-4 transition-colors ${theme.border}`}
              >
                {/* Category Header */}
                <div className="flex items-center justify-between gap-2 mb-3 pb-2.5 border-b border-slate-800/90">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${theme.badge}`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>{category}</span>
                  </span>

                  <span className="text-[11px] font-mono text-slate-400">
                    {hasData ? (
                      <>
                        <span className={`font-bold ${theme.accent}`}>{openCount}</span>
                        <span>/{events.length} Open</span>
                      </>
                    ) : (
                      <span>{events.length} Events</span>
                    )}
                  </span>
                </div>

                {/* Event Rows */}
                <ul className="space-y-2.5">
                  {events.map((evt) => {
                    const slotInfo = slotsByEventId[evt.id];
                    return (
                      <li
                        key={evt.id}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span
                          className="text-slate-200 font-sans truncate"
                          title={evt.title}
                        >
                          {evt.title}
                        </span>
                        <div className="flex-shrink-0">
                          <SlotBadge
                            slotInfo={slotInfo}
                            isLoading={isLoading}
                            hasData={hasData}
                            error={error}
                            compact
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};
