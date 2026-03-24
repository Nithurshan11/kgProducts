import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, CreditCard, Truck, Building } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useData } from '../context/DataContext';
import { Payment } from '../types';
export function CheckoutPage() {
  const { currentUser } = useAuth();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { placeOrder } = useData();
  const navigate = useNavigate();
  const [shippingAddress, setShippingAddress] = useState(
    currentUser?.address || ''
  );
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [paymentMethod, setPaymentMethod] =
  useState<Payment['method']>('cash_on_delivery');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);
  useEffect(() => {
    if (cartItems.length === 0 && !orderSuccess) {
      navigate('/cart');
    }
  }, [cartItems, navigate, orderSuccess]);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || cartItems.length === 0) return;
    setIsSubmitting(true);
    try {
      const orderItems = cartItems.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        unit: item.product.unit
      }));
      const newOrder = await placeOrder(
        {
          userId: currentUser.id,
          userName: currentUser.name,
          items: orderItems,
          totalAmount: getCartTotal(),
          shippingAddress,
          phone
        },
        paymentMethod
      );
      clearCart();
      setOrderSuccess(newOrder.id);
    } finally {
      setIsSubmitting(false);
    }
  };
  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-kg-lightCream py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Order Placed!
          </h2>
          <p className="text-gray-600 mb-6">
            Thank you for your wholesale order. Your order ID is{' '}
            <span className="font-bold text-gray-900">#{orderSuccess}</span>.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/orders')}
              className="w-full bg-kg-green hover:bg-kg-green/90 text-white py-3 rounded-md font-medium transition-colors">
              
              View Order History
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 rounded-md font-medium transition-colors">
              
              Continue Shopping
            </button>
          </div>
        </div>
      </div>);

  }
  return (
    <div className="min-h-screen bg-kg-lightCream py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column - Forms */}
          <div className="flex-grow space-y-8">
            {/* Shipping Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Truck className="h-5 w-5 text-kg-green" /> Shipping Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="address"
                    className="block text-sm font-medium text-gray-700">
                    
                    Delivery Address
                  </label>
                  <textarea
                    id="address"
                    required
                    rows={3}
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                  
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700">
                    
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                  
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-kg-green" /> Payment Method
              </h2>

              <div className="space-y-3">
                <label
                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'cash_on_delivery' ? 'border-kg-green bg-kg-green/5' : 'border-gray-200 hover:bg-gray-50'}`}>
                  
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash_on_delivery"
                    checked={paymentMethod === 'cash_on_delivery'}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="h-4 w-4 text-kg-green focus:ring-kg-green" />
                  
                  <div className="ml-3 flex items-center gap-2">
                    <Truck className="h-5 w-5 text-gray-500" />
                    <span className="block text-sm font-medium text-gray-900">
                      Cash on Delivery
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'bank_transfer' ? 'border-kg-green bg-kg-green/5' : 'border-gray-200 hover:bg-gray-50'}`}>
                  
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank_transfer"
                    checked={paymentMethod === 'bank_transfer'}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="h-4 w-4 text-kg-green focus:ring-kg-green" />
                  
                  <div className="ml-3 flex items-center gap-2">
                    <Building className="h-5 w-5 text-gray-500" />
                    <span className="block text-sm font-medium text-gray-900">
                      Bank Transfer
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${paymentMethod === 'simulated_card' ? 'border-kg-green bg-kg-green/5' : 'border-gray-200 hover:bg-gray-50'}`}>
                  
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="simulated_card"
                    checked={paymentMethod === 'simulated_card'}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="h-4 w-4 text-kg-green focus:ring-kg-green" />
                  
                  <div className="ml-3 flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-gray-500" />
                    <span className="block text-sm font-medium text-gray-900">
                      Credit/Debit Card (Simulated)
                    </span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="w-full lg:w-96 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-4 pb-4 border-b border-gray-200">
                Order Summary
              </h2>

              <ul className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {cartItems.map((item) =>
                <li
                  key={item.product.id}
                  className="flex justify-between text-sm">
                  
                    <div className="flex-1 pr-4">
                      <span className="font-medium text-gray-900">
                        {item.product.name}
                      </span>
                      <p className="text-gray-500">
                        Qty: {item.quantity} {item.product.unit}s
                      </p>
                    </div>
                    <span className="font-medium text-gray-900">
                      Rs. {item.product.price * item.quantity}
                    </span>
                  </li>
                )}
              </ul>

              <div className="border-t border-gray-200 pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rs. {getCartTotal()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">
                    Free (Wholesale)
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-kg-green">
                    Rs. {getCartTotal()}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-kg-brown hover:bg-opacity-90 text-white py-4 rounded-md font-bold text-lg transition-colors flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}>
                
                {isSubmitting ? 'Processing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>);

}
