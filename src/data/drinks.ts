/**
 * DRINKS CATALOGUE — PLACEHOLDER ITEMS
 * Shown ONLY inside the restricted /drinks section, and only when
 * features.drinksEnabled is true. Replace with your licensed stock list
 * (brands, sizes, prices). Names here are generic placeholders.
 */

export type DrinkCategory =
  | "whisky"
  | "gin"
  | "vodka"
  | "rum"
  | "brandy"
  | "tequila"
  | "liqueur"
  | "wine-red"
  | "wine-white"
  | "sparkling"
  | "beer"
  | "cider"
  | "non-alcoholic";

export type Drink = {
  slug: string;
  name: string;
  category: DrinkCategory;
  sizeMl: number;
  abv?: number;
  price: number;
  alcoholic: boolean;
};

export const drinkCategories: { id: DrinkCategory; name: string }[] = [
  { id: "whisky", name: "Whisky" },
  { id: "gin", name: "Gin" },
  { id: "vodka", name: "Vodka" },
  { id: "rum", name: "Rum" },
  { id: "brandy", name: "Brandy & Cognac" },
  { id: "tequila", name: "Tequila" },
  { id: "liqueur", name: "Liqueurs" },
  { id: "wine-red", name: "Red Wine" },
  { id: "wine-white", name: "White & Rosé Wine" },
  { id: "sparkling", name: "Sparkling & Champagne" },
  { id: "beer", name: "Beer" },
  { id: "cider", name: "Cider" },
  { id: "non-alcoholic", name: "Non-alcoholic" },
];

export const drinks: Drink[] = [
  { slug: "blended-scotch-750", name: "Blended Scotch Whisky", category: "whisky", sizeMl: 750, abv: 40, price: 2800, alcoholic: true },
  { slug: "single-malt-700", name: "Single Malt Scotch Whisky", category: "whisky", sizeMl: 700, abv: 40, price: 6500, alcoholic: true },
  { slug: "irish-whiskey-750", name: "Irish Whiskey", category: "whisky", sizeMl: 750, abv: 40, price: 3400, alcoholic: true },
  { slug: "london-dry-gin-750", name: "London Dry Gin", category: "gin", sizeMl: 750, abv: 40, price: 2600, alcoholic: true },
  { slug: "pink-gin-700", name: "Pink Gin", category: "gin", sizeMl: 700, abv: 37.5, price: 2900, alcoholic: true },
  { slug: "premium-vodka-750", name: "Premium Vodka", category: "vodka", sizeMl: 750, abv: 40, price: 2400, alcoholic: true },
  { slug: "dark-rum-750", name: "Dark Rum", category: "rum", sizeMl: 750, abv: 40, price: 2300, alcoholic: true },
  { slug: "vsop-cognac-700", name: "VSOP Cognac", category: "brandy", sizeMl: 700, abv: 40, price: 7800, alcoholic: true },
  { slug: "brandy-750", name: "Brandy", category: "brandy", sizeMl: 750, abv: 38, price: 1900, alcoholic: true },
  { slug: "blanco-tequila-700", name: "Blanco Tequila", category: "tequila", sizeMl: 700, abv: 38, price: 4200, alcoholic: true },
  { slug: "cream-liqueur-750", name: "Cream Liqueur", category: "liqueur", sizeMl: 750, abv: 17, price: 2700, alcoholic: true },
  { slug: "cabernet-750", name: "Cabernet Sauvignon", category: "wine-red", sizeMl: 750, abv: 13.5, price: 1800, alcoholic: true },
  { slug: "sweet-red-750", name: "Sweet Red Wine", category: "wine-red", sizeMl: 750, abv: 12, price: 1300, alcoholic: true },
  { slug: "sauvignon-blanc-750", name: "Sauvignon Blanc", category: "wine-white", sizeMl: 750, abv: 12.5, price: 1700, alcoholic: true },
  { slug: "rose-750", name: "Rosé", category: "wine-white", sizeMl: 750, abv: 12, price: 1600, alcoholic: true },
  { slug: "brut-sparkling-750", name: "Brut Sparkling Wine", category: "sparkling", sizeMl: 750, abv: 12, price: 2500, alcoholic: true },
  { slug: "lager-6x500", name: "Lager (6 × 500ml)", category: "beer", sizeMl: 3000, abv: 4.5, price: 1500, alcoholic: true },
  { slug: "stout-6x500", name: "Stout (6 × 500ml)", category: "beer", sizeMl: 3000, abv: 6, price: 1600, alcoholic: true },
  { slug: "apple-cider-6x330", name: "Apple Cider (6 × 330ml)", category: "cider", sizeMl: 1980, abv: 4.5, price: 1400, alcoholic: true },
  { slug: "na-sparkling-grape-750", name: "Sparkling Grape (alcohol-free)", category: "non-alcoholic", sizeMl: 750, price: 1100, alcoholic: false },
  { slug: "tonic-water-6", name: "Tonic Water (6 × 300ml)", category: "non-alcoholic", sizeMl: 1800, price: 600, alcoholic: false },
];
