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
    image: "https://picsum.photos/300?1",
  },
  {
    id: "mountain-boot",
    name: "Mountain Boot",
    price: 499,
    description: "Strong hiking boots.",
    category: "Boots",
    image: "https://picsum.photos/300?2",
  },
  {
    id: "urban-sneaker",
    name: "Urban Sneaker",
    price: 199,
    description: "Casual sneakers.",
    category: "Sneakers",
    image: "https://picsum.photos/300?3",
  },
  {
    id: "classic-sandal",
    name: "Classic Sandal",
    price: 149,
    description: "Lightweight sandals.",
    category: "Sandals",
    image: "https://picsum.photos/300?4",
  },
  {
    id: "sport-slipper",
    name: "Sport Slipper",
    price: 99,
    description: "Everyday slippers.",
    category: "Slippers",
    image: "https://picsum.photos/300?5",
  },
  {
    id: "office-formal",
    name: "Office Formal",
    price: 399,
    description: "Formal office shoes.",
    category: "Formal",
    image: "https://picsum.photos/300?6",
  },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

