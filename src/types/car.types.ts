export const carCategories = ["Hatchback", "SUV", "Minivan"] as const;
export type CarCategory = (typeof carCategories)[number];

export type Car = {
  id: string;
  model: string;
  description: string;
  price: number;
  image: string;
  category: CarCategory;
};
