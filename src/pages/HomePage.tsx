import React from 'react';
import { ProductCard } from '../components/ProductCard';
import { useData } from '../context/DataContext';
import { ArrowRight, ShieldCheck, Truck, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
export function HomePage() {
  const { products } = useData();
  return (
    <div className="min-h-screen bg-kg-lightCream">
      {/* Hero Section */}
      <div className="bg-kg-green text-kg-cream py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Quality Wholesale Goods for Your Business
            </h1>
            <p className="text-lg md:text-xl mb-8 text-kg-cream/90">
              Direct from source. Premium coconut oil, natural sea salt, and
              pure spices at unbeatable wholesale prices.
            </p>
            <a
              href="#products"
              className="inline-flex items-center gap-2 bg-kg-brown hover:bg-opacity-90 text-white px-6 py-3 rounded-md font-semibold text-lg transition-colors">
              
              Shop Now <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center p-4">
              <div className="bg-kg-lightCream p-4 rounded-full mb-4 text-kg-brown">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">
                Premium Quality
              </h3>
              <p className="text-gray-600">
                100% pure and natural products sourced directly from trusted
                farms.
              </p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="bg-kg-lightCream p-4 rounded-full mb-4 text-kg-brown">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">
                Bulk Delivery
              </h3>
              <p className="text-gray-600">
                Reliable wholesale shipping for businesses of all sizes.
              </p>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="bg-kg-lightCream p-4 rounded-full mb-4 text-kg-brown">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">
                Fast Processing
              </h3>
              <p className="text-gray-600">
                Orders processed within 24 hours to keep your business running.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div
        id="products"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Our Products
            </h2>
            <p className="text-gray-600">
              Wholesale quantities available for immediate dispatch.
            </p>
          </div>
        </div>

        {products.length === 0 ?
        <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <p className="text-gray-500 text-lg">
              No products available at the moment.
            </p>
          </div> :

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) =>
          <ProductCard key={product.id} product={product} />
          )}
          </div>
        }
      </div>

      {/* CTA Section */}
      <div className="bg-kg-brown text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Need a custom wholesale order?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Register an account today to place bulk orders and track your
            purchase history.
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-kg-brown hover:bg-gray-100 px-8 py-3 rounded-md font-bold text-lg transition-colors shadow-lg">
            
            Create an Account
          </Link>
        </div>
      </div>
    </div>);

}