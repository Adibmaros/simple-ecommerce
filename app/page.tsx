// pages/products/page.tsx
"use client";

import React, { useEffect, useState } from "react";
// import { useProductStore } from "../../stores/productStore";
// import { useCartStore } from "../../stores/cartStore";
import { useProductStore } from "@/stores/productStore";
import { useCartStore } from "@/stores/cartStore";
import { Button } from "@/components/ui/button";

// Import semua komponen yang sudah dipisah
import CartModal from "@/components/CartModal";
import ProductDetailModal from "@/components/ProductDetailModal";
import ProductFilterSidebar from "@/components/ProductFilterSidebar";
import ProductCard from "@/components/ProductCard";
import HeaderBanner from "@/components/HeaderBanner";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import EmptyState from "@/components/EmptyState";

// Interface untuk Product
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

const Page: React.FC = () => {
  const { products, setProducts, filterByTitle } = useProductStore();
  const { cart } = useCartStore();

  // States untuk loading dan error
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // States untuk filter
  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // States untuk modal
  const [cartOpen, setCartOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const dataProducts = await res.json();
        setProducts(dataProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Failed to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [setProducts]);

  // Handle product detail modal
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setDetailOpen(true);
  };

  // Ambil kategori unik dari products
  const categories = Array.from(new Set(products.map((p: any) => p.category)));

  // Filter produk
  let filteredProducts = products;
  if (search.trim()) {
    filteredProducts = filterByTitle(search);
  }
  if (selectedCategories.length > 0) {
    filteredProducts = filteredProducts.filter((p: any) => selectedCategories.includes(p.category));
  }
  if (minRating) {
    filteredProducts = filteredProducts.filter((p: any) => (p.rating?.rate ?? 0) >= parseFloat(minRating));
  }

  // Error state
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-600">
          <p>{error}</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header Banner */}
      <HeaderBanner />

      {/* Modals */}
      <CartModal open={cartOpen} onClose={() => setCartOpen(false)} />
      <ProductDetailModal open={detailOpen} product={selectedProduct} onClose={() => setDetailOpen(false)} />

      <div className="container mx-auto px-4 py-6 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filter */}
          <ProductFilterSidebar
            search={search}
            setSearch={setSearch}
            minRating={minRating}
            setMinRating={setMinRating}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            categories={categories}
            cart={cart}
            onCartOpen={() => setCartOpen(true)}
          />

          {/* Main Content */}
          <main className="flex-1">
            {loading ? (
              <LoadingSkeleton />
            ) : filteredProducts.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 lg:gap-6">
                {filteredProducts.map((product: Product) => (
                  <ProductCard key={product.id} product={product} onProductClick={handleProductClick} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Page;
