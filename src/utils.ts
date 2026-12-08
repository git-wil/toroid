import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ToroidState } from "./store";

// Merge class names
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// Reset all state
export function reset(state: ToroidState) {
    state.setArtistID("");
    state.setProgress(0);
}

export type SlotsToClasses<S extends string> = {
  [key in S]?: Exclude<ClassValue, 0n>;
};