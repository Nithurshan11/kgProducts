import React, { useState } from 'react';
import { Package, ChevronDown, ChevronUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
export function OrderHistoryPage() {
  const { currentUser } = useAuth();
  const { getOrdersByUser } = useData();
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());
  if (!currentUser) return null;
  const orders = getOrdersByUser(currentUser.id).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const toggleOrder = (orderId: string) => {
    const newExpanded = new Set(expandedOrders);
    if (newExpanded.has(orderId)) {
      newExpanded.delete(orderId);
    } else {
      newExpanded.add(orderId);
    }
    setExpandedOrders(newExpanded);
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  return (
    <div className="min-h-screen bg-kg-lightCream py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Orders</h1>

        {orders.length === 0 ?
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              No orders yet
            </h2>
            <p className="text-gray-600">
              You haven't placed any wholesale orders yet.
            </p>
          </div> :

        <div className="space-y-6">
            {orders.map((order) =>
          <div
            key={order.id}
            className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
            
                {/* Order Header */}
                <div
              className="p-6 cursor-pointer hover:bg-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors"
              onClick={() => toggleOrder(order.id)}>
              
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-bold text-lg text-gray-900">
                        Order #{order.id.split('-')[1]}
                      </span>
                      <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(order.status)}`}>
                    
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Total Amount</p>
                      <p className="font-bold text-lg text-kg-green">
                        Rs. {order.totalAmount}
                      </p>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      {expandedOrders.has(order.id) ?
                  <ChevronUp /> :

                  <ChevronDown />
                  }
                    </button>
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedOrders.has(order.id) &&
            <div className="border-t border-gray-200 p-6 bg-gray-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">
                          Order Items
                        </h4>
                        <ul className="space-y-3">
                          {order.items.map((item, idx) =>
                    <li
                      key={idx}
                      className="flex justify-between text-sm">
                      
                              <span className="text-gray-700">
                                {item.quantity}x {item.productName} ({item.unit}
                                )
                              </span>
                              <span className="font-medium text-gray-900">
                                Rs. {item.price * item.quantity}
                              </span>
                            </li>
                    )}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">
                          Delivery Details
                        </h4>
                        <div className="text-sm text-gray-700 space-y-2">
                          <p>
                            <span className="text-gray-500">Address:</span>{' '}
                            {order.shippingAddress}
                          </p>
                          <p>
                            <span className="text-gray-500">Phone:</span>{' '}
                            {order.phone}
                          </p>
                          <p>
                            <span className="text-gray-500">
                              Payment Status:
                            </span>{' '}
                            <span
                        className={`font-medium ${order.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                        
                              {order.paymentStatus.toUpperCase()}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
            }
              </div>
          )}
          </div>
        }
      </div>
    </div>);

}