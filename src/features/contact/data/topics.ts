import { products } from "@/features/products";

export const topics = [
  "A new software project",
  "Improving existing software",
  ...products.map((product) => product.name),
  "Something else",
];
