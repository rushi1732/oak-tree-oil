import React, { useState } from 'react';
import { useDatabase } from '../../context/DatabaseContext';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Truck 
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartDiscount,
    shippingFee,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    navigateTo
  } = useDatabase();

  const [couponInput, setCouponInput] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput.trim());
      setCouponInput('');
    }
  };

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigateTo('checkout');
  };

  const freeShippingThreshold = 499;
  const progressPercent = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-forest-950/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-cream-200 flex items-center justify-between bg-cream-50/70">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-forest-800" />
              <h2 className="text-base sm:text-lg font-serif font-bold text-forest-900">
                Your Pure Oil Basket
              </h2>
              <span className="text-xs bg-forest-100 text-forest-800 px-2 py-0.5 rounded-full font-semibold">
                {cart.length}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-cream-100 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-forest-50 px-5 py-3 border-b border-forest-100">
            <div className="flex items-center justify-between text-xs text-forest-900 mb-1.5 font-medium">
              <span className="flex items-center">
                <Truck className="w-4 h-4 mr-1 text-forest-700" />
                {amountToFreeShipping === 0 ? (
                  <span className="text-emerald-700 font-semibold">Yay! Free Delivery Unlocked</span>
                ) : (
                  <span>Add <strong>₹{amountToFreeShipping}</strong> more for Free Shipping</span>
                )}
              </span>
              <span className="font-semibold">{progressPercent}%</span>
            </div>
            <div className="w-full bg-forest-200/70 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-emerald-600 h-1.5 rounded-full transition-all duration-300" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-cream-100 flex items-center justify-center text-forest-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-800">Your basket is empty</h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                    Experience pure goodness with our traditional cold pressed oils.
                  </p>
                </div>
                <button
                  onClick={() => { setIsCartOpen(false); navigateTo('catalog'); }}
                  className="inline-flex items-center px-4 py-2 bg-forest-800 hover:bg-forest-900 text-white text-xs font-semibold rounded-lg shadow-sm transition"
                >
                  Explore Pure Oils
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.id} 
                  className="flex space-x-3.5 p-3 rounded-xl border border-cream-200 hover:border-forest-200 transition bg-cream-50/30"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg border border-cream-200 shrink-0"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs sm:text-sm font-semibold text-slate-900 truncate pr-2">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-400 hover:text-rose-600 transition p-0.5"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-[11px] font-medium bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                          Pack: {item.size}
                        </span>
                        <span className="text-xs text-slate-500">
                          ₹{item.unitPrice} each
                        </span>
                      </div>
                    </div>

                    {/* Quantity Selector & Item Total */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-cream-300 rounded-lg bg-white overflow-hidden">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-slate-600 hover:bg-cream-100 transition"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 py-1 text-xs font-semibold text-slate-800 min-w-[24px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-slate-600 hover:bg-cream-100 transition"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-forest-900">
                        ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Bill Breakdown */}
          {cart.length > 0 && (
            <div className="border-t border-cream-200 p-4 sm:p-5 bg-cream-50/50 space-y-3">
              
              {/* Coupon Code Section */}
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg text-xs text-emerald-900">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Coupon <strong>{appliedCoupon}</strong> (10% off)</span>
                  </div>
                  <button 
                    onClick={removeCoupon} 
                    className="text-rose-600 font-semibold hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter coupon (e.g. PURE10)"
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-cream-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-forest-600 uppercase"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-forest-800 text-cream-50 text-xs font-semibold rounded-lg hover:bg-forest-900 transition"
                  >
                    Apply
                  </button>
                </form>
              )}

              {/* Bill Details */}
              <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-cream-200">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-slate-800">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Discount (10%)</span>
                    <span>-₹{cartDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span>{shippingFee === 0 ? <span className="text-emerald-700 font-semibold">FREE</span> : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between text-sm sm:text-base font-bold text-forest-950 pt-2 border-t border-cream-200">
                  <span>Total Amount</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckoutClick}
                className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white font-semibold text-sm rounded-xl shadow-md transition flex items-center justify-center space-x-2 group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-[10px] text-center text-slate-500 flex items-center justify-center">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                Guaranteed Fresh • 100% Secure Checkout
              </p>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
