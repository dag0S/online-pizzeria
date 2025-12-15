import type { FC } from "react";

import { cn } from "@/shared/shadcn/lib";
import { AppSelector, SearchInput } from "@/shared/ui";
import { categories, sortItems } from "@/shared/data";
import { useFilter } from "../model/store";

interface Props {
  className?: string;
}

export const Filters: FC<Props> = ({ className }) => {
  const category = useFilter((s) => s.category);
  const setCategory = useFilter((s) => s.setCategory);
  const sortBy = useFilter((s) => s.sortBy);
  const setSortBy = useFilter((s) => s.setSortBy);

  return (
    <div className={cn("grid grid-cols-3 gap-4", className)}>
      <SearchInput />
      <AppSelector
        placeholder="Категории"
        data={categories}
        className="w-full"
        value={category}
        onValueChange={setCategory}
      />
      <AppSelector
        placeholder="Сортировка"
        data={sortItems}
        className="w-full"
        value={sortBy}
        onValueChange={setSortBy}
      />
    </div>
  );
};
