import React from "react";
import Link from "next/link";

const NotFound = () => (
  <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-gray-900 px-4">
    <div className="flex flex-col items-center gap-4">
      <div className="text-6xl sm:text-8xl font-bold text-blue-600 dark:text-blue-400">404</div>
      <div className="text-xl sm:text-2xl font-semibold text-gray-700 dark:text-gray-200 text-center">Halaman tidak ditemukan</div>
      <Link href="/" className="mt-4">
        <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-base shadow transition">Kembali ke Beranda</button>
      </Link>
    </div>
  </div>
);

export default NotFound;
