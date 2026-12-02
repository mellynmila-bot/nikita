import type { Lang } from "./i18n";

export type StageId = "burgers" | "cakes" | "coffee" | "breakfast" | "smoothies" | "vegan";

// [rótulo do separador, título, texto]
export const STAGE_T: Record<Lang, Record<StageId, [string, string, string]>> = {
  pt: {
    burgers: [
      "Burgers",
      "Hambúrgueres & pepitos",
      "Hambúrgueres bem recheados, pepitos e cachorros com queijo e bacon, para quem chega com fome.",
    ],
    cakes: [
      "Bolos",
      "Bolos & sobremesas",
      "Cheesecakes, bolos e doces na vitrine. Escolhe com os olhos.",
    ],
    coffee: [
      "Café",
      "Café para todas as horas",
      "Espresso, cappuccino, latte, caramel macchiato e muito mais. O café que começa o dia e o prolonga.",
    ],
    breakfast: [
      "Pequeno-almoço",
      "Pequeno-almoço",
      "Panquecas, omeletes, ovos com bacon, tostas e iogurte com fruta. Começa o dia como deve ser.",
    ],
    smoothies: [
      "Batidos",
      "Smoothies & batidos",
      "Batidos e smoothies gelados, com chocolate, caramelo, fruta e natas.",
    ],
    vegan: [
      "Vegano",
      "Opções veganas",
      "Empanada, arepa, prego, nuggets e prato vegano. Ninguém fica de fora da mesa.",
    ],
  },
  en: {
    burgers: [
      "Burgers",
      "Burgers & pepitos",
      "Generously filled burgers, pepitos and hot dogs with cheese and bacon, for when you're hungry.",
    ],
    cakes: [
      "Cakes",
      "Cakes & desserts",
      "Cheesecakes, cakes and sweets in the display. Choose with your eyes.",
    ],
    coffee: [
      "Coffee",
      "Coffee for every hour",
      "Espresso, cappuccino, latte, caramel macchiato and more. The coffee that starts your day and stretches it.",
    ],
    breakfast: [
      "Breakfast",
      "Breakfast",
      "Pancakes, omelettes, eggs with bacon, toasts and yoghurt with fruit. Start the day right.",
    ],
    smoothies: [
      "Shakes",
      "Smoothies & shakes",
      "Iced smoothies and shakes with chocolate, caramel, fruit and whipped cream.",
    ],
    vegan: [
      "Vegan",
      "Vegan options",
      "Empanada, arepa, prego, nuggets and a vegan plate. Everyone has a seat at the table.",
    ],
  },
  de: {
    burgers: [
      "Burger",
      "Burger & Pepitos",
      "Reichlich belegte Burger, Pepitos und Hot Dogs mit Käse und Speck für den großen Hunger.",
    ],
    cakes: [
      "Kuchen",
      "Kuchen & Desserts",
      "Cheesecakes, Kuchen und Süßes in der Vitrine. Such dir etwas mit den Augen aus.",
    ],
    coffee: [
      "Kaffee",
      "Kaffee für jede Stunde",
      "Espresso, Cappuccino, Latte, Caramel Macchiato und mehr. Der Kaffee, der den Tag startet und verlängert.",
    ],
    breakfast: [
      "Frühstück",
      "Frühstück",
      "Pancakes, Omeletts, Eier mit Speck, Toasts und Joghurt mit Früchten. Ein guter Start in den Tag.",
    ],
    smoothies: [
      "Shakes",
      "Smoothies & Shakes",
      "Eiskalte Smoothies und Shakes mit Schokolade, Karamell, Früchten und Sahne.",
    ],
    vegan: [
      "Vegan",
      "Vegane Optionen",
      "Empanada, Arepa, Prego, Nuggets und ein veganer Teller. Bei uns hat jeder einen Platz am Tisch.",
    ],
  },
  es: {
    burgers: [
      "Burgers",
      "Hamburguesas y pepitos",
      "Hamburguesas bien rellenas, pepitos y perritos con queso y bacon para cuando llegas con hambre.",
    ],
    cakes: [
      "Tartas",
      "Tartas y postres",
      "Cheesecakes, tartas y dulces en la vitrina. Elige con los ojos.",
    ],
    coffee: [
      "Café",
      "Café a todas horas",
      "Espresso, cappuccino, latte, caramel macchiato y mucho más. El café que empieza el día y lo alarga.",
    ],
    breakfast: [
      "Desayuno",
      "Desayuno",
      "Tortitas, tortillas, huevos con bacon, tostadas y yogur con fruta. Empieza el día como se debe.",
    ],
    smoothies: [
      "Batidos",
      "Smoothies y batidos",
      "Smoothies y batidos helados, con chocolate, caramelo, fruta y nata.",
    ],
    vegan: [
      "Vegano",
      "Opciones veganas",
      "Empanada, arepa, prego, nuggets y plato vegano. Nadie se queda fuera de la mesa.",
    ],
  },
};
