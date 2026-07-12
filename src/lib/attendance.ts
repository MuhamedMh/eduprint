import type { AttendanceStatus } from "./mockData";

/** School schedule constants for demo attendance calculation */
export const SCHOOL_START_HOUR = 8;
export const SCHOOL_START_MINUTE = 0;
export const SCHOOL_END_HOUR = 14;
export const SCHOOL_END_MINUTE = 0;

export type ScanType = "check_in" | "check_out";

export interface ScanResult {
  time: string;
  timeShort: string;
  status: AttendanceStatus;
  lateMinutes?: number;
  scanType: ScanType;
}

/** Format Date to HH:MM:SS */
export function formatTime(date: Date): string {
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  const s = String(date.getSeconds()).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

/** Format Date to HH:MM */
export function formatTimeShort(date: Date): string {
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

/**
 * Calculate attendance status from current time.
 * Check-in after 08:00 → late (minutes counted).
 * Check-out before 14:00 → early leave.
 */
export function calculateScanResult(type: ScanType, date: Date = new Date()): ScanResult {
  const totalMinutes = date.getHours() * 60 + date.getMinutes();
  const startMinutes = SCHOOL_START_HOUR * 60 + SCHOOL_START_MINUTE;
  const endMinutes = SCHOOL_END_HOUR * 60 + SCHOOL_END_MINUTE;

  if (type === "check_in") {
    if (totalMinutes > startMinutes) {
      return {
        time: formatTime(date),
        timeShort: formatTimeShort(date),
        status: "late",
        lateMinutes: totalMinutes - startMinutes,
        scanType: type,
      };
    }
    return {
      time: formatTime(date),
      timeShort: formatTimeShort(date),
      status: "present",
      scanType: type,
    };
  }

  // check_out
  if (totalMinutes < endMinutes) {
    return {
      time: formatTime(date),
      timeShort: formatTimeShort(date),
      status: "early_leave",
      scanType: type,
    };
  }
  return {
    time: formatTime(date),
    timeShort: formatTimeShort(date),
    status: "present",
    scanType: type,
  };
}
