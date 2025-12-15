export interface IProduct {
  id: number;
  name: string;
  description?: string;
  image: string;
  price: number;
  category: string;
  ingredients?: number[];
}

export const products: IProduct[] = [
  {
    // Пиццы
    id: 0,
    name: "Пепперони фреш",
    image: "/imgs/products/pizza-1.avif",
    price: 629,
    category: "1",
    ingredients: [0, 1, 2, 3, 4],
  },
  {
    id: 1,
    name: "Чесночный цыпленок",
    image: "/imgs/products/pizza-2.avif",
    price: 629,
    category: "1",
    ingredients: [0, 2, 3, 6, 8],
  },
  {
    id: 2,
    name: "Терияки",
    image: "/imgs/products/pizza-3.avif",
    price: 799,
    category: "1",
    ingredients: [3, 4, 8],
  },
  {
    id: 3,
    name: "Четыре сыра",
    image: "/imgs/products/pizza-4.avif",
    price: 839,
    category: "1",
    ingredients: [0, 1, 3, 4],
  },
  {
    id: 4,
    name: "Чоризо фреш",
    image: "/imgs/products/pizza-5.avif",
    price: 619,
    category: "1",
    ingredients: [0, 8, 10, 11],
  },
  {
    id: 5,
    name: "Ветчина и сыр",
    image: "/imgs/products/pizza-6.avif",
    price: 709,
    category: "1",
    ingredients: [5, 6, 7, 8],
  },
  {
    id: 6,
    name: "Пепперони",
    image: "/imgs/products/pizza-7.avif",
    price: 789,
    category: "1",
    ingredients: [0, 1, 2, 3, 7, 9],
  },
  {
    id: 7,
    name: "Четыре сезона",
    image: "/imgs/products/pizza-8.avif",
    price: 829,
    category: "1",
    ingredients: [4, 5, 8, 11],
  },
  // Закуски
  {
    id: 8,
    name: "Ланчбокс с хреном",
    description:
      "Это блюдо с ярким характером: дерзкий сливочный соус с хреном, свиная шейка и маринованные огурчики с картошкой по-деревенски",
    image: "/imgs/products/snack-1.avif",
    price: 359,
    category: "2",
  },
  {
    id: 9,
    name: "Додстер",
    description:
      "Легендарная горячая закуска с цыпленком, томатами, моцареллой, соусом ранч в тонкой пшеничной лепешке",
    image: "/imgs/products/snack-2.avif",
    price: 249,
    category: "2",
  },
  {
    id: 10,
    name: "Картофель по-деревенски",
    description: "Дольки картофеля, запеченные в печи до хрустящей корочки",
    image: "/imgs/products/snack-1.avif",
    price: 149,
    category: "2",
  },
  {
    id: 11,
    name: "Дэнвич с говядиной",
    description:
      "Хрустящая чиабатта с ароматной пряной говядиной и цыпленком с соусами бургер и барбекю, свежими томатами и моцареллой",
    image: "/imgs/products/snack-4.avif",
    price: 319,
    category: "2",
  },
  // Кофе
  {
    id: 12,
    name: "Кофе Капучино",
    description:
      "Легендарный рецепт кофе: эспрессо, горячее молоко и плотная молочная пенка",
    image: "/imgs/products/coffee-1.avif",
    price: 179,
    category: "3",
  },
  {
    id: 13,
    name: "Кофе Латте",
    description:
      "Идеально сбалансированное сочетание кофе, увеличенной порции молока и нежнейшей пенки",
    image: "/imgs/products/coffee-2.avif",
    price: 179,
    category: "3",
  },
  {
    id: 14,
    name: "Кофе Ореховый латте",
    description: "Горячий латте с сиропом со вкусом фундука",
    image: "/imgs/products/coffee-3.avif",
    price: 169,
    category: "3",
  },
  // Напитки
  {
    id: 15,
    name: "Добрый Кола",
    image: "/imgs/products/drink-1.avif",
    price: 155,
    category: "4",
  },
  {
    id: 16,
    name: "Сок Добрый Яблоко",
    image: "/imgs/products/drink-2.avif",
    price: 279,
    category: "4",
  },
  // Коктейли
  {
    id: 17,
    name: "Классический молочный коктейль",
    description: "Это классика: молоко, мороженое и ничего лишнего",
    image: "/imgs/products/cocktail-1.avif",
    price: 225,
    category: "5",
  },
  {
    id: 18,
    name: "Клубничный молочный коктейль",
    description:
      "Не важно, какое время года на улице, этот коктейль с клубничным сиропом вернет вас в лето с одного глотка",
    image: "/imgs/products/cocktail-2.avif",
    price: 269,
    category: "5",
  },
  {
    id: 19,
    name: "Шоколадный молочный коктейль",
    description:
      "Это шок! Шоколадный молочный коктейль со сливочным мороженым и фирменным какао",
    image: "/imgs/products/cocktail-3.avif",
    price: 269,
    category: "5",
  },
  // Десерты
  {
    id: 20,
    name: "Додобоны",
    description:
      "Когда сливочное встречается с пряным, получаются горячие булочки с корицей в фирменном пломбирном соусе",
    image: "/imgs/products/dessert-1.avif",
    price: 129,
    category: "6",
  },
  {
    id: 21,
    name: "Маффин Три шоколада",
    description:
      "Кекс из натурального какао с начинкой из кубиков белого и молочного шоколада",
    image: "/imgs/products/dessert-2.avif",
    price: 100,
    category: "6",
  },
  // Соусы
  {
    id: 22,
    name: "Сырный",
    description:
      "Фирменный соус со вкусом расплавленного сыра для бортиков пиццы и горячих закусок, 25 г",
    image: "/imgs/products/sauce-1.avif",
    price: 49,
    category: "7",
  },
  {
    id: 23,
    name: "Чесночный",
    description:
      "Фирменный соус с чесночным вкусом для бортиков пиццы и горячих закусок, 25 г",
    image: "/imgs/products/sauce-2.avif",
    price: 49,
    category: "7",
  },
  {
    id: 24,
    name: "Барбекю",
    description:
      "Фирменный соус с дымным ароматом для бортиков пиццы и горячих закусок, 25 г",
    image: "/imgs/products/sauce-3.avif",
    price: 49,
    category: "7",
  },
  {
    id: 25,
    name: "Малиновое варенье",
    description: "Идеально к сырникам, 25 г",
    image: "/imgs/products/sauce-3.avif",
    price: 45,
    category: "7",
  },
];
