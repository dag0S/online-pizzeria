import type { FC } from "react";

import { cn } from "@/shared/shadcn/lib";
import { categories } from "@/shared/data";
import { ProductsGroupList } from "../ProductsGroupList/ProductsGroupList";
import { useFilteredProducts } from "../../hooks/useFilteredProducts";

interface Props {
  className?: string;
}

export const ProductsList: FC<Props> = ({ className }) => {
  const products = useFilteredProducts();

  if (products.length === 0)
    return (
      <h2 className="text-4xl font-semibold mb-8 col-span-3">
        По вашему запросу нет продуктов
      </h2>
    );

  return (
    <div className={cn("", className)}>
      {categories
        .filter((category) => category.id !== "0")
        .map((category) => {
          const items = products.filter(
            (product) => product.category === category.id
          );

          return (
            <ProductsGroupList
              products={items}
              category={category}
              key={category.id}
            />
          );
        })}
    </div>
  );
};
