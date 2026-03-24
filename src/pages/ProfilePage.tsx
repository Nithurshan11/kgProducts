import React, { useEffect, useState } from 'react';
import { User, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export function ProfilePage() {
  const { currentUser, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    address: currentUser?.address || '',
    phone: currentUser?.phone || ''
  });
  useEffect(() => {
    setFormData({
      name: currentUser?.name || '',
      address: currentUser?.address || '',
      phone: currentUser?.phone || ''
    });
  }, [currentUser]);
  if (!currentUser) return null;
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile(formData);
    setIsEditing(false);
  };
  return (
    <div className="min-h-screen bg-kg-lightCream py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-kg-green p-6 text-white flex items-center gap-4">
            <div className="bg-white/20 p-4 rounded-full">
              <User className="h-12 w-12" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentUser.name}</h2>
              <p className="text-kg-cream/80 flex items-center gap-1">
                {currentUser.role === 'admin' &&
                <ShieldCheck className="h-4 w-4" />
                }
                {currentUser.role.toUpperCase()} ACCOUNT
              </p>
            </div>
          </div>

          <div className="p-8">
            {isEditing ?
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Full Name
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
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: e.target.value
                  })
                  }
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Shipping Address
                  </label>
                  <textarea
                  required
                  rows={3}
                  value={formData.address}
                  onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: e.target.value
                  })
                  }
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-kg-green focus:border-kg-green sm:text-sm" />
                
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                  type="submit"
                  className="bg-kg-green text-white px-6 py-2 rounded-md font-medium hover:bg-kg-green/90">
                  
                    Save Changes
                  </button>
                  <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-100 text-gray-700 px-6 py-2 rounded-md font-medium hover:bg-gray-200">
                  
                    Cancel
                  </button>
                </div>
              </form> :

            <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500 font-medium">
                      Email Address
                    </p>
                    <p className="text-gray-900">{currentUser.email}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      Email cannot be changed
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500 font-medium">
                      Phone Number
                    </p>
                    <p className="text-gray-900">{currentUser.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500 font-medium">
                      Shipping Address
                    </p>
                    <p className="text-gray-900 whitespace-pre-line">
                      {currentUser.address}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <button
                  onClick={() => setIsEditing(true)}
                  className="bg-kg-brown text-white px-6 py-2 rounded-md font-medium hover:bg-kg-brown/90 transition-colors">
                  
                    Edit Profile
                  </button>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>);

}
