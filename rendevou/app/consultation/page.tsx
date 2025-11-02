import AIChat from '@/components/AIChat';

export default function ConsultationPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-amber-800 to-orange-700 bg-clip-text text-transparent">
          الاستشارات العطرية
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12">
          احصل على استشارة مخصصة من خبير الذكاء الاصطناعي لدينا
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-amber-100">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">كيف نساعدك؟</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-amber-700 text-sm">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">اختيار العطر المناسب</h3>
                    <p className="text-gray-600 text-sm">نساعدك في اختيار الزيت العطري المثالي حسب شخصيتك واحتياجاتك</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-amber-700 text-sm">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">مزج الروائح</h3>
                    <p className="text-gray-600 text-sm">نصائح احترافية لمزج الزيوت العطرية وإنشاء تركيبات فريدة</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-amber-700 text-sm">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">الاستخدامات العلاجية</h3>
                    <p className="text-gray-600 text-sm">معلومات عن الفوائد الصحية والعلاجية للزيوت العطرية</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-amber-700 text-sm">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">المناسبات الخاصة</h3>
                    <p className="text-gray-600 text-sm">اقتراحات للعطور المناسبة للمناسبات والفصول المختلفة</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-100">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">لماذا استشاراتنا مميزة؟</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">ذكاء اصطناعي متقدم</h3>
                    <p className="text-gray-600 text-sm">تقنية AI حديثة لتحليل تفضيلاتك</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">متاح دائماً</h3>
                    <p className="text-gray-600 text-sm">خدمة 24/7 بدون انتظار</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">مجاني تماماً</h3>
                    <p className="text-gray-600 text-sm">استشارات غير محدودة بدون رسوم</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <AIChat />
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-amber-100">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">أسئلة شائعة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-gray-800 mb-2">كيف أختار العطر المناسب؟</h3>
              <p className="text-gray-600 text-sm">اسأل مساعدنا الذكي عن تفضيلاتك وسيقترح عليك أفضل الخيارات</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-2">هل الاستشارة مجانية؟</h3>
              <p className="text-gray-600 text-sm">نعم، جميع الاستشارات مجانية تماماً وغير محدودة</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-2">هل يمكنني طلب تصميم مخصص؟</h3>
              <p className="text-gray-600 text-sm">بالتأكيد! يمكنك زيارة صفحة التصاميم لإنشاء عطرك الخاص</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 mb-2">كم يستغرق الرد؟</h3>
              <p className="text-gray-600 text-sm">الردود فورية بفضل تقنية الذكاء الاصطناعي المتقدمة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
