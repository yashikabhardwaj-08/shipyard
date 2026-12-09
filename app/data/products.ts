export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 299,
    description: "Comfortable running shoes.",
    category: "Shoes",
    image: "/products/wave-runner.jpg",
  },
  {
    id: "mountain-boot",
    name: "Mountain Boot",
    price: 499,
    description: "Strong hiking boots.",
    category: "Boots",
    image: "/products/mountain-boot.jpg",
  },
  {
    id: "urban-sneaker",
    name: "Urban Sneaker",
    price: 199,
    description: "Casual sneakers.",
    category: "Sneakers",
    image: "/products/urban-sneaker.jpg",
  },
  {
    id: "classic-sandal",
    name: "Classic Sandal",
    price: 149,
    description: "Lightweight sandals.",
    category: "Sandals",
    image: "/products/classic-sandal.jpg",
  },
  {
    id: "sport-slipper",
    name: "Sport Slipper",
    price: 99,
    description: "Everyday slippers.",
    category: "Slippers",
    image: "/products/sport-slipper.jpg",
  },
  {
    id: "office-formal",
    name: "Office Formal",
    price: 399,
    description: "Formal office shoes.",
    category: "Formal",
    image: "/products/office-formal.jpg",
  },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

