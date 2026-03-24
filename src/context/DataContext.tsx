import React, { createContext, useContext, useEffect, useState } from 'react';
import { Order, Payment, Product } from '../types';
import { api } from '../lib/api';

interface DataContextType {
  products: Product[];
  orders: Order[];
  payments: Payment[];
  isLoading: boolean;
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (id: string, product: Omit<Product, 'id'>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  placeOrder: (
    orderData: Omit<Order, 'id' | 'createdAt' | 'status' | 'paymentStatus'>,
    paymentMethod: Payment['method']
  ) => Promise<Order>;
  updateOrderStatus: (id: string, status: Order['status']) => Promise<void>;
  getOrdersByUser: (userId: string) => Order[];
  getPaymentsByUser: (userId: string) => Payment[];
  refreshData: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshData = async () => {
    const [fetchedProducts, fetchedOrders, fetchedPayments] = await Promise.all([
      api.get<Product[]>('/products'),
      api.get<Order[]>('/orders'),
      api.get<Payment[]>('/payments')
    ]);

    setProducts(fetchedProducts);
    setOrders(fetchedOrders);
    setPayments(fetchedPayments);
  };

  useEffect(() => {
    const load = async () => {
      try {
        await refreshData();
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, []);

  const addProduct = async (productData: Omit<Product, 'id'>) => {
    const newProduct = await api.post<Product>('/products', productData);
    setProducts((prev) => [...prev, newProduct].sort((a, b) => a.name.localeCompare(b.name)));
  };

  const updateProduct = async (id: string, productData: Omit<Product, 'id'>) => {
    const updatedProduct = await api.put<Product>(`/products/${id}`, productData);
    setProducts((prev) =>
      prev
        .map((product) => (product.id === id ? updatedProduct : product))
        .sort((a, b) => a.name.localeCompare(b.name))
    );
  };

  const deleteProduct = async (id: string) => {
    await api.delete(`/products/${id}`);
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const placeOrder = async (
    orderData: Omit<Order, 'id' | 'createdAt' | 'status' | 'paymentStatus'>,
    paymentMethod: Payment['method']
  ) => {
    const order = await api.post<Order>('/orders', {
      ...orderData,
      paymentMethod
    });
    await refreshData();
    return order;
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    const updatedOrder = await api.patch<Order>(`/orders/${id}/status`, { status });
    setOrders((prev) => prev.map((order) => (order.id === id ? updatedOrder : order)));
    await refreshData();
  };

  const getOrdersByUser = (userId: string) => orders.filter((order) => order.userId === userId);
  const getPaymentsByUser = (userId: string) =>
    payments.filter((payment) => payment.userId === userId);

  return (
    <DataContext.Provider
      value={{
        products,
        orders,
        payments,
        isLoading,
        addProduct,
        updateProduct,
        deleteProduct,
        placeOrder,
        updateOrderStatus,
        getOrdersByUser,
        getPaymentsByUser,
        refreshData
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
