import { create } from "zustand";

export const usePlayerStore = create((set) => ({
	currentPodcast: null,
	isPlaying: false,
	volume: 1,

	playPodcast: (podcast) => set({ currentPodcast: podcast, isPlaying: true }),
	pause: () => set({ isPlaying: false }),
	resume: () => set({ isPlaying: true }),
	setVolume: (volume) => set({ volume }),
	closePlayer: () => set({ currentPodcast: null, isPlaying: false }),
}));
