import { Container, Logo } from "@/shared/ui";
import type { FC } from "react";
import { Link } from "react-router-dom";

export const Footer: FC = () => {
  return (
    <footer>
      <Container className="border-t py-[30px]">
        <div className="flex gap-25 mb-[60px]">
          <Logo />
          <ul className="flex flex-col gap-2">
            <h3 className="text-xl font-medium">Меню</h3>
            <li>
              <Link to="/about-us" className="hover:opacity-80">
                О нас
              </Link>
            </li>
            <li>
              <Link to="/contacts" className="hover:opacity-80">
                Контакты
              </Link>
            </li>
            <li>
              <Link to="/vacancies" className="hover:opacity-80">
                Вакансии
              </Link>
            </li>
            <li>
              <Link to="/franchise" className="hover:opacity-80">
                Франшиза
              </Link>
            </li>
          </ul>
          <ul className="flex flex-col gap-2">
            <h3 className="text-xl font-medium">Контакты</h3>
            <li>
              <a href="/" className="hover:opacity-80">
                8 800 302-00-60
              </a>
            </li>
            <li>
              <a href="/" className="hover:opacity-80">
                feedback@pizza.com
              </a>
            </li>
          </ul>
          <ul className="flex flex-col gap-2">
            <h3 className="text-xl font-medium">Социальные сети</h3>
            <div className="flex gap-5">
              <li>
                <a href="/" className="hover:opacity-80">
                  <img src="/imgs/vk.svg" alt="ВК" />
                </a>
              </li>
              <li>
                <a href="/" className="hover:opacity-80">
                  <img src="/imgs/ok.svg" alt="Однокласники" />
                </a>
              </li>
              <li>
                <a href="/" className="hover:opacity-80">
                  <img src="/imgs/tg.svg" alt="Telegram" />
                </a>
              </li>
              <li>
                <a href="/" className="hover:opacity-80">
                  <img src="/imgs/yt.svg" alt="YouTube" />
                </a>
              </li>
            </div>
          </ul>
        </div>
        <div className="text-center text-muted-foreground">
          © 2025 ООО “Онлайн-пиццерия”
        </div>
      </Container>
    </footer>
  );
};
