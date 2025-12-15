import type { FC } from "react";

import { cn } from "@/shared/shadcn/lib";
import { ingredients, type IProduct } from "@/shared/data";
import { Button } from "@/shared/shadcn/components/ui";
import { useCart } from "@/entities/Cart";
import toast from "react-hot-toast";

interface Props {
  className?: string;
  product: IProduct;
}

export const ProductCard: FC<Props> = ({ className, product }) => {
  const descriptionText = product.description
    ? product.description
    : product.ingredients && product.ingredients.length > 0
    ? product.ingredients
        .map(
          (id) =>
            ingredients.find((ingredient) => ingredient.id === id)?.name || ""
        )
        .map((name, index) => (index === 0 ? name : name.toLowerCase()))
        .join(", ")
    : "Нет описания";

  const addItem = useCart((s) => s.addItem);
  const cartItems = useCart((s) => s.items);

  const handleAddItem = () => {
    addItem(product);
    toast.success("Продукт добавлен в корзину");
  };

  return (
    <div className={cn("flex flex-col justify-between gap-2", className)}>
      <div className="flex flex-col gap-2">
        <img
          src={product.image}
          alt={product.name}
          className="transition ease-in-out hover:translate-y-1"
        />
        <h3 className="text-2xl font-medium">{product.name}</h3>
        <div className="line-clamp-3 text-muted-foreground text-sm">
          {descriptionText}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="font-medium text-xl">от {product.price} ₽</div>
        <Button
          variant="secondary"
          className="w-full"
          onClick={handleAddItem}
          disabled={cartItems.some((item) => item.product.id === product.id)}
        >
          Добавить в корзину
        </Button>
      </div>
    </div>
  );
};
