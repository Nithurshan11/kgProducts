import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  User,
  Menu,
  X,
  LogOut,
  Package,
  CreditCard,
  LayoutDashboard } from
'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
export function Navbar() {
  const { currentUser, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };
  return (
    <nav className="bg-kg-green text-kg-cream sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <Package className="h-8 w-8 text-kg-cream" />
              <span className="font-bold text-xl tracking-tight">
                KG Product
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>

            {currentUser?.role === 'admin' &&
            <Link
              to="/admin"
              className="flex items-center gap-1 hover:text-white transition-colors">
              
                <LayoutDashboard className="h-4 w-4" />
                Admin Dashboard
              </Link>
            }

            <Link
              to="/cart"
              className="flex items-center gap-1 hover:text-white transition-colors relative">
              
              <ShoppingCart className="h-5 w-5" />
              <span>Cart</span>
              {getCartCount() > 0 &&
              <span className="absolute -top-2 -right-3 bg-kg-brown text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              }
            </Link>

            {currentUser ?
            <div className="flex items-center space-x-6">
                <Link
                to="/profile"
                className="flex items-center gap-1 hover:text-white transition-colors">
                
                  <User className="h-5 w-5" />
                  <span>{currentUser.name.split(' ')[0]}</span>
                </Link>
                <Link
                to="/orders"
                className="hover:text-white transition-colors">
                
                  Orders
                </Link>
                <button
                onClick={handleLogout}
                className="flex items-center gap-1 hover:text-white transition-colors">
                
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div> :

            <div className="flex items-center space-x-4">
                <Link
                to="/login"
                className="hover:text-white transition-colors">
                
                  Login
                </Link>
                <Link
                to="/register"
                className="bg-kg-brown hover:bg-opacity-90 text-white px-4 py-2 rounded-md transition-colors">
                
                  Register
                </Link>
              </div>
            }
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-kg-cream hover:text-white focus:outline-none">
              
              {isMobileMenuOpen ?
              <X className="h-6 w-6" /> :

              <Menu className="h-6 w-6" />
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen &&
      <div className="md:hidden bg-kg-lightGreen pb-4 px-4 shadow-inner">
          <div className="flex flex-col space-y-3 pt-4">
            <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block hover:text-white">
            
              Home
            </Link>

            {currentUser?.role === 'admin' &&
          <Link
            to="/admin"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block hover:text-white">
            
                Admin Dashboard
              </Link>
          }

            <Link
            to="/cart"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-between hover:text-white">
            
              <span>Cart</span>
              {getCartCount() > 0 &&
            <span className="bg-kg-brown text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
            }
            </Link>

            {currentUser ?
          <>
                <Link
              to="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-white">
              
                  Profile
                </Link>
                <Link
              to="/orders"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-white">
              
                  My Orders
                </Link>
                <Link
              to="/payments"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-white">
              
                  Payment History
                </Link>
                <button
              onClick={handleLogout}
              className="text-left hover:text-white w-full">
              
                  Logout
                </button>
              </> :

          <>
                <Link
              to="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-white">
              
                  Login
                </Link>
                <Link
              to="/register"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block hover:text-white">
              
                  Register
                </Link>
              </>
          }
          </div>
        </div>
      }
    </nav>);

}