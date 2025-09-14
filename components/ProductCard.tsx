// components/ProductCard.tsx
"use client";

import React from "react";
import { useCartStore } from "../stores/cartStore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star } from "lucide-react";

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

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick }) => {
  const { addToCart, cart, updateQuantity, removeFromCart } = useCartStore();

  const cartItem = cart.find((item) => item.id === product.id);

  const shortDesc = (desc: string) => (desc.length > 50 ? desc.slice(0, 50) + "..." : desc);

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 cursor-pointer" onClick={() => onProductClick(product)}>
      <CardHeader className="pb-3">
        <div className="relative overflow-hidden rounded-lg bg-gray-50 dark:bg-gray-700">
          <img src={product.image} alt={product.title} className="w-full h-32 lg:h-48 object-contain p-2 lg:p-4 group-hover:scale-105 transition-transform duration-300" />
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="text-xs capitalize bg-white/90 dark:bg-gray-800/90">
              {product.category}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div>
          <CardTitle className="text-xs lg:text-sm font-semibold line-clamp-2 min-h-[2rem] lg:min-h-[2.5rem]">{product.title}</CardTitle>
          <CardDescription className="text-xs mt-1">{shortDesc(product.description)}</CardDescription>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 lg:w-4 lg:h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-xs lg:text-sm font-medium">{product.rating?.rate?.toFixed(1) || "N/A"}</span>
            <span className="text-xs text-gray-500 hidden lg:inline">({product.rating?.count || 0})</span>
          </div>
        </div>

        <div className="space-y-2">
          <span className="text-lg lg:text-xl font-bold text-primary block">${product.price}</span>

          {/* Cart Actions - Stop event propagation to prevent modal opening */}
          <div className="w-full" onClick={(e) => e.stopPropagation()}>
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
                <ShoppingCart className="w-3 h-3 lg:w-4 lg:h-4" />
                Add to Cart
              </Button>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-1">
                  <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, Math.max(1, cartItem.quantity - 1))} disabled={cartItem.quantity <= 1} className="px-2 py-1 h-7 text-xs">
                    -
                  </Button>
                  <span className="px-2 py-1 text-xs border rounded min-w-[2rem] text-center bg-gray-50 dark:bg-gray-700">{cartItem.quantity}</span>
                  <Button size="sm" variant="outline" onClick={() => updateQuantity(product.id, cartItem.quantity + 1)} className="px-2 py-1 h-7 text-xs">
                    +
                  </Button>
                </div>
                <Button size="sm" variant="destructive" onClick={() => removeFromCart(product.id)} className="w-full text-xs">
                  Remove
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
