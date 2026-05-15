import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const formatNumber = (num) => {
  return new Intl.NumberFormat('en-US', { notation: 'compact' }).format(num);
};