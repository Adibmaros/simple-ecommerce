// components/ProductFilterSidebar.tsx
"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Search } from "lucide-react";

interface ProductFilterSidebarProps {
  search: string;
  setSearch: (value: string) => void;
  minRating: string;
  setMinRating: (value: string) => void;
  selectedCategories: string[];
  setSelectedCategories: React.Dispatch<React.SetStateAction<string[]>>;
  categories: string[];
  cart: any[];
  onCartOpen: () => void;
}

const ProductFilterSidebar: React.FC<ProductFilterSidebarProps> = ({ search, setSearch, minRating, setMinRating, selectedCategories, setSelectedCategories, categories, cart, onCartOpen }) => {
  const handleCategoryChange = (cat: string) => {
    setSelectedCategories((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  };

  return (
    <aside className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-4 h-fit">
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-4">
        {/* Search */}
        <div className="mb-4">
          <label className="block text-xs font-semibold mb-2">Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-sm"
            />
          </div>
        </div>

        {/* Min Rating */}
        <div className="mb-4">
          <label className="block text-xs font-semibold mb-2">Min Rating</label>
          <input
            type="number"
            min={0}
            max={5}
            step={0.1}
            placeholder="Min Rating"
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-sm"
          />
        </div>

        {/* Categories */}
        <div>
          <label className="block text-xs font-semibold mb-2">Category</label>
          <div className="flex flex-col gap-2">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-2 text-sm capitalize">
                <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={() => handleCategoryChange(cat)} className="accent-blue-500" />
                {cat}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Button */}
      <Button variant="default" onClick={onCartOpen} className="w-full gap-2 relative">
        <ShoppingCart className="w-4 h-4" />
        Cart ({cart.length}){cart.length > 0 && <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">{cart.length}</Badge>}
      </Button>
    </aside>
  );
};

export default ProductFilterSidebar;
