import { create } from "zustand";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
};

type ProductStore = {
  products: Product[];
  setProducts: (products: Product[]) => void;
  filterByRating: (minRating: number) => Product[];
  filterByTitle: (search: string) => Product[];
  filterByCategory: (category: string) => Product[];
};

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  setProducts: (products) => set({ products }),
  filterByRating: (minRating) => get().products.filter((p) => (p.rating?.rate ?? 0) >= minRating),
  filterByTitle: (search) => get().products.filter((p) => p.title.toLowerCase().includes(search.toLowerCase())),
  filterByCategory: (category) => get().products.filter((p) => p.category.toLowerCase() === category.toLowerCase()),
}));
