export type EventCategory = 'All' | 'Technical' | 'Workshop' | 'Creative' | 'Gaming' | 'Other';

export interface Event {
  id: string;
  title: string;
  category: 'Technical' | 'Workshop' | 'Creative' | 'Gaming' | 'Other';
  tagline: string;
  description: string;
  date: string;
  time: string;
  teamSize: string;
  icon: string;
  registrationUrl: string;
  venue: string;
  deadline: string;
  prizes: string;
  eligibility: string;
  contactPerson: string;
  contactPhone: string;
  rules: string[];
  registrationFee?: string;
  slots?: string;
  bringLaptop?: boolean;
}

export interface ScheduleItem {
  id: string;
  day: number; // 1, 2
  dayTitle: string; // "DAY 1 — JAN 07"
  time: string;
  title: string;
  description: string;
  venue: string;
  category: 'Ceremony' | 'Competition' | 'Workshop' | 'Session' | 'Gaming';
  icon: string;
}

export interface ContactPerson {
  name: string;
  role: string;
  phone: string;
  email?: string;
  avatarIcon?: string;
}

export type SlotAvailabilityStatus = 'available' | 'low' | 'full' | 'unlimited' | 'unknown';

export interface EventSlotInfo {
  eventId: string;
  status: SlotAvailabilityStatus;
  availableSlots: number | null;
  totalSlots?: number | null;
  registeredCount?: number | null;
  label: string;
}

export interface SlotAvailabilityContextValue {
  slotsByEventId: Record<string, EventSlotInfo>;
  isLoading: boolean;
  isRefreshing: boolean;
  error: string | null;
  lastUpdated: Date | null;
  hasData: boolean;
  refresh: () => Promise<void>;
  getEventSlot: (eventId: string) => EventSlotInfo | undefined;
}
