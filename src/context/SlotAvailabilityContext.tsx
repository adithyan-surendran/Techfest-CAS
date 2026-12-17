import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { EVENTS_DATA } from '../data/events';
import { fetchLiveSlots } from '../services/slotApi';
import { EventSlotInfo, SlotAvailabilityContextValue } from '../types';

const REFRESH_INTERVAL_MS = 60_000;

const SlotAvailabilityContext = createContext<SlotAvailabilityContextValue | undefined>(undefined);

export const SlotAvailabilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [slotsByEventId, setSlotsByEventId] = useState<Record<string, EventSlotInfo>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const hasDataRef = useRef(false);
  const inFlightRef = useRef<Promise<void> | null>(null);
  const mountedRef = useRef(true);

  const loadSlots = useCallback(async () => {
    if (inFlightRef.current) {
      return inFlightRef.current;
    }

    const request = (async () => {
      if (hasDataRef.current) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      try {
        const nextSlots = await fetchLiveSlots(EVENTS_DATA);
        if (!mountedRef.current) return;

        hasDataRef.current = true;
        setSlotsByEventId(nextSlots);
        setLastUpdated(new Date());
        setError(null);
      } catch (err) {
        if (!mountedRef.current) return;
        const message = err instanceof Error ? err.message : 'Unable to fetch live slot counts';
        setError(message);
        // Existing slotsByEventId is intentionally retained when an update fails
      } finally {
        if (mountedRef.current) {
          setIsLoading(false);
          setIsRefreshing(false);
        }
        inFlightRef.current = null;
      }
    })();

    inFlightRef.current = request;
    return request;
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    void loadSlots();

    const intervalId = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      void loadSlots();
    }, REFRESH_INTERVAL_MS);

    return () => {
      mountedRef.current = false;
      clearInterval(intervalId);
    };
  }, [loadSlots]);

  const getEventSlot = useCallback(
    (eventId: string) => slotsByEventId[eventId],
    [slotsByEventId]
  );

  const value: SlotAvailabilityContextValue = {
    slotsByEventId,
    isLoading,
    isRefreshing,
    error,
    lastUpdated,
    hasData: Object.keys(slotsByEventId).length > 0,
    refresh: loadSlots,
    getEventSlot,
  };

  return (
    <SlotAvailabilityContext.Provider value={value}>
      {children}
    </SlotAvailabilityContext.Provider>
  );
};

export function useSlotAvailability(): SlotAvailabilityContextValue {
  const context = useContext(SlotAvailabilityContext);
  if (!context) {
    throw new Error('useSlotAvailability must be used within a SlotAvailabilityProvider');
  }
  return context;
}
