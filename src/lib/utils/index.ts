import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, parse, isValid } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (date?: string) => {
  if (!date) return null;
  const parsed = parse(date, "dd-MM-yyyy", new Date());
  return isValid(parsed) ? format(parsed, "MMMM d, yyyy") : null;
};
