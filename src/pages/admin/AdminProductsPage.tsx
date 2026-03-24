import React, { useState } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Product } from '../../types';
export function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const initialFormState = {
    name: '',
    description: '',
    price: 0,
    unit: 'kg',
    image: '',
    category: '',
    stock: 0
  };
  const [formData, setFormData] = useState(initialFormState);
  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        unit: product.unit,
        image: product.image,
        category: product.category,
        stock: product.stock
      });
    } else {
      setEditingProduct(null);
      setFormData(initialFormState);
    }
    setIsModalOpen(true);
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, formData);
      } else {
        await addProduct(formData);
      }
      setIsModalOpen(false);
    } catch (err: any) {
      setError(err.message || 'Failed to save product');
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        setError('');
        await deleteProduct(id);
      } catch (err: any) {
        setError(err.message || 'Failed to delete product');
      }
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Manage Products</h1>
          <button
            onClick={() => handleOpenModal()}
            className="bg-kg-green hover:bg-kg-green/90 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2">
            
            <Plus className="h-5 w-5" /> Add Product
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price/Unit
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products.map((product) =>
                <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <img
                          className="h-10 w-10 rounded-md object-cover"
                          src={product.image}
                          alt="" />
                        
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {product.name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      Rs. {product.price} / {product.unit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${product.stock > 100 ? 'bg-green-100 text-green-800' : product.stock > 0 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                      
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                      onClick={() => handleOpenModal(product)}
                      className="text-indigo-600 hover:text-indigo-900 mr-4">
                      
                        <Edit className="h-5 w-5" />
                      </button>
                      <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-600 hover:text-red-900">
                      
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen &&
      <div
        className="fixed inset-0 z-50 overflow-y-auto"
        aria-labelledby="modal-title"
        role="dialog"
        aria-modal="true">
        
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div
            className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
            aria-hidden="true"
            onClick={() => setIsModalOpen(false)}>
          </div>
            <span
            className="hidden sm:inline-block sm:align-middle sm:h-screen"
            aria-hidden="true">
            
              &#8203;
            </span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="flex justify-between items-center mb-5">
                  <h3
                  className="text-lg leading-6 font-medium text-gray-900"
                  id="modal-title">
                  
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </h3>
                  <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-500">
                  
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {error &&
                  <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                      {error}
                    </div>
                  }
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Name
                    </label>
                    <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value
                    })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                  
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Price (Rs.)
                      </label>
                      <input
                      type="number"
                      required
                      min="0"
                      value={formData.price}
                      onChange={(e) =>
                      setFormData({
                        ...formData,
                        price: Number(e.target.value)
                      })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Unit (e.g. kg, liter)
                      </label>
                      <input
                      type="text"
                      required
                      value={formData.unit}
                      onChange={(e) =>
                      setFormData({
                        ...formData,
                        unit: e.target.value
                      })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                    
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Category
                      </label>
                      <input
                      type="text"
                      required
                      value={formData.category}
                      onChange={(e) =>
                      setFormData({
                        ...formData,
                        category: e.target.value
                      })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Stock
                      </label>
                      <input
                      type="number"
                      required
                      min="0"
                      value={formData.stock}
                      onChange={(e) =>
                      setFormData({
                        ...formData,
                        stock: Number(e.target.value)
                      })
                      }
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                    
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Image URL
                    </label>
                    <input
                    type="url"
                    required
                    value={formData.image}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      image: e.target.value
                    })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                  
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Description
                    </label>
                    <textarea
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value
                    })
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                  
                  </div>

                  <div className="pt-4 flex justify-end gap-3">
                    <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">
                    
                      Cancel
                    </button>
                    <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-kg-green py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-kg-green/90 focus:outline-none">
                    
                      {isSubmitting ? 'Saving...' : editingProduct ? 'Save Changes' : 'Add Product'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      }
    </div>);

}
