import { create } from "zustand";

interface FilterState {
  searchBy: string;
  category: string;
  sortBy: string;
  ingredients: number[];

  setSearchBy: (value: string) => void;
  setCategory: (id: string) => void;
  setSortBy: (id: string) => void;
  toggleIngredient: (id: number) => void;
  resetFilters: () => void;
}

export const useFilter = create<FilterState>((set) => ({
  searchBy: "",
  category: "0",
  sortBy: "0",
  ingredients: [],
  setSearchBy: (value) => set({ searchBy: value }),
  setCategory: (id) => set({ category: id }),
  setSortBy: (id) => set({ sortBy: id }),
  toggleIngredient: (id) =>
    set((state) => ({
      ingredients: state.ingredients.includes(id)
        ? state.ingredients.filter((i) => i !== id)
        : [...state.ingredients, id],
    })),
  resetFilters: () =>
    set({
      searchBy: "",
      category: "0",
      sortBy: "0",
      ingredients: [],
    }),
}));
