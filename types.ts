
export interface Product {
  id: string;
  name: { en: string; fa: string; };
  category: string;
  priceMixed: number;
  pricePremium: number;
  image: string;
  description: { en: string; fa: string; };
  color: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: { en: string; fa: string; };
  price: number;
  quantity: number;
  selectionType: 'mixed' | 'premium';
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string; // Used for mobile/identifier
  totalSpent: number;
  orders: number;
  lastPurchase: string;
  loyaltyLevel: 'Bronze' | 'Silver' | 'Gold';
  points: number;
  referralCode: string;
  referredBy?: string;
  walletBalance: number;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  type: 'income' | 'expense';
  description: string;
  category: 'sale' | 'purchase' | 'salary' | 'marketing';
}

export interface SaleRecord {
  id: string;
  date: string;
  amount: number;
  itemsCount: number;
}

export interface BlogPost {
  id: string;
  title: { en: string; fa: string; };
  excerpt: { en: string; fa: string; };
  image: string;
  date: string;
  author: string;
}
