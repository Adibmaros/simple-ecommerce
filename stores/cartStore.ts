import { create } from "zustand";

type CartItem = {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
};

type CartStore = {
  cart: CartItem[];
  addToCart: (product: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  checkout: () => void;
};

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],
  addToCart: (product) => {
    set((state) => {
      const exists = state.cart.find((item) => item.id === product.id);
      if (exists) {
        return {
          cart: state.cart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)),
        };
      }
      return {
        cart: [...state.cart, { ...product, quantity: 1 }],
      };
    });
  },
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),
  updateQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) => (item.id === id ? { ...item, quantity } : item)),
    })),
  clearCart: () => set({ cart: [] }),
  getTotal: () => get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
  checkout: () => {
    const cart = get().cart;
    if (cart.length === 0) return;
    const lines = cart.map((item) => `- ${item.title} x${item.quantity} @ Rp${item.price} = Rp${item.price * item.quantity}`);
    const total = get().getTotal();
    const message = `Halo, saya ingin order:\n` + lines.join("\n") + `\nTotal: Rp${total}`;
    const waNumber = "6281368859389"; // gunakan format internasional tanpa +
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
  },
}));
