import type { FC } from "react";
import { Link } from "react-router-dom";
import { LogIn } from "lucide-react";

import { Container, Logo } from "@/shared/ui";
import { Button } from "@/shared/shadcn/components/ui";

export const Header: FC = () => {
  return (
    <header className="h-[88px] flex bg-white relative z-20">
      <Container className="flex justify-between items-center gap-[30px]">
        <Logo />
        <ul className="flex items-center gap-[30px]">
          <li>
            <Link to="/about-us" className="hover:opacity-70">
              О нас
            </Link>
          </li>
          <li>
            <Link to="/contacts" className="hover:opacity-70">
              Контакты
            </Link>
          </li>
          <li>
            <Link to="/login">
              <Button variant="secondary">
                Войти <LogIn />
              </Button>
            </Link>
          </li>
        </ul>
      </Container>
    </header>
  );
};
