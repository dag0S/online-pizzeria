import type { FC } from "react";
import { Link } from "react-router-dom";

import { cn } from "@/shared/shadcn/lib";

interface Props {
  className?: string;
}

export const Logo: FC<Props> = ({ className }) => {
  return (
    <Link to="/" className={cn("", className)}>
      <img src="/imgs/logo.svg" alt="Online PIZZERIA" />
    </Link>
  );
};
