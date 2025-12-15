import { useMemo } from "react";

import { useFilter } from "@/features/Filters";
import { products } from "@/shared/data";

export const useFilteredProducts = () => {
  const { searchBy, category, ingredients, sortBy } = useFilter();

  return useMemo(() => {
    const result = products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(searchBy.toLowerCase());

      const matchCategory = category === "0" || p.category === category;

      const matchIngredients =
        ingredients.length === 0 ||
        ingredients.every((id) => p.ingredients?.includes(id));

      return matchSearch && matchCategory && matchIngredients;
    });

    result.sort((a, b) => {
      switch (sortBy) {
        case "3":
          return a.price - b.price;
        case "4":
          return b.price - a.price;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return result;
  }, [searchBy, category, ingredients, sortBy]);
};
