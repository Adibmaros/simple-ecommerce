// components/EmptyState.tsx
"use client";

import React from "react";
import { Search } from "lucide-react";

const EmptyState: React.FC = () => {
  return (
    <div className="text-center py-12">
      <div className="max-w-md mx-auto">
        <div className="text-gray-400 mb-4">
          <Search className="w-12 h-12 mx-auto" />
        </div>
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">No products found</h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Try adjusting your search or filter criteria</p>
      </div>
    </div>
  );
};

export default EmptyState;
