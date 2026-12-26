import chryslerPacificaImage from "../../assets/cars/chryslerpacifica.webp";
import fordFocusImage from "../../assets/cars/fordfocus.webp";
import hondaOdysseyImage from "../../assets/cars/hondaodyssey.webp";
import jeepCompassImage from "../../assets/cars/jeepcompass.webp";
import toyotaRAV4Image from "../../assets/cars/toyotarav4.webp";
import volksGolfImage from "../../assets/cars/volksgolf.webp";
import type { Car } from "../../types/car.types";

export const cars: Car[] = [
  {
    id: "01",
    model: "Volkswagen Golf",
    description:
      "Compact enough for narrow streets and tight parking spots, the Golf is a good fit for exploring central Madrid with light luggage.",
    price: 45,
    image: volksGolfImage,
    category: "Hatchback",
  },
  {
    id: "02",
    model: "Ford Focus",
    description:
      "The Focus pairs a compact body with a practical rear hatch for weekend bags. It’s the lowest daily rate in our fleet.",
    price: 40,
    image: fordFocusImage,
    category: "Hatchback",
  },
  {
    id: "03",
    model: "Toyota RAV4",
    description:
      "The RAV4 offers a raised driving position and room for luggage behind the rear seats. A practical choice for family road trips beyond Madrid.",
    price: 85,
    image: toyotaRAV4Image,
    category: "SUV",
  },
  {
    id: "04",
    model: "Jeep Compass",
    description:
      "The Compass combines a higher seating position with a compact SUV shape for trips that mix city driving and country roads.",
    price: 75,
    image: jeepCompassImage,
    category: "SUV",
  },
  {
    id: "05",
    model: "Chrysler Pacifica",
    description:
      "With three rows of seats and sliding rear doors, the Pacifica makes it easy for a group to travel together and get in and out in tight spaces.",
    price: 110,
    image: chryslerPacificaImage,
    category: "Minivan",
  },
  {
    id: "06",
    model: "Honda Odyssey",
    description:
      "The Odyssey gives families room to spread out across three rows. Fold the rear seats when you need more space for bulky luggage.",
    price: 95,
    image: hondaOdysseyImage,
    category: "Minivan",
  },
];
