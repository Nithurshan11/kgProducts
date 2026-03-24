import React from 'react';
import { Package, Mail, Phone, MapPin } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-kg-green text-kg-cream py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Package className="h-6 w-6" />
              <span className="font-bold text-xl">KG Product</span>
            </div>
            <p className="text-sm text-kg-cream/80 max-w-xs">
              Your trusted wholesale partner for premium quality coconut oil,
              natural sea salt, and pure spices.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-kg-cream/80">
              <li>
                <a href="/" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="/cart" className="hover:text-white">
                  Cart
                </a>
              </li>
              <li>
                <a href="/login" className="hover:text-white">
                  Login
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-kg-cream/80">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 flex-shrink-0" />
                <span>
                  123 Wholesale Market, Main Street, Business District
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>+1 (234) 567-8900</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span>contact@kgproduct.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-kg-lightGreen mt-8 pt-8 text-center text-sm text-kg-cream/60">
          <p>
            &copy; {new Date().getFullYear()} KG Product Wholesale. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>);

}