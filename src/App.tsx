import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute, AdminRoute } from './components/RouteGuards';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderHistoryPage } from './pages/OrderHistoryPage';
import { PaymentHistoryPage } from './pages/PaymentHistoryPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminPaymentsPage } from './pages/admin/AdminPaymentsPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
export function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <CartProvider>
          <Router>
            <div className="flex flex-col min-h-screen font-sans">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/cart" element={<CartPage />} />

                  {/* Protected User Routes */}
                  <Route
                    path="/checkout"
                    element={
                    <ProtectedRoute>
                        <CheckoutPage />
                      </ProtectedRoute>
                    } />
                  
                  <Route
                    path="/orders"
                    element={
                    <ProtectedRoute>
                        <OrderHistoryPage />
                      </ProtectedRoute>
                    } />
                  
                  <Route
                    path="/payments"
                    element={
                    <ProtectedRoute>
                        <PaymentHistoryPage />
                      </ProtectedRoute>
                    } />
                  
                  <Route
                    path="/profile"
                    element={
                    <ProtectedRoute>
                        <ProfilePage />
                      </ProtectedRoute>
                    } />
                  

                  {/* Admin Routes */}
                  <Route
                    path="/admin"
                    element={
                    <AdminRoute>
                        <AdminDashboardPage />
                      </AdminRoute>
                    } />
                  
                  <Route
                    path="/admin/orders"
                    element={
                    <AdminRoute>
                        <AdminOrdersPage />
                      </AdminRoute>
                    } />
                  
                  <Route
                    path="/admin/payments"
                    element={
                    <AdminRoute>
                        <AdminPaymentsPage />
                      </AdminRoute>
                    } />
                  
                  <Route
                    path="/admin/products"
                    element={
                    <AdminRoute>
                        <AdminProductsPage />
                      </AdminRoute>
                    } />
                  
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </CartProvider>
      </DataProvider>
    </AuthProvider>);

}