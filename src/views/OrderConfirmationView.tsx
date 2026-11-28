import React, { useEffect } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  MapPin, 
  Calendar, 
  CreditCard, 
  ArrowRight, 
  Printer, 
  Download,
  Sparkles
} from 'lucide-react';

export const OrderConfirmationView: React.FC = () => {
  const { currentOrder, orders, navigateTo, viewParams, showToast } = useDatabase();

  const orderId = viewParams.orderId || currentOrder?.id || orders[0]?.id;
  const order = orders.find((o) => o.id === orderId) || currentOrder;

  useEffect(() => {
    // Launch festive confetti celebration on mount
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });
    } catch (e) {}
  }, []);

  if (!order) {
    return (
      <div className="py-20 text-center">
        <p>Order not found.</p>
        <button onClick={() => navigateTo('home')} className="mt-4 text-forest-800 underline">
          Return to Home
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-cream-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Success Card */}
        <div className="bg-white rounded-3xl border border-cream-200 shadow-premium overflow-hidden">
          
          {/* Top Banner */}
          <div className="bg-forest-900 text-cream-50 p-6 sm:p-8 text-center space-y-3 relative">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500 text-forest-950 flex items-center justify-center shadow-lg animate-in zoom-in-75 duration-300">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">
                Order Placed Successfully!
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold">
                Thank You, {order.customerName.split(' ')[0]}!
              </h1>
              <p className="text-xs sm:text-sm text-forest-200 max-w-md mx-auto">
                Your fresh wood-pressed oil batch is being carefully packed for shipping.
              </p>
            </div>

            <div className="inline-block bg-forest-950/70 border border-forest-700/80 px-4 py-1.5 rounded-full text-xs font-mono text-amber-300">
              Order ID: #{order.id}
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Quick Status Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-cream-50 rounded-2xl border border-cream-200 text-xs text-center">
              <div>
                <span className="text-slate-400 block text-[11px]">Order Date</span>
                <span className="font-bold text-slate-800">
                  {new Date(order.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Payment</span>
                <span className="font-bold text-emerald-700 uppercase">{order.paymentMethod} • {order.paymentStatus}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Status</span>
                <span className="font-bold text-forest-800">{order.status}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Est. Delivery</span>
                <span className="font-bold text-slate-800">{order.estimatedDelivery}</span>
              </div>
            </div>

            {/* Delivery Address Details */}
            <div className="p-4 rounded-2xl border border-cream-200 bg-white space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-forest-900 uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-forest-700" />
                <span>Delivery Destination</span>
              </div>
              <div className="text-xs text-slate-700 pl-6 space-y-0.5">
                <p className="font-semibold text-slate-900">{order.shippingAddress.fullName}</p>
                <p>{order.shippingAddress.street}</p>
                {order.shippingAddress.landmark && <p>Landmark: {order.shippingAddress.landmark}</p>}
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
                <p className="text-slate-500 pt-1">Contact: {order.shippingAddress.phone}</p>
              </div>
            </div>

            {/* Ordered Items List */}
            <div className="space-y-3">
              <h3 className="font-serif text-base font-bold text-slate-900">
                Items in this Consignment:
              </h3>
              <div className="divide-y divide-cream-100 border border-cream-200 rounded-2xl overflow-hidden bg-white">
                {order.items.map((item, idx) => (
                  <div key={idx} className="p-3.5 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg border border-cream-200 shrink-0" />
                      <div>
                        <p className="font-bold text-slate-900">{item.name}</p>
                        <p className="text-slate-500 text-[11px]">
                          Pack Size: <span className="text-amber-800 font-semibold">{item.size}</span> • Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-slate-900">
                      ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Summary */}
            <div className="p-4 bg-cream-50 rounded-2xl border border-cream-200 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-slate-800">₹{order.subtotal.toLocaleString('en-IN')}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Discount ({order.couponCode || 'PROMO'})</span>
                  <span>-₹{order.discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{order.shippingFee === 0 ? <strong className="text-emerald-700">FREE</strong> : `₹${order.shippingFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-forest-950 pt-2 border-t border-cream-200">
                <span>Total Paid / Payable</span>
                <span>₹{order.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Next Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={() => navigateTo('my-orders')}
                className="w-full sm:w-1/2 py-3 bg-forest-800 hover:bg-forest-900 text-white font-semibold text-xs rounded-xl shadow-sm transition flex items-center justify-center space-x-2"
              >
                <Package className="w-4 h-4" />
                <span>Track Order in My Account</span>
              </button>

              <button
                onClick={() => navigateTo('catalog')}
                className="w-full sm:w-1/2 py-3 bg-cream-100 hover:bg-cream-200 text-forest-900 font-semibold text-xs rounded-xl border border-cream-300 transition flex items-center justify-center space-x-2"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Print Receipt Trigger */}
            <div className="text-center pt-2">
              <button
                onClick={handlePrint}
                className="text-xs text-slate-500 hover:text-forest-800 inline-flex items-center space-x-1"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print or Save Invoice Receipt</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
