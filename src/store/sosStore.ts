import { create } from "zustand";

interface SOS {
  id: number;
  name: string;
  type: string;
  location: { lat: number; lng: number };
  time: string;
}

interface SOSState {
  sosList: SOS[];
  addSOS: (sos: SOS) => void;
}

export const useSOSStore = create<SOSState>((set) => ({
  sosList: [],
  addSOS: (sos) => set((state) => ({ sosList: [...state.sosList, sos] })),
}));
