import { Event, EventSlotInfo } from '../types';

export const SLOT_API_URL =
  'https://script.google.com/macros/s/AKfycby__8wr7vc0mHd7mD2tSVNCNFg4otDMb3eH9eYvk1-_epoblAqGbMshw2_GcgUjX4zHog/exec';

let jsonpCounter = 0;

/**
 * Normalize identifiers/titles so minor casing, punctuation, or prefix differences
 * between the sheet/API and local event definitions still match reliably.
 */
function normalizeKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/^workshop\s*:\s*/i, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function buildEventLookup(events: Event[]): Map<string, Event> {
  const map = new Map<string, Event>();

  for (const event of events) {
    map.set(event.id.toLowerCase(), event);
    map.set(normalizeKey(event.id), event);
    map.set(event.title.toLowerCase(), event);
    map.set(normalizeKey(event.title), event);

    // Support slash-separated aliases like "PES / eFootball" -> "pes" and "efootball"
    if (event.title.includes('/')) {
      for (const part of event.title.split('/')) {
        const cleaned = normalizeKey(part);
        if (cleaned) map.set(cleaned, event);
      }
    }
  }

  return map;
}

function findEventByNormalizedFallback(events: Event[], normalizedCandidate: string): Event | undefined {
  if (normalizedCandidate.length < 6) return undefined;
  const matches = events.filter((event) => {
    const normalizedTitle = normalizeKey(event.title);
    return (
      normalizedTitle.startsWith(normalizedCandidate) ||
      normalizedCandidate.startsWith(normalizedTitle)
    );
  });
  return matches.length === 1 ? matches[0] : undefined;
}

function toFiniteNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return null;
    if (/^-?\d+(\.\d+)?$/.test(trimmed)) {
      const parsed = Number(trimmed);
      return Number.isFinite(parsed) ? parsed : null;
    }
    // Extract leading number from strings like "20 Slots" or "20 Left"
    const match = trimmed.match(/^(-?\d+)\s*(slots?|left|available|remaining)?$/i);
    if (match) {
      const parsed = Number(match[1]);
      return Number.isFinite(parsed) ? parsed : null;
    }
  }
  return null;
}

function isUnlimitedValue(value: unknown): boolean {
  if (value === Infinity || value === -1) return true;
  if (typeof value === 'string') {
    return /^(unlimited|infinity|inf|no\s*limit|no\s*fixed\s*slots?|∞|-1)$/i.test(
      value.trim()
    );
  }
  return false;
}

function isFullValue(value: unknown): boolean {
  if (typeof value === 'string') {
    return /^(full|closed|sold\s*out|0\s*slots?(\s*left)?)$/i.test(value.trim());
  }
  return false;
}

