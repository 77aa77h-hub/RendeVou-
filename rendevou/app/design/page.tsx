'use client';

import { useState } from 'react';

export default function DesignPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferences: '',
    baseScents: [] as string[],
    intensity: 'medium',
    purpose: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const availableScents = [
    { id: 'lavender', name: 'لافندر', nameEn: 'Lavender' },
    { id: 'rose', name: 'ورد', nameEn: 'Rose' },
    { id: 'sandalwood', name: 'خشب الصندل', nameEn: 'Sandalwood' },
    { id: 'jasmine', name: 'ياسمين', nameEn: 'Jasmine' },
    { id: 'citrus', name: 'حمضيات', nameEn: 'Citrus' },
    { id: 'peppermint', name: 'نعناع', nameEn: 'Peppermint' },
    { id: 'vanilla', name: 'فانيليا', nameEn: 'Vanilla' },
    { id: 'musk', name: 'مسك', nameEn: 'Musk' }
  ];

  const toggleScent = (scentId: string) => {
    setFormData(prev => ({
      ...prev,
      baseScents: prev.baseScents.includes(scentId)
        ? prev.baseScents.filter(s => s !== scentId)
        : [...prev.baseScents, scentId]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-4 text-gray-800">تم استلام طلبك بنجاح!</h2>
            <p className="text-xl text-gray-600 mb-6">
              شكراً لك {formData.name}! سيتواصل معك فريقنا خلال 24 ساعة لمناقشة تفاصيل تصميمك المخصص.
            </p>
            <div className="bg-amber-50 p-6 rounded-xl mb-6">
              <h3 className="font-bold text-gray-800 mb-3">ملخص طلبك:</h3>
              <div className="text-right space-y-2 text-gray-700">
                <p><span className="font-semibold">الروائح المختارة:</span> {formData.baseScents.length} روائح</p>
                <p><span className="font-semibold">قوة العطر:</span> {formData.intensity === 'light' ? 'خفيف' : formData.intensity === 'medium' ? 'متوسط' : 'قوي'}</p>
                <p><span className="font-semibold">الغرض:</span> {formData.purpose}</p>
              </div>
            </div>
            <button
              onClick={() => setSubmitted(false)}
              className="px-8 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full hover:from-amber-700 hover:to-orange-700 transition-all"
            >
              تصميم عطر آخر
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-8 bg-gradient-to-r from-amber-800 to-orange-700 bg-clip-text text-transparent">
          تصميم عطرك الخاص
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12">
          صمم عطراً فريداً يعكس شخصيتك وذوقك الخاص
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-amber-100">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-xl font-bold">1</span>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">اختر الروائح</h3>
            <p className="text-gray-600">اختر من 2-4 روائح أساسية لعطرك</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border border-amber-100">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-xl font-bold">2</span>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">حدد التفاصيل</h3>
            <p className="text-gray-600">اختر قوة العطر والغرض من الاستخدام</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg border border-amber-100">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-xl font-bold">3</span>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">استلم عطرك</h3>
            <p className="text-gray-600">سنصنع عطرك خلال 5-7 أيام عمل</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">الاسم الكامل *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none"
                  placeholder="أدخل اسمك"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">البريد الإلكتروني *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none"
                  placeholder="example@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">رقم الهاتف *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none"
                placeholder="+966 5X XXX XXXX"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-3">
                اختر الروائح الأساسية * (2-4 روائح)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {availableScents.map((scent) => (
                  <button
                    key={scent.id}
                    type="button"
                    onClick={() => toggleScent(scent.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.baseScents.includes(scent.id)
                        ? 'border-amber-500 bg-amber-50 text-amber-700'
                        : 'border-gray-200 hover:border-amber-300'
                    }`}
                  >
                    <div className="font-semibold">{scent.name}</div>
                    <div className="text-xs text-gray-500">{scent.nameEn}</div>
                  </button>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-2">
                تم اختيار {formData.baseScents.length} من 4 روائح
              </p>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-3">قوة العطر *</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'light', label: 'خفيف', desc: 'رائحة ناعمة' },
                  { value: 'medium', label: 'متوسط', desc: 'متوازن' },
                  { value: 'strong', label: 'قوي', desc: 'رائحة قوية' }
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, intensity: option.value })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.intensity === option.value
                        ? 'border-amber-500 bg-amber-50 text-amber-700'
                        : 'border-gray-200 hover:border-amber-300'
                    }`}
                  >
                    <div className="font-semibold">{option.label}</div>
                    <div className="text-xs text-gray-500">{option.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">الغرض من الاستخدام *</label>
              <select
                required
                value={formData.purpose}
                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none"
              >
                <option value="">اختر الغرض</option>
                <option value="daily">استخدام يومي</option>
                <option value="special">مناسبات خاصة</option>
                <option value="relaxation">الاسترخاء</option>
                <option value="energy">زيادة الطاقة</option>
                <option value="romantic">أجواء رومانسية</option>
                <option value="meditation">التأمل</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">ملاحظات إضافية</label>
              <textarea
                value={formData.preferences}
                onChange={(e) => setFormData({ ...formData, preferences: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 border-2 border-amber-200 rounded-lg focus:border-amber-500 focus:outline-none"
                placeholder="أخبرنا عن تفضيلاتك الخاصة أو أي ملاحظات أخرى..."
              />
            </div>

            <div className="bg-amber-50 p-6 rounded-xl">
              <h3 className="font-bold text-gray-800 mb-2">معلومات مهمة:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• مدة التصنيع: 5-7 أيام عمل</li>
                <li>• السعر يبدأ من 599 ريال حسب التركيبة</li>
                <li>• توصيل مجاني لجميع أنحاء المملكة</li>
                <li>• ضمان استرجاع خلال 14 يوم</li>
              </ul>
            </div>

            <button
              type="submit"
              disabled={formData.baseScents.length < 2 || formData.baseScents.length > 4}
              className="w-full py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-bold text-lg hover:from-amber-700 hover:to-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              إرسال الطلب
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
