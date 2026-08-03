import type { Car } from "../../types/car.types";

export const cars: Car[] = [
  {
    id: "01",
    model: "Volkswagen Golf",
    isAvailable: true,
    price: 45,
    imageUrl:
      "https://e7.pngegg.com/pngimages/402/536/png-clipart-2018-volkswagen-golf-r-2017-volkswagen-golf-r-car-2015-volkswagen-golf-gti-volkswagen-compact-car-car.png",
    category: "Hatch",
  },
  {
    id: "02",
    model: "Ford Focus",
    isAvailable: false,
    price: 40,
    imageUrl:
      "https://e7.pngegg.com/pngimages/505/419/png-clipart-2017-ford-focus-2016-ford-focus-2015-ford-focus-se-car-focus-compact-car-sedan-thumbnail.png",
    category: "Hatch",
  },
  {
    id: "03",
    model: "Toyota RAV4",
    isAvailable: true,
    price: 85,
    imageUrl: "https://banner2.cleanpng.com/20180802/ilg/7623733b20cc9de153a03d82979b8725.webp",
    category: "SUV",
  },
  {
    id: "04",
    model: "Jeep Compass",
    isAvailable: false,
    price: 75,
    imageUrl: "https://www.vhv.rs/dpng/d/207-2077363_jeep-compass-2019-hd-png-download.png",
    category: "SUV",
  },
  {
    id: "05",
    model: "Chrysler Pacifica",
    isAvailable: true,
    price: 110,
    imageUrl:
      "https://e7.pngegg.com/pngimages/585/649/png-clipart-2019-chrysler-pacifica-jeep-car-minivan-vip-rent-a-car-compact-car-sedan-thumbnail.png",
    category: "Minivan",
  },
  {
    id: "06",
    model: "Honda Odyssey",
    isAvailable: false,
    price: 95,
    imageUrl:
      "https://w7.pngwing.com/pngs/195/151/png-transparent-2016-honda-odyssey-2015-honda-odyssey-2017-honda-odyssey-car-honda-compact-car-mode-of-transport-windshield.png",
    category: "Minivan",
  },
];
