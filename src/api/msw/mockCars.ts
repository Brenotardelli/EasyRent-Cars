import chryslerPacificaImage from "../../assets/cars/chryslerPacifica.png";
import fordFocusImage from "../../assets/cars/fordFocus.png";
import hondaOdysseyImage from "../../assets/cars/hondaOdyssey.png";
import jeepCompassImage from "../../assets/cars/jeepCompass.png";
import toyotaRAV4Image from "../../assets/cars/toyotaRAV4.png";
import volksGolfImage from "../../assets/cars/volksGolf.png";
import type { Car } from "../../types/car.types";

export const cars: Car[] = [
  {
    id: "01",
    model: "Volkswagen Golf",
    isAvailable: true,
    price: 45,
    image: volksGolfImage,
    category: "Hatch",
  },
  {
    id: "02",
    model: "Ford Focus",
    isAvailable: false,
    price: 40,
    image: fordFocusImage,
    category: "Hatch",
  },
  {
    id: "03",
    model: "Toyota RAV4",
    isAvailable: true,
    price: 85,
    image: toyotaRAV4Image,
    category: "SUV",
  },
  {
    id: "04",
    model: "Jeep Compass",
    isAvailable: false,
    price: 75,
    image: jeepCompassImage,
    category: "SUV",
  },
  {
    id: "05",
    model: "Chrysler Pacifica",
    isAvailable: true,
    price: 110,
    image: chryslerPacificaImage,
    category: "Minivan",
  },
  {
    id: "06",
    model: "Honda Odyssey",
    isAvailable: false,
    price: 95,
    image: hondaOdysseyImage,
    category: "Minivan",
  },
];
