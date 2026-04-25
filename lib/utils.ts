import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Small helper used by shadcn-style components to merge Tailwind classes safely.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
