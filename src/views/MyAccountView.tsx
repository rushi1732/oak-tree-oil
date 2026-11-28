import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { Address } from '../types';
import { 
  User as UserIcon, 
  MapPin, 
  Mail, 
  Phone, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  Edit3, 
  Package, 
  LogOut,
  ShieldCheck
} from 'lucide-react';

export const MyAccountView: React.FC = () => {
  const { 
    currentUser, 
    updateProfile, 
    addAddress, 
    deleteAddress, 
    setDefaultAddress, 
    verifyEmail, 
    logout, 
    navigateTo, 
    showToast 
  } = useDatabase();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || '',
    phone: currentUser?.phone || ''
  });

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newAddress, setNewAddress] = useState<Omit<Address, 'id'>>({
    fullName: currentUser?.name || '',
    phone: currentUser?.phone || '',
    street: '',
    landmark: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    isDefault: false
  });

  if (!currentUser) {
    return (
      <div className="py-20 text-center max-w-md mx-auto px-4">
        <h2 className="font-serif text-2xl font-bold text-forest-950 mb-2">Please Sign In</h2>
        <p className="text-xs text-slate-600 mb-6">Sign in to view your profile and manage delivery addresses.</p>
        <button
          onClick={() => navigateTo('customer-login')}
          className="px-6 py-2.5 bg-forest-800 text-cream-50 font-semibold text-xs rounded-xl"
        >
          Customer Sign In
        </button>
      </div>
    );
  }

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: profileForm.name,
      phone: profileForm.phone
    });
    setIsEditingProfile(false);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.fullName || !newAddress.phone || !newAddress.street || !newAddress.city || !newAddress.pincode) {
      showToast('Please fill all required address fields.', 'error');
      return;
    }
    addAddress(newAddress);
    setShowAddressModal(false);
    setNewAddress({
      fullName: currentUser.name,
      phone: currentUser.phone,
      street: '',
      landmark: '',
      city: '',
      state: 'Maharashtra',
      pincode: '',
      isDefault: false
    });
  };

  return (
    <div className="bg-cream-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Navigation */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center space-x-2 text-xs text-slate-500 mb-1">
              <button onClick={() => navigateTo('home')} className="hover:text-forest-800">Home</button>
              <span>/</span>
              <span className="text-forest-900 font-semibold">Customer Dashboard</span>
            </div>
            <h1 className="font-serif text-3xl font-bold text-forest-950">
              My Profile & Addresses
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigateTo('my-orders')}
              className="px-4 py-2 bg-forest-800 hover:bg-forest-900 text-cream-50 text-xs font-semibold rounded-xl transition flex items-center space-x-1.5"
            >
              <Package className="w-4 h-4" />
              <span>View My Orders</span>
            </button>
            <button
              onClick={logout}
              className="px-3.5 py-2 border border-cream-300 text-slate-600 hover:text-rose-600 hover:border-rose-300 text-xs font-semibold rounded-xl transition flex items-center space-x-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Email Verification Status Banner */}
        {!currentUser.isVerified ? (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-xs text-amber-900">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Your email ({currentUser.email}) is currently unverified.</span>
            </div>
            <button
              onClick={verifyEmail}
              className="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-slate-900 font-bold rounded-lg transition"
            >
              Simulate Email Verify
            </button>
          </div>
        ) : (
          <div className="mb-6 p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center space-x-2 text-xs text-emerald-900">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Account Verified Customer • Primary Member since {currentUser.joinedDate}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Profile Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-cream-200 shadow-soft space-y-5">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-2xl bg-forest-800 text-cream-50 flex items-center justify-center font-bold text-2xl shadow">
                  {currentUser.name.charAt(0)}
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-slate-900">{currentUser.name}</h2>
                  <p className="text-xs text-slate-500">{currentUser.email}</p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 text-[10px] bg-forest-100 text-forest-800 rounded font-semibold">
                    Verified Customer
                  </span>
                </div>
              </div>

              {!isEditingProfile ? (
                <div className="space-y-3 pt-3 border-t border-cream-100 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Contact Phone</span>
                    <span className="font-semibold text-slate-800">{currentUser.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Registered Email</span>
                    <span className="font-semibold text-slate-800">{currentUser.email}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Member Since</span>
                    <span className="font-semibold text-slate-800">{currentUser.joinedDate}</span>
                  </div>

                  <button
                    onClick={() => {
                      setProfileForm({ name: currentUser.name, phone: currentUser.phone });
                      setIsEditingProfile(true);
                    }}
                    className="w-full py-2 bg-cream-100 hover:bg-cream-200 text-slate-800 font-semibold text-xs rounded-xl transition flex items-center justify-center space-x-1.5"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Profile Info</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleProfileSave} className="space-y-3 pt-3 border-t border-cream-100">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs bg-cream-50 border border-cream-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-forest-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs bg-cream-50 border border-cream-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-forest-600"
                    />
                  </div>
                  <div className="flex space-x-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-1.5 bg-forest-800 text-white font-semibold text-xs rounded-lg hover:bg-forest-900 transition"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(false)}
                      className="px-3 py-1.5 border border-cream-300 text-xs rounded-lg text-slate-600"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

          {/* Address Book Card */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-cream-200 shadow-soft space-y-5">
              
              <div className="flex items-center justify-between border-b border-cream-100 pb-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-slate-900">
                    Saved Delivery Addresses
                  </h3>
                  <p className="text-xs text-slate-500">
                    Manage where your cold-pressed oil consignments are delivered.
                  </p>
                </div>

                <button
                  onClick={() => setShowAddressModal(true)}
                  className="px-3.5 py-2 bg-forest-800 hover:bg-forest-900 text-cream-50 font-semibold text-xs rounded-xl shadow-sm transition flex items-center space-x-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Address</span>
                </button>
              </div>

              {currentUser.addresses.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  <MapPin className="w-8 h-8 mx-auto text-slate-300 mb-2" />
                  <p>No delivery addresses saved yet.</p>
                  <button
                    onClick={() => setShowAddressModal(true)}
                    className="mt-2 text-forest-800 font-semibold underline"
                  >
                    Add your first address
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentUser.addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={`p-4 rounded-xl border relative transition ${
                        addr.isDefault
                          ? 'border-forest-700 bg-forest-50/40 ring-1 ring-forest-600'
                          : 'border-cream-200 bg-white'
                      }`}
                    >
                      {addr.isDefault && (
                        <span className="absolute top-3 right-3 text-[10px] font-bold bg-forest-800 text-cream-50 px-2 py-0.5 rounded-full">
                          DEFAULT
                        </span>
                      )}

                      <h4 className="font-bold text-slate-900 text-sm mb-1">{addr.fullName}</h4>
                      <div className="text-xs text-slate-600 space-y-0.5">
                        <p>{addr.street}</p>
                        {addr.landmark && <p>Landmark: {addr.landmark}</p>}
                        <p>{addr.city}, {addr.state} - {addr.pincode}</p>
                        <p className="text-slate-500 pt-1">Phone: {addr.phone}</p>
                      </div>

                      <div className="flex items-center justify-between pt-4 mt-3 border-t border-cream-100 text-xs">
                        {!addr.isDefault ? (
                          <button
                            onClick={() => setDefaultAddress(addr.id)}
                            className="text-forest-700 font-semibold hover:underline"
                          >
                            Set as Default
                          </button>
                        ) : (
                          <span className="text-emerald-700 font-semibold text-[11px] flex items-center">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Primary Address
                          </span>
                        )}

                        <button
                          onClick={() => deleteAddress(addr.id)}
                          className="text-slate-400 hover:text-rose-600 transition p-1"
                          title="Delete address"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>

        </div>

      </div>

      {/* Add Address Modal */}
      {showAddressModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-forest-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 shadow-2xl animate-in zoom-in-95">
            <h3 className="font-serif text-xl font-bold text-slate-900">
              Add New Delivery Address
            </h3>

            <form onSubmit={handleAddAddress} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newAddress.fullName}
                    onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={newAddress.phone}
                    onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Street Address / House No *</label>
                <input
                  type="text"
                  required
                  value={newAddress.street}
                  onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                  placeholder="e.g. 14, Lotus Enclave, MG Road"
                  className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">State *</label>
                  <select
                    value={newAddress.state}
                    onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-600"
                  >
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Kerala">Kerala</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">PIN Code *</label>
                  <input
                    type="text"
                    required
                    value={newAddress.pincode}
                    onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-forest-600"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="makeDefault"
                  checked={newAddress.isDefault}
                  onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })}
                  className="rounded text-forest-700"
                />
                <label htmlFor="makeDefault" className="text-xs text-slate-700">Set as my default shipping address</label>
              </div>

              <div className="flex space-x-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-forest-800 hover:bg-forest-900 text-white font-semibold text-xs rounded-xl shadow transition"
                >
                  Save Address
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddressModal(false)}
                  className="px-4 py-2.5 border border-cream-300 text-slate-600 text-xs rounded-xl hover:bg-cream-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
