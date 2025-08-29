import { create } from "zustand";

interface MuseumState {
  selectedArtwork: string | null;
  setSelectedArtwork: (id: string | null) => void;
}

export const useMuseumStore = create<MuseumState>((set) => ({
  selectedArtwork: null,
  setSelectedArtwork: (id) => set({ selectedArtwork: id }),
}));
