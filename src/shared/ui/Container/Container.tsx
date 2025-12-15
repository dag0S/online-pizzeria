import type { FC, ReactNode } from "react";

import { cn } from "@/shared/shadcn/lib";

interface Props {
  children?: ReactNode;
  className?: string;
}

export const Container: FC<Props> = ({ children, className }) => {
  return (
    <div className={cn("max-w-[1204px] w-full mx-auto px-3", className)}>{children}</div>
  );
};
