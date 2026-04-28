import { type ClassValue } from "clsx";

/**
 * Simple classname merger. In a full setup, use clsx + tailwind-merge.
 * This minimal version avoids an extra dependency for the scaffold.
 */
export function cn(...inputs: string[]): string {
  return inputs.filter(Boolean).join(" ");
}

/**
 * Format a date to a human-readable string.
 */
export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Truncate a string to a maximum length.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trimEnd() + "...";
}

/**
 * Generate initials from a name (fallback for missing avatar).
 */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Build a full URL from a path.
 */
export function absoluteUrl(path: string): string {
  const base = process.env.NEXTAUTH_URL || "http://localhost:3000";
  return `${base}${path}`;
}
