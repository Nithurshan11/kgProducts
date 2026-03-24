import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
interface ProductCardProps {
  product: Product;
}
export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    setQuantity(1);
  };
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-kg-lightCream hover:shadow-lg transition-shadow flex flex-col h-full">
      <div className="h-48 w-full overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform hover:scale-105 duration-300" />
        
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
          <span className="inline-block bg-kg-lightCream text-kg-brown text-xs px-2 py-1 rounded font-medium">
            {product.category}
          </span>
        </div>

        <div className="text-2xl font-bold text-kg-green mb-3">
          Rs. {product.price}{' '}
          <span className="text-sm text-gray-500 font-normal">
            / {product.unit}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="text-sm text-gray-500 mb-4">
          Stock available:{' '}
          <span className="font-medium text-gray-800">
            {product.stock} {product.unit}s
          </span>
        </div>

        <div className="mt-auto pt-4 border-t border-gray-100">
          {product.stock > 0 ?
          <div className="flex items-center gap-3">
              <div className="flex items-center border border-gray-300 rounded-md">
                <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-l-md"
                disabled={quantity <= 1}>
                
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 py-2 font-medium text-gray-800 w-12 text-center">
                  {quantity}
                </span>
                <button
                onClick={() =>
                setQuantity(Math.min(product.stock, quantity + 1))
                }
                className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-r-md"
                disabled={quantity >= product.stock}>
                
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md font-medium transition-colors ${added ? 'bg-kg-lightGreen text-white' : 'bg-kg-green hover:bg-kg-green/90 text-white'}`}>
              
                <ShoppingCart className="h-4 w-4" />
                {added ? 'Added!' : 'Add to Cart'}
              </button>
            </div> :

          <div className="w-full py-2 px-4 bg-gray-100 text-gray-500 rounded-md font-medium text-center">
              Out of Stock
            </div>
          }
        </div>
      </div>
    </div>);

}