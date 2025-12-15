import type { FC } from "react";

import { cn } from "@/shared/shadcn/lib";
import { Checkbox, Label } from "@/shared/shadcn/components/ui";
import { ingredients } from "@/shared/data";
import { useFilter } from "@/features/Filters";

interface Props {
  className?: string;
}

export const IngredientsList: FC<Props> = ({ className }) => {
  const selectedIngredients = useFilter((s) => s.ingredients);
  const toggleIngredient = useFilter((s) => s.toggleIngredient);

  return (
    <div className={cn("border rounded-md p-6", className)}>
      <h2 className="text-2xl font-medium mb-3">Ингредиенты</h2>
      <ul className="flex flex-col gap-3">
        {ingredients.length > 0
          ? ingredients.map((item) => (
              <li key={item.id}>
                <div className="flex items-center gap-3">
                  <Checkbox
                    id={item.id.toString()}
                    checked={selectedIngredients.includes(item.id)}
                    onCheckedChange={() => toggleIngredient(item.id)}
                  />
                  <Label htmlFor={item.id.toString()} className="font-normal">
                    {item.name}
                  </Label>
                </div>
              </li>
            ))
          : "Нет ингредиентов"}
      </ul>
    </div>
  );
};
