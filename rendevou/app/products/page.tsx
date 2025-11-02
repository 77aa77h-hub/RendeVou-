'use client';

import { useState } from 'react';
import Link from 'next/link';
import { products } from '@/lib/data';

export default function ProductsPage() {
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesFilter = filter === 'all' || product.category === filter;
    const matchesSearch = product.nameAr.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.descriptionAr.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-amber-800 to-orange-700 bg-clip-text text-transparent">
          منتجاتنا
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12">
          اكتشف مجموعتنا الفاخرة من الزيوت العطرية الطبيعية
        </p>

        <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="w-full md:w-96">
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border-2 border-amber-200 focus:border-amber-500 focus:outline-none"
            />
          </div>
          
          <div className="flex gap-2 flex-wrap justify-center">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white'
                  : 'bg-white text-gray-700 border-2 border-amber-200 hover:border-amber-400'
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => setFilter('Essential Oils')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === 'Essential Oils'
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white'
                  : 'bg-white text-gray-700 border-2 border-amber-200 hover:border-amber-400'
              }`}
            >
              الزيوت العطرية
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.nameAr}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                    {product.categoryAr}
                  </span>
                  {product.inStock ? (
                    <span className="text-sm text-green-600 font-semibold">متوفر</span>
                  ) : (
                    <span className="text-sm text-red-600 font-semibold">غير متوفر</span>
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-2 text-gray-800">{product.nameAr}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{product.descriptionAr}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.scentAr.map((scent, index) => (
                    <span
                      key={index}
                      className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full"
                    >
                      {scent}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-amber-700">{product.price} ريال</span>
                  <Link
                    href={`/products/${product.id}`}
                    className="px-6 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full hover:from-amber-700 hover:to-orange-700 transition-all"
                  >
                    التفاصيل
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">لم يتم العثور على منتجات</p>
          </div>
        )}
      </div>
    </div>
  );
}
