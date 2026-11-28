import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { Address } from '../types';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Banknote, 
  Smartphone, 
  Lock, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles,
  MapPin
} from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    cartDiscount, 
    shippingFee, 
    cartTotal, 
    appliedCoupon, 
    currentUser, 
    createOrder, 
    navigateTo, 
    showToast 
  } = useDatabase();

  // If cart is empty, redirect
  if (cart.length === 0) {
    return (
      <div className="py-20 text-center max-w-md mx-auto px-4">
        <h2 className="font-serif text-2xl font-bold text-forest-950 mb-2">Your Basket is Empty</h2>
        <p className="text-sm text-slate-600 mb-6">Add cold-pressed edible oils before proceeding to checkout.</p>
        <button
          onClick={() => navigateTo('catalog')}
          className="px-6 py-2.5 bg-forest-800 text-cream-50 font-semibold text-xs rounded-xl hover:bg-forest-900 transition"
        >
          Explore Pure Oils
        </button>
      </div>
    );
  }

  // Address form state
  const defaultAddr = currentUser?.addresses?.find((a) => a.isDefault) || currentUser?.addresses?.[0];

  const [addressForm, setAddressForm] = useState<Address>({
    id: defaultAddr?.id || 'addr-temp',
    fullName: defaultAddr?.fullName || currentUser?.name || '',
    phone: defaultAddr?.phone || currentUser?.phone || '',
    street: defaultAddr?.street || '',
    landmark: defaultAddr?.landmark || '',
    city: defaultAddr?.city || '',
    state: defaultAddr?.state || 'Maharashtra',
    pincode: defaultAddr?.pincode || '',
    isDefault: true
  });

  const [deliverySpeed, setDeliverySpeed] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi' | 'card' | 'netbanking'>('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [upiId, setUpiId] = useState('user@okhdfcbank');

  // Express delivery adds ₹99
  const actualShipping = deliverySpeed === 'express' ? shippingFee + 99 : shippingFee;
  const finalTotal = cartSubtotal - cartDiscount + actualShipping;

  const handleSavedAddressSelect = (addr: Address) => {
    setAddressForm(addr);
    showToast('Applied saved delivery address.', 'info');
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validation
    if (!addressForm.fullName.trim() || !addressForm.phone.trim() || !addressForm.street.trim() || !addressForm.city.trim() || !addressForm.pincode.trim()) {
      showToast('Please fill all mandatory shipping address fields.', 'error');
      return;
    }

    if (addressForm.phone.replace(/\D/g, '').length < 10) {
      showToast('Please enter a valid 10-digit mobile number for delivery updates.', 'error');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // Fire celebration confetti
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore if canvas not supported
      }

      const order = createOrder({
        items: cart,
        shippingAddress: addressForm,
        paymentMethod: paymentMethod,
        notes: deliverySpeed === 'express' ? 'Customer requested Express Next-Day Delivery' : undefined
      });

      setIsSubmitting(false);
      navigateTo('order-confirmation', { orderId: order.id });
    }, 1200);
  };

  return (
    <div className="bg-cream-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Back Link */}
        <div className="mb-8">
          <button
            onClick={() => navigateTo('catalog')}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-forest-800 hover:text-forest-950 mb-3 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Continue Shopping</span>
          </button>
          <h1 className="font-serif text-3xl font-bold text-forest-950">
            Secure Delivery & Checkout
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Complete your delivery details for fast, tamper-proof doorstep delivery.
          </p>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Address, Delivery & Payment Options */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Customer & Delivery Address */}
            <div className="bg-white p-6 rounded-2xl border border-cream-200 shadow-soft space-y-4">
              <div className="flex items-center justify-between border-b border-cream-100 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-6 h-6 rounded-full bg-forest-800 text-cream-50 flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  <h2 className="font-serif text-lg font-bold text-slate-900">
                    Shipping & Delivery Address
                  </h2>
                </div>
                <span className="text-[11px] text-slate-500">Pan-India Delivery</span>
              </div>

              {/* Saved Address Quick Select (if logged in user has multiple) */}
              {currentUser && currentUser.addresses.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-700 block">Choose Saved Address:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {currentUser.addresses.map((addr) => (
                      <div
                        key={addr.id}
                        onClick={() => handleSavedAddressSelect(addr)}
                        className={`p-3 rounded-xl border cursor-pointer text-xs transition ${
                          addressForm.id === addr.id
                            ? 'border-forest-800 bg-forest-50/50 ring-1 ring-forest-600'
                            : 'border-cream-200 hover:border-forest-300'
                        }`}
                      >
                        <p className="font-bold text-slate-900">{addr.fullName}</p>
                        <p className="text-slate-600 truncate mt-0.5">{addr.street}, {addr.city}</p>
                        <p className="text-slate-500">{addr.pincode} • {addr.phone}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Address Form Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={addressForm.fullName}
                    onChange={(e) => setAddressForm({ ...addressForm, fullName: e.target.value })}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number (for delivery OTP/calls) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={addressForm.phone}
                    onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                    placeholder="e.g. +91 98201 45678"
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Flat, House No., Building, Street *
                  </label>
                  <input
                    type="text"
                    required
                    value={addressForm.street}
                    onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                    placeholder="e.g. Flat 402, Green Meadows, Baner Road"
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    value={addressForm.landmark || ''}
                    onChange={(e) => setAddressForm({ ...addressForm, landmark: e.target.value })}
                    placeholder="e.g. Opposite Westend Mall"
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    City / Town *
                  </label>
                  <input
                    type="text"
                    required
                    value={addressForm.city}
                    onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                    placeholder="e.g. Pune"
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    State *
                  </label>
                  <select
                    value={addressForm.state}
                    onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white font-medium"
                  >
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Gujarat">Gujarat</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Rajasthan">Rajasthan</option>
                    <option value="West Bengal">West Bengal</option>
                    <option value="Other State">Other Indian State</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    PIN Code (6 digits) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={addressForm.pincode}
                    onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
                    placeholder="e.g. 411045"
                    className="w-full px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
                  />
                </div>
              </div>

            </div>

            {/* Step 2: Delivery Speed */}
            <div className="bg-white p-6 rounded-2xl border border-cream-200 shadow-soft space-y-4">
              <div className="flex items-center space-x-2 border-b border-cream-100 pb-3">
                <span className="w-6 h-6 rounded-full bg-forest-800 text-cream-50 flex items-center justify-center text-xs font-bold">
                  2
                </span>
                <h2 className="font-serif text-lg font-bold text-slate-900">
                  Select Delivery Speed
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  onClick={() => setDeliverySpeed('standard')}
                  className={`p-4 rounded-xl border cursor-pointer transition ${
                    deliverySpeed === 'standard'
                      ? 'border-forest-800 bg-forest-50/50 ring-1 ring-forest-600'
                      : 'border-cream-200 hover:border-forest-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-slate-900">Standard Delivery</span>
                    <span className="text-xs font-bold text-emerald-700">
                      {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">Delivered within 3 - 5 business days via Bluedart / Delhivery.</p>
                </div>

                <div
                  onClick={() => setDeliverySpeed('express')}
                  className={`p-4 rounded-xl border cursor-pointer transition ${
                    deliverySpeed === 'express'
                      ? 'border-forest-800 bg-forest-50/50 ring-1 ring-forest-600'
                      : 'border-cream-200 hover:border-forest-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-slate-900">Express Priority (+₹99)</span>
                    <span className="text-xs font-bold text-amber-800">Priority Air</span>
                  </div>
                  <p className="text-xs text-slate-500">Guaranteed dispatch within 12 hours. Express air courier.</p>
                </div>
              </div>
            </div>

            {/* Step 3: Payment Method Selection */}
            <div className="bg-white p-6 rounded-2xl border border-cream-200 shadow-soft space-y-4">
              <div className="flex items-center space-x-2 border-b border-cream-100 pb-3">
                <span className="w-6 h-6 rounded-full bg-forest-800 text-cream-50 flex items-center justify-center text-xs font-bold">
                  3
                </span>
                <h2 className="font-serif text-lg font-bold text-slate-900">
                  Payment Method
                </h2>
              </div>

              <div className="space-y-3">
                {/* UPI Option */}
                <div
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 rounded-xl border cursor-pointer transition ${
                    paymentMethod === 'upi'
                      ? 'border-forest-800 bg-forest-50/50 ring-1 ring-forest-600'
                      : 'border-cream-200 hover:border-forest-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="w-5 h-5 text-forest-800" />
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900">
                          Instant UPI (GPay, PhonePe, Paytm, BHIM)
                        </p>
                        <p className="text-[11px] text-slate-500">Fast & zero convenience fee</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                      RECOMMENDED
                    </span>
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="mt-3 pt-3 border-t border-forest-200/60">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Enter UPI VPA / ID:
                      </label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okhdfcbank"
                        className="w-full sm:w-72 px-3 py-1.5 text-xs bg-white border border-cream-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-forest-600"
                      />
                      <p className="text-[10px] text-slate-500 mt-1">
                        * In this presentation demo, payment will be simulated instantly as Successful.
                      </p>
                    </div>
                  )}
                </div>

                {/* Cards Option */}
                <div
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-xl border cursor-pointer transition ${
                    paymentMethod === 'card'
                      ? 'border-forest-800 bg-forest-50/50 ring-1 ring-forest-600'
                      : 'border-cream-200 hover:border-forest-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-forest-800" />
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-slate-900">
                        Credit / Debit Card (Visa, MasterCard, RuPay)
                      </p>
                      <p className="text-[11px] text-slate-500">Encrypted 256-bit bank gateway</p>
                    </div>
                  </div>
                </div>

                {/* Cash on Delivery (COD) */}
                <div
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-xl border cursor-pointer transition ${
                    paymentMethod === 'cod'
                      ? 'border-forest-800 bg-forest-50/50 ring-1 ring-forest-600'
                      : 'border-cream-200 hover:border-forest-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Banknote className="w-5 h-5 text-forest-800" />
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-slate-900">
                        Cash on Delivery (COD)
                      </p>
                      <p className="text-[11px] text-slate-500">Pay cash or scan QR when oil is delivered</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Order Summary & Confirm Button */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded-2xl border border-cream-200 shadow-soft sticky top-28 space-y-4">
              
              <h3 className="font-serif text-lg font-bold text-slate-900 border-b border-cream-100 pb-3">
                Order Summary ({cart.length} items)
              </h3>

              {/* Items List Mini */}
              <div className="max-h-60 overflow-y-auto space-y-3 pr-1 divide-y divide-cream-100">
                {cart.map((item) => (
                  <div key={item.id} className="pt-2 first:pt-0 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2.5 min-w-0 pr-2">
                      <img src={item.product.image} alt={item.product.name} className="w-10 h-10 object-cover rounded-md shrink-0" />
                      <div className="truncate">
                        <p className="font-semibold text-slate-900 truncate">{item.product.name}</p>
                        <p className="text-slate-500 text-[11px]">{item.size} × {item.quantity}</p>
                      </div>
                    </div>
                    <span className="font-bold text-slate-800 shrink-0">
                      ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              {/* Pricing Breakdown */}
              <div className="border-t border-cream-200 pt-3 space-y-2 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Coupon Discount (PURE10)</span>
                    <span>-₹{cartDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span>{actualShipping === 0 ? <strong className="text-emerald-700">FREE</strong> : `₹${actualShipping}`}</span>
                </div>

                <div className="border-t border-cream-200 pt-3 flex justify-between items-baseline text-base font-bold text-forest-950">
                  <span>Grand Total</span>
                  <span className="text-xl text-forest-900">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Submit / Place Order Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-forest-800 hover:bg-forest-900 text-white font-bold text-sm rounded-xl shadow-premium transition flex items-center justify-center space-x-2 disabled:opacity-75"
              >
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing Demo Order...</span>
                  </div>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-amber-400" />
                    <span>Place Order (₹{finalTotal.toLocaleString('en-IN')})</span>
                  </>
                )}
              </button>

              <div className="pt-2 text-center text-[11px] text-slate-500 space-y-1">
                <p className="flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 mr-1" />
                  100% Unadulterated Oil Guarantee
                </p>
                <p className="text-[10px] text-slate-400">
                  Demo Mode: No real financial transaction will occur.
                </p>
              </div>

            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
