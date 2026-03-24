import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
export function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const handleCheckout = () => {
    if (currentUser) {
      navigate('/checkout');
    } else {
      navigate('/login', {
        state: {
          from: '/checkout'
        }
      });
    }
  };
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-kg-lightCream py-12 px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-kg-lightCream rounded-full mb-6">
            <ShoppingBag className="h-10 w-10 text-kg-brown" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-8">
            Looks like you haven't added any wholesale products to your cart
            yet.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-kg-green hover:bg-kg-green/90 text-white px-6 py-3 rounded-md font-medium transition-colors">
            
            Browse Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>);

  }
  return (
    <div className="min-h-screen bg-kg-lightCream py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-grow">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Subtotal</div>
              </div>

              <ul className="divide-y divide-gray-200">
                {cartItems.map((item) =>
                <li key={item.product.id} className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      {/* Product Info */}
                      <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                        <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-md border border-gray-200" />
                      
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Unit: {item.product.unit}
                          </p>
                          <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1 mt-2 transition-colors">
                          
                            <Trash2 className="h-4 w-4" /> Remove
                          </button>
                        </div>
                      </div>

                      {/* Price (Mobile & Desktop) */}
                      <div className="col-span-1 md:col-span-2 md:text-center text-gray-700 font-medium">
                        <span className="md:hidden text-gray-500 text-sm mr-2">
                          Price:
                        </span>
                        Rs. {item.product.price}
                      </div>

                      {/* Quantity */}
                      <div className="col-span-1 md:col-span-2 flex justify-start md:justify-center">
                        <div className="flex items-center border border-gray-300 rounded-md bg-white">
                          <button
                          onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-l-md">
                          
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="px-3 py-1 font-medium text-gray-800 w-10 text-center text-sm">
                            {item.quantity}
                          </span>
                          <button
                          onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-r-md"
                          disabled={item.quantity >= item.product.stock}>
                          
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Subtotal */}
                      <div className="col-span-1 md:col-span-2 md:text-right font-bold text-kg-green text-lg">
                        <span className="md:hidden text-gray-500 text-sm font-normal mr-2">
                          Subtotal:
                        </span>
                        Rs. {item.product.price * item.quantity}
                      </div>
                    </div>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-4 pb-4 border-b border-gray-200">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>Rs. {getCartTotal()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-kg-green">
                    Rs. {getCartTotal()}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-kg-brown hover:bg-opacity-90 text-white py-3 rounded-md font-bold text-lg transition-colors flex items-center justify-center gap-2">
                
                Proceed to Checkout <ArrowRight className="h-5 w-5" />
              </button>

              {!currentUser &&
              <p className="text-sm text-gray-500 text-center mt-4">
                  You will be asked to login or register before completing your
                  order.
                </p>
              }
            </div>
          </div>
        </div>
      </div>
    </div>);

}