function parseSlotRecord(eventId: string, raw: unknown): EventSlotInfo {
  // Primitive value directly mapped to event (e.g., 20, "UNLIMITED", "FULL", 0)
  if (typeof raw !== 'object' || raw === null) {
    if (isUnlimitedValue(raw)) {
      return {
        eventId,
        status: 'unlimited',
        availableSlots: null,
        label: 'UNLIMITED',
      };
    }
    if (isFullValue(raw)) {
      return {
        eventId,
        status: 'full',
        availableSlots: 0,
        label: 'FULL',
      };
    }
    const numeric = toFiniteNumber(raw);
    if (numeric !== null) {
      if (numeric <= 0) {
        return { eventId, status: 'full', availableSlots: 0, label: 'FULL' };
      }
      return {
        eventId,
        status: numeric <= 5 ? 'low' : 'available',
        availableSlots: numeric,
        label: `${numeric} ${numeric === 1 ? 'Slot' : 'Slots'} Left`,
      };
    }
    return {
      eventId,
      status: 'unknown',
      availableSlots: null,
      label: 'Unavailable',
    };
  }

  const obj = raw as Record<string, unknown>;

  const unlimitedFlag =
    obj.unlimited === true ||
    obj.isUnlimited === true ||
    obj.is_unlimited === true ||
    isUnlimitedValue(obj.status) ||
    isUnlimitedValue(obj.availability) ||
    isUnlimitedValue(obj.slots) ||
    isUnlimitedValue(obj.available) ||
    isUnlimitedValue(obj.availableSlots) ||
    isUnlimitedValue(obj.available_slots) ||
    isUnlimitedValue(obj.remaining) ||
    isUnlimitedValue(obj.remainingSlots) ||
    isUnlimitedValue(obj.remaining_slots) ||
    isUnlimitedValue(obj.total) ||
    isUnlimitedValue(obj.totalSlots) ||
    isUnlimitedValue(obj.maxSlots);

  if (unlimitedFlag) {
    return {
      eventId,
      status: 'unlimited',
      availableSlots: null,
      totalSlots: null,
      registeredCount: toFiniteNumber(obj.registered ?? obj.booked ?? obj.filled ?? obj.count) ?? null,
      label: 'UNLIMITED',
    };
  }

  const totalSlots =
    toFiniteNumber(
      obj.total ?? obj.totalSlots ?? obj.total_slots ?? obj.capacity ?? obj.maxSlots ?? obj.limit
    ) ?? null;

  const registeredCount =
    toFiniteNumber(
      obj.registered ??
        obj.registeredCount ??
        obj.registered_count ??
        obj.booked ??
        obj.filled ??
        obj.used
    ) ?? null;

  let available =
    toFiniteNumber(
      obj.available ??
        obj.availableSlots ??
        obj.available_slots ??
        obj.remaining ??
        obj.remainingSlots ??
        obj.remaining_slots ??
        obj.slotsLeft ??
        obj.slots_left ??
        obj.left ??
        obj.slots
    );

  if (available === null && totalSlots !== null && registeredCount !== null) {
    available = Math.max(0, totalSlots - registeredCount);
  }

  const explicitFull =
    obj.full === true ||
    obj.isFull === true ||
    obj.is_full === true ||
    isFullValue(obj.status) ||
    isFullValue(obj.availability);

  if (explicitFull || (available !== null && available <= 0)) {
    return {
      eventId,
      status: 'full',
      availableSlots: 0,
      totalSlots,
      registeredCount,
      label: 'FULL',
    };
  }

  if (available !== null) {
    return {
      eventId,
      status: available <= 5 ? 'low' : 'available',
      availableSlots: available,
      totalSlots,
      registeredCount,
      label: `${available} ${available === 1 ? 'Slot' : 'Slots'} Left`,
    };
  }

  return {
    eventId,
    status: 'unknown',
    availableSlots: null,
    totalSlots,
    registeredCount,
    label: 'Unavailable',
  };
}

function resolveEventFromRecord(
  lookup: Map<string, Event>,
  events: Event[],
  record: Record<string, unknown>
): Event | undefined {
  const candidates = [
    record.id,
    record.eventId,
    record.event_id,
    record.slug,
    record.title,
    record.name,
    record.event,
    record.eventName,
    record.event_name,
  ];

  for (const candidate of candidates) {
    if (typeof candidate !== 'string' || !candidate.trim()) continue;
    const direct = lookup.get(candidate.trim().toLowerCase());
    if (direct) return direct;
    const normalizedKey = normalizeKey(candidate);
    const normalized = lookup.get(normalizedKey);
    if (normalized) return normalized;
    const fallback = findEventByNormalizedFallback(events, normalizedKey);
    if (fallback) return fallback;
  }

  return undefined;
}

/**
 * Normalizes JSONP payloads returned by Google Apps Script into a map keyed by event.id.
 * Throws if the payload represents an API error or an unrecognized/empty structure.
 */
