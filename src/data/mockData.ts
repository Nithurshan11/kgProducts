import { Product, User } from '../types';

export const defaultAdmin: User = {
  id: 'admin-1',
  email: 'admin@kgproduct.com',
  name: 'KG Product Admin',
  password: 'admin123', // In a real app, this would be hashed
  address: '123 Wholesale Market, Main Street',
  phone: '+1234567890',
  role: 'admin',
  createdAt: new Date().toISOString()
};

export const defaultProducts: Product[] = [
{
  id: 'prod-1',
  name: 'Pure Coconut Oil',
  description:
  '100% pure, cold-pressed coconut oil extracted from fresh coconuts. Perfect for cooking, baking, and cosmetic use. Wholesale bulk pricing.',
  price: 850,
  unit: 'liter',
  image:
  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
  category: 'Oils',
  stock: 500
},
{
  id: 'prod-2',
  name: 'Premium Sea Salt',
  description:
  'Natural, unrefined sea salt harvested from pristine waters. Rich in trace minerals. Ideal for culinary professionals and food manufacturing.',
  price: 120,
  unit: 'kg',
  image:
  'https://images.unsplash.com/photo-1518110925495-5eb42e523978?auto=format&fit=crop&q=80&w=800',
  category: 'Spices & Seasonings',
  stock: 1000
},
{
  id: 'prod-3',
  name: 'Red Chili Powder',
  description:
  'Vibrant, pure ground red chili powder with a robust heat profile. Sourced directly from premium farms. No artificial colors added.',
  price: 650,
  unit: 'kg',
  image:
  'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800',
  category: 'Spices & Seasonings',
  stock: 300
}];