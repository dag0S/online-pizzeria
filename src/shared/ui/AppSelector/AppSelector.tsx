import type { FC } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/shadcn/components/ui";
import { cn } from "@/shared/shadcn/lib";

interface IData {
  id: string;
  name: string;
}

interface Props {
  className?: string;
  data: IData[];
  placeholder: string;
  value: string;
  onValueChange: (value: string) => void;
}

export const AppSelector: FC<Props> = ({
  className,
  data,
  placeholder,
  onValueChange,
  value,
}) => {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className={cn("", className)}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {data.length > 0
            ? data.map((item) => (
                <SelectItem value={item.id} key={item.id}>
                  {item.name}
                </SelectItem>
              ))
            : "Нет данных"}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
