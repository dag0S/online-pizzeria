import type { FC } from "react";
import { Search, X } from "lucide-react";

import { cn } from "@/shared/shadcn/lib";
import { Button, Input } from "@/shared/shadcn/components/ui";
import { useFilter } from "@/features/Filters";

interface Props {
  className?: string;
}

export const SearchInput: FC<Props> = ({ className }) => {
  const searchBy = useFilter((s) => s.searchBy);
  const setSearchBy = useFilter((s) => s.setSearchBy);

  return (
    <div className={cn("relative", className)}>
      <Button size="icon" variant="ghost" className="absolute">
        <Search />
      </Button>
      <Input
        placeholder="Поиск..."
        value={searchBy}
        onChange={(e) => setSearchBy(e.target.value)}
        className="px-10"
      />
      {searchBy && (
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setSearchBy("")}
          className="absolute right-0"
        >
          <X />
        </Button>
      )}
    </div>
  );
};