export function normalizeSlotResponse(
  payload: unknown,
  events: Event[]
): Record<string, EventSlotInfo> {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid slot availability response');
  }

  const recordPayload = payload as Record<string, unknown>;

  if (
    recordPayload.success === false ||
    recordPayload.ok === false ||
    recordPayload.status === 'error' ||
    typeof recordPayload.error === 'string'
  ) {
    const message =
      (typeof recordPayload.error === 'string' && recordPayload.error) ||
      (typeof recordPayload.message === 'string' && recordPayload.message) ||
      'Slot API returned an error';
    throw new Error(message);
  }

  const lookup = buildEventLookup(events);
  const result: Record<string, EventSlotInfo> = {};

  const source: unknown = Array.isArray(payload)
    ? payload
    : recordPayload.data ??
      recordPayload.events ??
      recordPayload.slots ??
      recordPayload.items ??
      recordPayload.results ??
      payload;

  if (Array.isArray(source)) {
    for (const item of source) {
      if (!item || typeof item !== 'object') continue;
      const matchedEvent = resolveEventFromRecord(lookup, events, item as Record<string, unknown>);
      if (matchedEvent) {
        result[matchedEvent.id] = parseSlotRecord(matchedEvent.id, item);
      }
    }
  } else if (source && typeof source === 'object') {
    for (const [key, value] of Object.entries(source as Record<string, unknown>)) {
      if (['success', 'ok', 'status', 'timestamp', 'updatedAt', 'message', 'fest', 'summary'].includes(key)) {
        continue;
      }
      const normalizedKey = normalizeKey(key);
      const matchedEvent =
        lookup.get(key.trim().toLowerCase()) ||
        lookup.get(normalizedKey) ||
        findEventByNormalizedFallback(events, normalizedKey) ||
        (value && typeof value === 'object'
          ? resolveEventFromRecord(lookup, events, value as Record<string, unknown>)
          : undefined);

      if (matchedEvent) {
        result[matchedEvent.id] = parseSlotRecord(matchedEvent.id, value);
      }
    }
  }

  if (Object.keys(result).length === 0) {
    throw new Error('No recognizable event slot records in API response');
  }

  return result;
}

/**
 * Fetches JSONP data by injecting a temporary <script> tag with a unique callback name.
 * Handles timeouts, network errors, and non-JSONP responses cleanly.
 */
export function fetchJsonp<T = unknown>(url: string, timeoutMs = 15000): Promise<T> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      reject(new Error('JSONP requires a browser environment'));
      return;
    }

    jsonpCounter += 1;
    const callbackName = `__yugaSlotCb_${Date.now()}_${jsonpCounter}`;
    const separator = url.includes('?') ? '&' : '?';
    const requestUrl = `${url}${separator}callback=${encodeURIComponent(callbackName)}&_ts=${Date.now()}`;

    const script = document.createElement('script');
    script.async = true;
    script.src = requestUrl;

    let settled = false;
    let callbackInvoked = false;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const cleanup = (keepStubForLateExecution = false) => {
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      const win = window as unknown as Record<string, unknown>;
      if (keepStubForLateExecution) {
        // Prevent uncaught ReferenceError if a timed-out script executes later
        win[callbackName] = () => {
          delete win[callbackName];
        };
        setTimeout(() => {
          delete win[callbackName];
        }, 30000);
      } else {
        delete win[callbackName];
      }
    };

    const win = window as unknown as Record<string, unknown>;
    win[callbackName] = (data: T) => {
      callbackInvoked = true;
      if (settled) return;
      settled = true;
      cleanup(false);
      resolve(data);
    };

    script.onload = () => {
      if (!callbackInvoked && !settled) {
        settled = true;
        cleanup(false);
        reject(new Error('API response did not invoke JSONP callback'));
      }
    };

    script.onerror = () => {
      if (settled) return;
      settled = true;
      cleanup(false);
      reject(new Error('Failed to load slot availability script'));
    };

    timeoutId = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup(true);
      reject(new Error('Slot availability request timed out'));
    }, timeoutMs);

    (document.head || document.body).appendChild(script);
  });
}

async function fetchJsonDirect<T = unknown>(url: string, timeoutMs = 15000): Promise<T> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller
    ? setTimeout(() => controller.abort(), timeoutMs)
    : undefined;

  try {
    const separator = url.includes('?') ? '&' : '?';
    const requestUrl = `${url}${separator}_ts=${Date.now()}`;
    const response = await fetch(requestUrl, {
      method: 'GET',
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      signal: controller?.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} while fetching slot availability`);
    }
    return (await response.json()) as T;
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
  }
}

export async function fetchLiveSlots(events: Event[]): Promise<Record<string, EventSlotInfo>> {
  let payload: unknown;
  try {
    payload = await fetchJsonp<unknown>(SLOT_API_URL);
  } catch (jsonpError) {
    // Fallback to credential-free CORS fetch if JSONP <script> is blocked by
    // Safari/Brave privacy shields, extensions, or multi-account Google cookies.
    try {
      payload = await fetchJsonDirect<unknown>(SLOT_API_URL);
    } catch {
      throw jsonpError;
    }
  }
  return normalizeSlotResponse(payload, events);
}
