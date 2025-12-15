import { Button } from "@/shared/shadcn/components/ui";
import type { FC } from "react";
import { Link } from "react-router-dom";

export const NotFoundPage: FC = () => {
  return (
    <div className="flex items-center justify-center bg-gray-50 py-24 -mb-14">
      <div className="max-w-3xl w-full text-center">
        <div className="flex flex-col md:flex-row items-center gap-8 bg-white rounded-2xl p-8 shadow-lg">
          <div className="shrink-0">
            <img
              src="/imgs/products/pizza-1.avif"
              alt="Вращающаяся пицца"
              className="w-40 h-40 md:w-56 md:h-56 object-contain animate-spin"
              style={{ animationDuration: "6s" }}
            />
          </div>
          <div className="text-left md:text-left">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2">
              Страница в разработке
            </h1>
            <p className="text-gray-600 mb-6">
              Мы готовим для тебя свежие фичи и вкусные обновления. Скоро всё
              будет готово!
            </p>
            <div className="flex gap-3">
              <Link to="/">
                <Button>На главную</Button>
              </Link>

              <Link to="/">
                <Button variant="outline">Посмотреть меню</Button>
              </Link>
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-400 mt-6">
          Если нужна помощь — не напиши нам в поддержку.
        </p>
      </div>
    </div>
  );
};
