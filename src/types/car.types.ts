export type CarCategory = "Hatch" | "SUV" | "Minivan";

export type Car = {
  id: string;
  model: string;
  isAvailable: boolean;
  price: number;
  image: string;
  category: CarCategory;
};
