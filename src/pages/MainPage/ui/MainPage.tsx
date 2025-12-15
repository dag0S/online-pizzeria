import type { FC } from "react";

import { IngredientsList } from "@/entities/Ingredients";
import { Filters } from "@/features/Filters";
import { Container } from "@/shared/ui";
import { ProductsList } from "@/entities/Products";
import { Categories } from "@/entities/Categories";

export const MainPage: FC = () => {
  return (
    <div>
      <Categories className="mb-6" />
      <Container>
        <Filters className="mb-8" />
        <div className="grid grid-cols-4 gap-8">
          <IngredientsList className="self-start" />
          <ProductsList className="col-span-3" />
        </div>
      </Container>
    </div>
  );
};
