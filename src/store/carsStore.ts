import { create } from "zustand";
import type { CarCategory } from "../types/car.types";

type CategoryState = {
  selectedCategory: CarCategory | "All";
  setSelectedCategory: (category: CarCategory | "All") => void;
};

export const useCarsStore = create<CategoryState>((set) => ({
  selectedCategory: "All",
  setSelectedCategory: (category) => set({ selectedCategory: category }),
}));
