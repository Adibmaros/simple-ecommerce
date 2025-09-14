// components/ProductDetailModal.tsx
"use client";

import React from "react";
import { useCartStore } from "../stores/cartStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star, X } from "lucide-react";

interface Product {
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
}

interface ProductDetailModalProps {
  open: boolean;
  product: Product | null;
  onClose: () => void;
}

const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ open, product, onClose }) => {
  const { addToCart, cart, updateQuantity, removeFromCart } = useCartStore();

  if (!open || !product) return null;

  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-[95vw] max-w-md sm:max-w-lg md:max-w-xl p-6 relative">
        <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-700" onClick={onClose}>
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center gap-4">
          <img src={product.image} alt={product.title} className="w-32 h-32 object-contain rounded" />
          <h2 className="text-lg font-bold text-center">{product.title}</h2>

          <Badge variant="secondary" className="capitalize">
            {product.category}
          </Badge>

          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{product.rating?.rate?.toFixed(1) || "N/A"}</span>
            <span className="text-xs text-gray-500">({product.rating?.count || 0})</span>
          </div>

          <span className="text-xl font-bold text-primary">${product.price}</span>
          <p className="text-sm text-gray-700 dark:text-gray-300 text-center">{product.description}</p>

          <div className="w-full mt-4">
            {!cartItem ? (
              <Button
                size="sm"
                className="w-full gap-2 text-xs lg:text-sm"
                onClick={() =>
                  addToCart({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                  })
                }
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </Button>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-1 justify-center">
                  <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, Math.max(1, cartItem.quantity - 1))} disabled={cartItem.quantity <= 1} className="px-2 py-1 h-7 text-xs">
                    -
                  </Button>
                  <span className="px-2 py-1 text-xs border rounded min-w-[2rem] text-center bg-gray-50 dark:bg-gray-700">{cartItem.quantity}</span>
                  <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, cartItem.quantity + 1)} className="px-2 py-1 h-7 text-xs">
                    +
                  </Button>
                </div>
                <Button size="sm" variant="destructive" onClick={() => removeFromCart(product.id)} className="w-full text-xs">
                  Remove from Cart
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
