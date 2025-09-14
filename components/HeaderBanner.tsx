// components/HeaderBanner.tsx
"use client";

import React from "react";

const HeaderBanner: React.FC = () => {
  return (
    <div className="relative w-full h-48 sm:h-[300px] mb-8 flex items-center overflow-hidden bg-gradient-to-br from-slate-50 to-gray-100">
      <img src="/header-ecommerce.jpg" alt="E-Commerce Banner" className="absolute inset-0 w-full h-full object-cover opacity-100" />
      <div className="relative z-10 flex items-center h-full w-full px-6 max-w-6xl mx-auto">
        <div className="text-left max-w-lg">
          <h1 className="text-2xl sm:text-5xl font-bold text-black mb-2 drop-shadow">Selamat Datang di OnlyU E-Commerce</h1>
          <p className="text-gray-800 sm:text-lg text-base font-mono leading-relaxed">
            Belanja mudah, cepat, aman & terpercaya.
            <br className="hidden sm:block" />
            <span className="text-gray-800">Temukan produk favoritmu di sini!</span>
          </p>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-transparent to-gray-50/30"></div>
    </div>
  );
};

export default HeaderBanner;
