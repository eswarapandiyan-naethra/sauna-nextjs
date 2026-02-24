"use client";

import { create } from "zustand";

type LoadingState = {
  inFlightCount: number;
  isLoading: boolean;
  start: () => void;
  stop: () => void;
  reset: () => void;
};

export const useGlobalLoading = create<LoadingState>((set, get) => ({
  inFlightCount: 0,
  isLoading: false,
  start: () => {
    const next = get().inFlightCount + 1;
    set({ inFlightCount: next, isLoading: next > 0 });
  },
  stop: () => {
    const next = Math.max(0, get().inFlightCount - 1);
    set({ inFlightCount: next, isLoading: next > 0 });
  },
  reset: () => set({ inFlightCount: 0, isLoading: false }),
}));