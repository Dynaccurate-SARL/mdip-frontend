import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function textNormalize(text: string) {
  return (
    text
      // Space before and after opening parentheses
      .replace(/\(/g, " (")
      // Space after closing parentheses
      .replace(/\)/g, ") ")
      // Space after commas
      .replace(/\,/g, ", ")
      // Adds space before uppercase letters, except when part of an uppercase sequence
      .replace(/([a-z])([A-Z](?![A-Z]))/g, "$1 $2") // e.g., aB → a B
      // Removes multiple consecutive spaces
      .replace(/\s{2,}/g, " ")
      .trim()
  );
}

export function isValidUrl(value: string) {
  try {
    new URL(value);
    return true;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (_) {
    return false;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function clog(...inputs: any[]) {
  const date = new Date();
  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  process.env.NODE_ENV !== "production" && console.log(`[${time}] `, ...inputs);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function cwarn(...inputs: any[]) {
  const date = new Date();
  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  process.env.NODE_ENV !== "production" &&
    console.warn(`[${time}] `, ...inputs);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function cerror(...inputs: any[]) {
  const date = new Date();
  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  process.env.NODE_ENV !== "production" &&
    console.error(`[${time}] `, ...inputs);
}
