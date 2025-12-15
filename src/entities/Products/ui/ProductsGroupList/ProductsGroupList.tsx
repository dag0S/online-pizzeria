import { useEffect, useRef, type FC } from "react";
import { useIntersection } from "react-use";

import { cn } from "@/shared/shadcn/lib";
import { ProductCard } from "../ProductCard/ProductCard";
import type { ICategory, IProduct } from "@/shared/data";
import { useCategoryStore } from "@/entities/Categories";

interface Props {
  className?: string;
  category: ICategory;
  products: IProduct[];
}

export const ProductsGroupList: FC<Props> = ({
  className,
  category,
  products,
}) => {
  const setActiveCategoryId = useCategoryStore((state) => state.setActiveId);
  const intersectionRef = useRef<HTMLElement | null>(null);
  // @ts-ignore
  const intersection = useIntersection(intersectionRef, {
    threshold: 0.4,
  });

  useEffect(() => {
    if (intersection?.isIntersecting) {
      setActiveCategoryId(category.id);
    }
  }, [category.id, intersection?.isIntersecting, setActiveCategoryId]);

  if (products.length === 0) return null;

  return (
    <section
      key={category.id}
      className={cn("mb-10", className)}
      ref={intersectionRef}
      id={category.name}
    >
      <h2 className="text-4xl font-semibold mb-8">{category.name}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
