export interface MenuItem {
    id: string;
    name: string;
    nameRu: string;
    description: string;
    descriptionRu: string;
    price: number;
    image: string;
    category: string;
    popular?: boolean;
    spicy?: boolean;
  }
  
  export interface Category {
    id: string;
    name: string;
    nameRu: string;
    emoji: string;
  }
  
  export const categories: Category[] = [
    { id: "all", name: "All", nameRu: "Все", emoji: "✦" },
    { id: "breakfast", name: "Breakfast", nameRu: "Завтраки", emoji: "☀️" },
    { id: "soups", name: "Soups", nameRu: "Супы", emoji: "🍲" },
    { id: "mains", name: "Mains", nameRu: "Основные", emoji: "🍽️" },
    { id: "drinks", name: "Drinks", nameRu: "Напитки", emoji: "☕" },
    { id: "desserts", name: "Desserts", nameRu: "Десерты", emoji: "🍰" },
  ];
  
  export const menuItems: MenuItem[] = [
    // Breakfast
    {
      id: "b1",
      name: "Avocado Toast",
      nameRu: "Тост с авокадо",
      description: "Sourdough bread, smashed avocado, poached eggs, microgreens",
      descriptionRu: "Хлеб на закваске, авокадо, яйца пашот, микрозелень",
      price: 890,
      image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400&q=80",
      category: "breakfast",
      popular: true,
    },
    {
      id: "b2",
      name: "Granola Bowl",
      nameRu: "Гранола боул",
      description: "Homemade granola, seasonal fruits, Greek yogurt, honey",
      descriptionRu: "Домашняя гранола, сезонные фрукты, греческий йогурт, мёд",
      price: 650,
      image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&q=80",
      category: "breakfast",
    },
    {
      id: "b3",
      name: "Eggs Benedict",
      nameRu: "Яйца Бенедикт",
      description: "English muffin, ham, poached eggs, hollandaise sauce",
      descriptionRu: "Английский маффин, ветчина, яйца пашот, голландский соус",
      price: 990,
      image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&q=80",
      category: "breakfast",
      popular: true,
    },
    // Soups
    {
      id: "s1",
      name: "Tom Yum",
      nameRu: "Том Ям",
      description: "Thai spicy soup with shrimp, lemongrass, galangal, kaffir lime",
      descriptionRu: "Тайский острый суп с креветками, лемонграссом, галангалом",
      price: 750,
      image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80",
      category: "soups",
      spicy: true,
      popular: true,
    },
    {
      id: "s2",
      name: "Cream of Mushroom",
      nameRu: "Крем-суп из грибов",
      description: "Wild mushrooms, cream, truffle oil, crispy shallots",
      descriptionRu: "Лесные грибы, сливки, трюфельное масло, хрустящий лук-шалот",
      price: 620,
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80",
      category: "soups",
    },
    {
      id: "s3",
      name: "French Onion",
      nameRu: "Французский луковый",
      description: "Caramelized onions, beef broth, croutons, Gruyère cheese",
      descriptionRu: "Карамелизированный лук, говяжий бульон, крутоны, сыр Грюйер",
      price: 680,
      image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=400&q=80",
      category: "soups",
    },
    // Mains
    {
      id: "m1",
      name: "Ribeye Steak",
      nameRu: "Стейк Рибай",
      description: "350g prime beef, herb butter, roasted potatoes, asparagus",
      descriptionRu: "350г мраморная говядина, травяное масло, печёный картофель, спаржа",
      price: 2800,
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80",
      category: "mains",
      popular: true,
    },
    {
      id: "m2",
      name: "Salmon Teriyaki",
      nameRu: "Лосось Терияки",
      description: "Atlantic salmon fillet, teriyaki glaze, jasmine rice, bok choy",
      descriptionRu: "Филе атлантического лосося, глазурь терияки, жасминовый рис, бок чой",
      price: 1650,
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80",
      category: "mains",
    },
    {
      id: "m3",
      name: "Truffle Pasta",
      nameRu: "Паста с трюфелем",
      description: "Handmade tagliatelle, black truffle, parmesan, sage butter",
      descriptionRu: "Домашняя тальятелле, чёрный трюфель, пармезан, масло с шалфеем",
      price: 1890,
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80",
      category: "mains",
      popular: true,
    },
    {
      id: "m4",
      name: "Spicy Ramen",
      nameRu: "Острый Рамен",
      description: "Rich pork broth, chashu, soft egg, nori, bamboo shoots",
      descriptionRu: "Насыщенный свиной бульон, тясю, мягкое яйцо, нори, ростки бамбука",
      price: 1100,
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80",
      category: "mains",
      spicy: true,
    },
    // Drinks
    {
      id: "d1",
      name: "Espresso",
      nameRu: "Эспрессо",
      description: "Single origin Ethiopian Yirgacheffe, double shot",
      descriptionRu: "Моносорт эфиопский Иргачеффе, двойной шот",
      price: 220,
      image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=80",
      category: "drinks",
    },
    {
      id: "d2",
      name: "Matcha Latte",
      nameRu: "Матча латте",
      description: "Ceremonial grade matcha, oat milk, light sweetness",
      descriptionRu: "Церемониальный маття, овсяное молоко, лёгкая сладость",
      price: 380,
      image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80",
      category: "drinks",
      popular: true,
    },
    {
      id: "d3",
      name: "Fresh Lemonade",
      nameRu: "Свежий лимонад",
      description: "Squeezed lemons, mint, sparkling water, cane sugar",
      descriptionRu: "Выжатые лимоны, мята, газированная вода, тростниковый сахар",
      price: 290,
      image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80",
      category: "drinks",
    },
    // Desserts
    {
      id: "des1",
      name: "Tiramisu",
      nameRu: "Тирамису",
      description: "Mascarpone cream, espresso-soaked ladyfingers, cocoa dust",
      descriptionRu: "Крем маскарпоне, печенье савоярди в эспрессо, какао",
      price: 520,
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80",
      category: "desserts",
      popular: true,
    },
    {
      id: "des2",
      name: "Crème Brûlée",
      nameRu: "Крем-брюле",
      description: "Vanilla custard with caramelized sugar crust, fresh berries",
      descriptionRu: "Ванильный крем с карамельной корочкой, свежие ягоды",
      price: 480,
      image: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=400&q=80",
      category: "desserts",
    },
  ];