import { create } from 'zustand';
import { RefObject } from 'react';

interface StoreState {
  sliderRef: RefObject<HTMLElement> | null;
  setSliderRef: (ref: RefObject<HTMLElement>) => void;
}

const usePdfContent = create<StoreState>((set) => ({
  sliderRef: null,
  setSliderRef: (ref) => set({ sliderRef: ref }),
}));

export default usePdfContent;
