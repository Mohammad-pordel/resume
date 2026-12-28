export const DAILY_MESSAGE_STORAGE_KEY = "assistant_daily_usage";
export const DEFAULT_DAILY_MESSAGE_LIMIT = 8;

export type DailyUsageRecord = {
  date: string;
  count: number;
};

/**
 * Returns today's local calendar date formatted as YYYY-MM-DD.
 * Used as the daily reset boundary for client-side usage tracking.
 */
export function getTodayDateKey(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Safely reads today's message usage from localStorage.
 * Automatically resets to 0 when the stored date differs from today
 * or when stored data is missing/corrupted.
 * Note: This is client-side usage tracking only, not tamper-proof enforcement.
 */
export function readDailyUsage(now: Date = new Date()): DailyUsageRecord {
  const today = getTodayDateKey(now);
  const storage = getStorage();

  if (!storage) {
    return { date: today, count: 0 };
  }

  try {
    const raw = storage.getItem(DAILY_MESSAGE_STORAGE_KEY);
    if (!raw) {
      return { date: today, count: 0 };
    }

    const parsed = JSON.parse(raw) as Partial<DailyUsageRecord> | null;
    if (
      !parsed ||
      typeof parsed !== "object" ||
      parsed.date !== today ||
      typeof parsed.count !== "number" ||
      !Number.isFinite(parsed.count) ||
      parsed.count < 0
    ) {
      const resetRecord: DailyUsageRecord = { date: today, count: 0 };
      writeDailyUsage(resetRecord);
      return resetRecord;
    }

    return { date: today, count: Math.floor(parsed.count) };
  } catch {
    return { date: today, count: 0 };
  }
}

export function writeDailyUsage(record: DailyUsageRecord): void {
  const storage = getStorage();
  if (!storage) return;

  try {
    storage.setItem(DAILY_MESSAGE_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota or privacy-mode errors safely.
  }
}

/**
 * Increments today's message count by 1 and persists it in localStorage.
 */
export function incrementDailyUsage(now: Date = new Date()): DailyUsageRecord {
  const current = readDailyUsage(now);
  const next: DailyUsageRecord = {
    date: current.date,
    count: current.count + 1,
  };
  writeDailyUsage(next);
  return next;
}

export function getRemainingMessages(usedCount: number, limit: number): number {
  return Math.max(0, limit - Math.max(0, usedCount));
}
