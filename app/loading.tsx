import React from "react";

const Loading = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-900">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full border-4 border-blue-400 border-t-transparent w-12 h-12"></div>
      <span className="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200 text-center">Memuat data, mohon tunggu...</span>
    </div>
  </div>
);

export default Loading;
