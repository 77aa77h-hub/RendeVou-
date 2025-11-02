import { Product, Order, Customer } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Lavender Dreams',
    nameAr: 'أحلام اللافندر',
    description: 'A calming blend of pure lavender essential oil',
    descriptionAr: 'مزيج مهدئ من زيت اللافندر العطري النقي',
    price: 299,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23E6E6FA" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" font-size="20" text-anchor="middle" dy=".3em" fill="%234B0082"%3ELavender Dreams%3C/text%3E%3C/svg%3E',
    category: 'Essential Oils',
    categoryAr: 'الزيوت العطرية',
    inStock: true,
    featured: true,
    scent: ['Lavender', 'Floral', 'Calming'],
    scentAr: ['لافندر', 'زهري', 'مهدئ']
  },
  {
    id: '2',
    name: 'Rose Garden',
    nameAr: 'حديقة الورد',
    description: 'Luxurious rose oil with a romantic fragrance',
    descriptionAr: 'زيت ورد فاخر برائحة رومانسية',
    price: 399,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23FFB6C1" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" font-size="20" text-anchor="middle" dy=".3em" fill="%23C71585"%3ERose Garden%3C/text%3E%3C/svg%3E',
    category: 'Essential Oils',
    categoryAr: 'الزيوت العطرية',
    inStock: true,
    featured: true,
    scent: ['Rose', 'Floral', 'Romantic'],
    scentAr: ['ورد', 'زهري', 'رومانسي']
  },
  {
    id: '3',
    name: 'Sandalwood Serenity',
    nameAr: 'صفاء خشب الصندل',
    description: 'Warm and woody sandalwood essence',
    descriptionAr: 'جوهر خشب الصندل الدافئ والخشبي',
    price: 449,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23DEB887" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" font-size="20" text-anchor="middle" dy=".3em" fill="%238B4513"%3ESandalwood%3C/text%3E%3C/svg%3E',
    category: 'Essential Oils',
    categoryAr: 'الزيوت العطرية',
    inStock: true,
    featured: true,
    scent: ['Sandalwood', 'Woody', 'Warm'],
    scentAr: ['خشب الصندل', 'خشبي', 'دافئ']
  },
  {
    id: '4',
    name: 'Jasmine Night',
    nameAr: 'ليلة الياسمين',
    description: 'Exotic jasmine oil for evening relaxation',
    descriptionAr: 'زيت الياسمين الغريب للاسترخاء المسائي',
    price: 349,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23F0E68C" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" font-size="20" text-anchor="middle" dy=".3em" fill="%23556B2F"%3EJasmine Night%3C/text%3E%3C/svg%3E',
    category: 'Essential Oils',
    categoryAr: 'الزيوت العطرية',
    inStock: true,
    featured: false,
    scent: ['Jasmine', 'Floral', 'Exotic'],
    scentAr: ['ياسمين', 'زهري', 'غريب']
  },
  {
    id: '5',
    name: 'Citrus Burst',
    nameAr: 'انفجار الحمضيات',
    description: 'Energizing blend of orange and lemon oils',
    descriptionAr: 'مزيج منشط من زيوت البرتقال والليمون',
    price: 279,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23FFA500" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" font-size="20" text-anchor="middle" dy=".3em" fill="%23FF4500"%3ECitrus Burst%3C/text%3E%3C/svg%3E',
    category: 'Essential Oils',
    categoryAr: 'الزيوت العطرية',
    inStock: true,
    featured: true,
    scent: ['Citrus', 'Fresh', 'Energizing'],
    scentAr: ['حمضيات', 'منعش', 'منشط']
  },
  {
    id: '6',
    name: 'Peppermint Fresh',
    nameAr: 'نعناع منعش',
    description: 'Cool and refreshing peppermint oil',
    descriptionAr: 'زيت نعناع بارد ومنعش',
    price: 259,
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%2398FB98" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" font-size="20" text-anchor="middle" dy=".3em" fill="%23006400"%3EPeppermint%3C/text%3E%3C/svg%3E',
    category: 'Essential Oils',
    categoryAr: 'الزيوت العطرية',
    inStock: true,
    featured: false,
    scent: ['Peppermint', 'Cool', 'Fresh'],
    scentAr: ['نعناع', 'بارد', 'منعش']
  }
];

export const orders: Order[] = [
  {
    id: 'ORD001',
    customerName: 'أحمد محمد',
    customerEmail: 'ahmed@example.com',
    products: [{ productId: '1', quantity: 2 }],
    total: 598,
    status: 'delivered',
    date: '2025-10-28'
  },
  {
    id: 'ORD002',
    customerName: 'فاطمة علي',
    customerEmail: 'fatima@example.com',
    products: [{ productId: '2', quantity: 1 }, { productId: '5', quantity: 1 }],
    total: 678,
    status: 'shipped',
    date: '2025-10-30'
  }
];

export const customers: Customer[] = [
  {
    id: 'CUST001',
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    phone: '+966501234567',
    orders: 5,
    totalSpent: 2450
  },
  {
    id: 'CUST002',
    name: 'فاطمة علي',
    email: 'fatima@example.com',
    phone: '+966507654321',
    orders: 3,
    totalSpent: 1890
  }
];
