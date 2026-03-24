export interface User {
  id: string;
  email: string;
  name: string;
  password?: string; // Optional for security when passing around
  address: string;
  phone: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  image: string;
  category: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  unit: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: string;
  phone: string;
  createdAt: string;
  paymentStatus: 'pending' | 'paid';
}

export interface Payment {
  id: string;
  orderId: string;
  userId: string;
  userName: string;
  amount: number;
  method: 'cash_on_delivery' | 'bank_transfer' | 'simulated_card';
  status: 'completed' | 'pending' | 'failed';
  createdAt: string;
}