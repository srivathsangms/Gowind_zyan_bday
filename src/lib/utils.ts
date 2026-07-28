import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimeLeft() {
  const now = new Date();
  // Target: July 29 of the current year (0-indexed month: 6 = July)
  let target = new Date(now.getFullYear(), 6, 29, 0, 0, 0);

  // If we are already past July 29th this year, target next year
  if (now.getTime() > target.getTime()) {
    target = new Date(now.getFullYear() + 1, 6, 29, 0, 0, 0);
  }

  const difference = target.getTime() - now.getTime();

  // If difference is 0 or somehow negative in a split second
  if (difference <= 0) {
    return { hours: 0, minutes: 0, seconds: 0, isMidnight: true };
  }

  // Calculate remaining hours, minutes, seconds until exactly midnight
  const hours = Math.floor(difference / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return { hours, minutes, seconds, isMidnight: false };
}
