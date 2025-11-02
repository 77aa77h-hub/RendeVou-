'use client';

import Link from 'next/link';
import { products } from '@/lib/data';

export default function Home() {
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-amber-100 via-orange-50 to-amber-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-800 to-orange-700 bg-clip-text text-transparent">
              مرحباً بك في RendeVou
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8">
              عالم الزيوت العطرية الفاخرة مع تقنية الذكاء الاصطناعي
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/products"
                className="px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full font-semibold hover:from-amber-700 hover:to-orange-700 transition-all transform hover:scale-105 shadow-lg"
              >
                تصفح المنتجات
              </Link>
              <Link
                href="/consultation"
                className="px-8 py-4 bg-white text-amber-700 rounded-full font-semibold hover:bg-amber-50 transition-all transform hover:scale-105 shadow-lg border-2 border-amber-600"
              >
                استشارة مجانية
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          خدماتنا المميزة
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-amber-100">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-4 mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-center mb-4 text-gray-800">روبوت ذكي</h3>
            <p className="text-gray-600 text-center">
              مساعد ذكاء اصطناعي متطور لخدمة العملاء والاستشارات على مدار الساعة
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-amber-100">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-4 mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-center mb-4 text-gray-800">تصاميم مخصصة</h3>
            <p className="text-gray-600 text-center">
              صمم عطرك الخاص بمساعدة الذكاء الاصطناعي وخبرائنا المتخصصين
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-amber-100">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-4 mx-auto">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-center mb-4 text-gray-800">جودة مضمونة</h3>
            <p className="text-gray-600 text-center">
              منتجات طبيعية 100% بأعلى معايير الجودة العالمية
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            المنتجات المميزة
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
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
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">{product.nameAr}</h3>
                  <p className="text-gray-600 mb-4">{product.descriptionAr}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-amber-700">{product.price} ريال</span>
                    <Link
                      href={`/products/${product.id}`}
                      className="px-6 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full hover:from-amber-700 hover:to-orange-700 transition-all"
                    >
                      عرض التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-block px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full font-semibold hover:from-amber-700 hover:to-orange-700 transition-all transform hover:scale-105 shadow-lg"
            >
              عرض جميع المنتجات
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-12 text-white text-center">
          <h2 className="text-4xl font-bold mb-4">هل تحتاج إلى مساعدة؟</h2>
          <p className="text-xl mb-8">روبوتنا الذكي جاهز لمساعدتك على مدار الساعة</p>
          <Link
            href="/support"
            className="inline-block px-8 py-4 bg-white text-amber-700 rounded-full font-semibold hover:bg-amber-50 transition-all transform hover:scale-105 shadow-lg"
          >
            تحدث مع الروبوت الآن
          </Link>
        </div>
      </section>
    </div>
  );
}
