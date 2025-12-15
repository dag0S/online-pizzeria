import type { FC } from "react";

import { cn } from "@/shared/shadcn/lib";
import { categories } from "@/shared/data";
import { Container } from "@/shared/ui";
import { useCategoryStore } from "../model/store";
import { Button } from "@/shared/shadcn/components/ui";
import { ShoppingCart } from "lucide-react";
import { CartSidebar } from "@/widgets/CartSidebar";
import { useCart } from "@/entities/Cart";

interface Props {
  className?: string;
}

export const Categories: FC<Props> = ({ className }) => {
  const categoryActiveId = useCategoryStore((state) => state.activeId);
  const cartItems = useCart((s) => s.items);

  return (
    <div
      className={cn(
        "sticky top-0 z-10 bg-white/80 shadow py-3 backdrop-blur",
        className
      )}
    >
      <Container className="flex items-center justify-between gap-4">
        <div className="flex gap-4 overflow-x-auto scrollbar-none">
          {categories
            .filter((category) => category.id !== "0")
            .map((category) => (
              <a
                href={`/#${category.name}`}
                key={category.id}
                className={cn(
                  "whitespace-nowrap font-medium text-lg transition hover:text-primary",
                  categoryActiveId === category.id
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                {category.name}
              </a>
            ))}
        </div>
        <CartSidebar>
          <Button>
            Корзина {cartItems.length > 0 ? cartItems.length : <ShoppingCart />}
          </Button>
        </CartSidebar>
      </Container>
    </div>
  );
};
