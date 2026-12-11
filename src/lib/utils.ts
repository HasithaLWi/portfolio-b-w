import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getYoutubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?\s]+)/);
  return match ? match[1] : null;
}

export function formatCopyrightYear(startYear: number): string {
  const currentYear = new Date().getFullYear();
  return currentYear > startYear ? `${startYear}–${currentYear}` : `${startYear}`;
}
