import { create } from 'zustand';

const VARIANTS = [
  { name: 'Triple Black',  color: '#111111', accent: '#FF4500' },
  { name: 'Classic White', color: '#F0EDE8', accent: '#222222' },
  { name: 'Infrared',      color: '#CC2200', accent: '#FF6644' },
];

export const useStore = create((set) => ({
  variants: VARIANTS,
  activeVariant: 0,
  color: VARIANTS[0].color,
  rotationY: { current: 0 },   // mutable ref - not reactive
  shoeY: { current: -0.5 },    // vertical position ref
  shoeScale: { current: 2.5 }, // scale for CTA
  shoeOpacity: { current: 1 }, // opacity for CTA
  setVariant: (index) => set({
    activeVariant: index,
    color: VARIANTS[index].color
  }),
}));
