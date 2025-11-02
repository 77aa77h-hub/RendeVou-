export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">RendeVou</h3>
            <p className="text-amber-100">
              عالم الزيوت العطرية الفاخرة
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-amber-100">
              <li><a href="/" className="hover:text-white transition-colors">الرئيسية</a></li>
              <li><a href="/products" className="hover:text-white transition-colors">المنتجات</a></li>
              <li><a href="/consultation" className="hover:text-white transition-colors">الاستشارات</a></li>
              <li><a href="/design" className="hover:text-white transition-colors">التصاميم</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">خدماتنا</h4>
            <ul className="space-y-2 text-amber-100">
              <li><a href="/support" className="hover:text-white transition-colors">خدمة العملاء</a></li>
              <li><a href="/consultation" className="hover:text-white transition-colors">استشارات AI</a></li>
              <li><a href="/design" className="hover:text-white transition-colors">تصميم مخصص</a></li>
              <li><a href="/admin" className="hover:text-white transition-colors">لوحة الإدارة</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">تواصل معنا</h4>
            <ul className="space-y-2 text-amber-100">
              <li>البريد: info@rendevou.com</li>
              <li>الهاتف: +966 50 123 4567</li>
              <li>العنوان: الرياض، المملكة العربية السعودية</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-amber-700 mt-8 pt-8 text-center text-amber-100">
          <p>&copy; 2025 RendeVou. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
