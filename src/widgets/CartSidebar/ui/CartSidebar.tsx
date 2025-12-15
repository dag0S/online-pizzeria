import { useState, type FC, type ReactNode } from "react";
import toast from "react-hot-toast";

import { cn } from "@/shared/shadcn/lib";
import {
  Button,
  Input,
  Label,
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/shadcn/components/ui";
import { useCart } from "@/entities/Cart";

interface Props {
  className?: string;
  children: ReactNode;
}

export const CartSidebar: FC<Props> = ({ className, children }) => {
  const [open, setOpen] = useState(false);
  const clearCart = useCart((s) => s.clear);
  const cartItems = useCart((s) => s.items);

  const handleOrder = () => {
    toast.success("Заказ офрмлен");
    clearCart();
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className={cn("", className)}>{children}</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Корзина</SheetTitle>
        </SheetHeader>
        <SheetFooter>
          <div className="grid w-full max-w-sm items-center gap-3">
            <Label htmlFor="name">Имя</Label>
            <Input placeholder="Имя" id="name" />
          </div>
          <div className="grid w-full max-w-sm items-center gap-3">
            <Label htmlFor="address">Адрес</Label>
            <Input placeholder="Адрес" id="address" />
          </div>
          <Button onClick={handleOrder} disabled={cartItems.length === 0}>
            Оформить заказ
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
