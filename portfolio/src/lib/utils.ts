import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function dateForDisplay(date: string | Date): Date {
  if (date instanceof Date) return date;

  const dateParts = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(date);
  if (dateParts) {
    const [, year, month, day = "1"] = dateParts;
    const monthNumber = Number(month);
    const dayNumber = Number(day);

    if (monthNumber >= 1 && monthNumber <= 12 && dayNumber >= 1 && dayNumber <= 31) {
      return new Date(Number(year), monthNumber - 1, dayNumber);
    }
  }

  return new Date(date);
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions, locale: string = "pt-BR"): string {
  const d = dateForDisplay(date);
  return d.toLocaleDateString(locale, {
    month: "short",
    year: "numeric",
    ...options,
  });
}

export function formatDateRange(start: string, end?: string | null, locale: string = "pt-BR"): string {
  const dateOptions: Intl.DateTimeFormatOptions = { month: "short", year: "numeric" };
  const startStr = formatDate(start, dateOptions, locale);
  const endStr = end ? formatDate(end, dateOptions, locale) : locale === "en-US" ? "Present" : "Presente";

  return `${startStr} – ${endStr}`;
}

export function calculateYearsExperience(start: string): number {
  const startDate = new Date(start);
  const now = new Date();
  const diff = now.getTime() - startDate.getTime();
  const years = diff / (1000 * 60 * 60 * 24 * 365.25);
  return Math.round(years * 10) / 10;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + "...";
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}