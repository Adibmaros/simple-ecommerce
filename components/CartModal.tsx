// components/CartModal.tsx
"use client";

import React from "react";
import { useCartStore } from "../stores/cartStore";
import { Button } from "@/components/ui/button";
import { ShoppingCart, X } from "lucide-react";

interface CartModalProps {
  open: boolean;
  onClose: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ open, onClose }) => {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotal, checkout } = useCartStore();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-bold">Your Cart ({cart.length})</h2>
          <button className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex items-center justify-center py-12">
            <div className="text-center">
              <ShoppingCart className="w-12 h-12 mx-auto text-gray-400 mb-3" />
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <img src={item.image} alt={item.title} className="w-12 h-12 object-contain rounded flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium truncate">{item.title}</h4>
                      <p className="text-xs text-gray-500">
                        ${item.price} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="flex items-center border rounded">
                        <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} className="px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-700 text-sm" disabled={item.quantity <= 1}>
                          -
                        </button>
                        <span className="px-2 py-1 text-sm min-w-[2rem] text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-700 text-sm">
                          +
                        </button>
                      </div>
                      <Button size="sm" variant="ghost" onClick={() => removeFromCart(item.id)} className="p-1 h-8 w-8">
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-lg">Total: ${getTotal().toFixed(2)}</span>
                <Button size="sm" variant="outline" onClick={clearCart}>
                  Clear Cart
                </Button>
              </div>
              <Button className="w-full" onClick={checkout}>
                Checkout via WhatsApp
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartModal;
