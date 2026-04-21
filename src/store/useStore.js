import { create } from 'zustand';

export const useStore = create((set) => ({
  darkMode: false,
  toggle: () => set((state) => ({ darkMode: !state.darkMode })),
}));
