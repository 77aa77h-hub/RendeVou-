export interface Product {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  image: string;
  category: string;
  categoryAr: string;
  inStock: boolean;
  featured: boolean;
  scent: string[];
  scentAr: string[];
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  products: { productId: string; quantity: number }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  date: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  totalSpent: number;
}

export interface DesignRequest {
  id: string;
  customerName: string;
  customerEmail: string;
  preferences: string;
  baseScents: string[];
  status: 'pending' | 'in-progress' | 'completed';
  date: string;
}
