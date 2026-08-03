export type Car = {
  id: string;
  model: string;
  isAvailable: boolean;
  price: number;
  imageUrl: string;
  category: "Hatch" | "SUV" | "Minivan";
};
