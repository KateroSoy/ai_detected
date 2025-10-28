import { Scan } from "@/types";

const STORAGE_KEY = "aicag_scans";

export function saveScan(scan: Scan): void {
  if (typeof window === "undefined") return;

  try {
    const scans = getScans();
    scans.unshift(scan);
    const limited = scans.slice(0, 100);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(limited));
  } catch (error) {
    console.error("Failed to save scan:", error);
  }
}

export function getScans(): Scan[] {
  if (typeof window === "undefined") return [];

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to get scans:", error);
    return [];
  }
}

export function clearScans(): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear scans:", error);
  }
}
