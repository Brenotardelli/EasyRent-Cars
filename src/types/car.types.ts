export const carCategories = ["Hatch", "SUV", "Minivan"] as const;
export type CarCategory = (typeof carCategories)[number];

export type Car = {
  id: string;
  model: string;
  isAvailable: boolean;
  price: number;
  image: string;
  category: CarCategory;
};
