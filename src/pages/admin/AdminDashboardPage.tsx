import React from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  ShoppingBag,
  CreditCard,
  Users,
  TrendingUp,
  Calendar } from
'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
export function AdminDashboardPage() {
  const { orders, payments, products } = useData();
  const { users } = useAuth();
  // Basic stats
  const totalRevenue = payments.
  filter((p) => p.status === 'completed').
  reduce((sum, p) => sum + p.amount, 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  // Simulate weekly/monthly data (in a real app, filter by dates)
  const thisWeekRevenue = totalRevenue * 0.3; // Simulated
  const thisMonthRevenue = totalRevenue * 0.8; // Simulated
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 font-medium">Total Revenue</h3>
              <div className="bg-green-100 p-2 rounded-full">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              Rs. {totalRevenue.toLocaleString()}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 font-medium">Total Orders</h3>
              <div className="bg-blue-100 p-2 rounded-full">
                <ShoppingBag className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
            <p className="text-sm text-yellow-600 mt-1">
              {pendingOrders} pending
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 font-medium">Total Products</h3>
              <div className="bg-purple-100 p-2 rounded-full">
                <Package className="h-5 w-5 text-purple-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {products.length}
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-500 font-medium">Total Users</h3>
              <div className="bg-orange-100 p-2 rounded-full">
                <Users className="h-5 w-5 text-orange-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{users.length}</p>
          </div>
        </div>

        {/* Summaries & Quick Links */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue Summary */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-kg-green" /> Revenue Summary
            </h2>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">This Week</span>
                  <span className="font-bold text-gray-900">
                    Rs. {thisWeekRevenue.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-kg-green h-2.5 rounded-full"
                    style={{
                      width: '30%'
                    }}>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">This Month</span>
                  <span className="font-bold text-gray-900">
                    Rs. {thisMonthRevenue.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-kg-brown h-2.5 rounded-full"
                    style={{
                      width: '80%'
                    }}>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Quick Management
            </h2>
            <div className="space-y-3">
              <Link
                to="/admin/orders"
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg border border-gray-100 transition-colors">
                
                <div className="flex items-center gap-3">
                  <ShoppingBag className="h-5 w-5 text-blue-500" />
                  <span className="font-medium text-gray-700">
                    Manage Orders
                  </span>
                </div>
              </Link>
              <Link
                to="/admin/products"
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg border border-gray-100 transition-colors">
                
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-purple-500" />
                  <span className="font-medium text-gray-700">
                    Manage Products
                  </span>
                </div>
              </Link>
              <Link
                to="/admin/payments"
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg border border-gray-100 transition-colors">
                
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-green-500" />
                  <span className="font-medium text-gray-700">
                    View Payments
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>);

}