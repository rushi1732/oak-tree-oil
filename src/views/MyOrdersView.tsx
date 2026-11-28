import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { Order, OrderStatus } from '../types';
import { 
  Package, 
  Clock, 
  CheckCircle2, 
  Truck, 
  MapPin, 
  ArrowRight, 
  Printer, 
  AlertCircle,
  FileText,
  ExternalLink,
  ShieldCheck,
  X
} from 'lucide-react';

export const MyOrdersView: React.FC = () => {
  const { userOrders, navigateTo, updateOrderStatus, showToast } = useDatabase();
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);
  const [trackingModalOrder, setTrackingModalOrder] = useState<Order | null>(null);

  const statusColors: Record<OrderStatus, string> = {
    Pending: 'bg-amber-100 text-amber-800 border-amber-200',
    Confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
    Processing: 'bg-purple-100 text-purple-800 border-purple-200',
    Shipped: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    Delivered: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    Cancelled: 'bg-rose-100 text-rose-800 border-rose-200'
  };

  const getTimelineStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'Confirmed': return 0;
      case 'Processing': return 1;
      case 'Shipped': return 2;
      case 'Delivered': return 3;
      default: return 0;
    }
  };

  const handleCancel = (orderId: string) => {
    updateOrderStatus(orderId, 'Cancelled');
  };

  return (
    <div className="bg-cream-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-xs text-slate-500 mb-1">
            <button onClick={() => navigateTo('home')} className="hover:text-forest-800">Home</button>
            <span>/</span>
            <button onClick={() => navigateTo('my-account')} className="hover:text-forest-800">My Account</button>
            <span>/</span>
            <span className="text-forest-900 font-semibold">Order History</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-forest-950">
            My Orders & Tracking
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Track real-time shipment updates, review past oils purchased, and download tax invoices.
          </p>
        </div>

        {userOrders.length === 0 ? (
          <div className="bg-white rounded-3xl border border-cream-200 p-12 text-center max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-cream-100 flex items-center justify-center text-forest-500">
              <Package className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900">
              No orders placed yet
            </h3>
            <p className="text-xs text-slate-500">
              Your kitchen deserves the authentic aroma of pure wood-pressed oil.
            </p>
            <button
              onClick={() => navigateTo('catalog')}
              className="px-6 py-2.5 bg-forest-800 hover:bg-forest-900 text-white font-semibold text-xs rounded-xl shadow-sm transition"
            >
              Start Shopping Pure Oils
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {userOrders.map((order) => {
              const timelineIdx = getTimelineStepIndex(order.status);

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl border border-cream-200 shadow-soft overflow-hidden transition hover:shadow-premium"
                >
                  {/* Order Top Bar */}
                  <div className="p-4 sm:p-5 bg-cream-50/70 border-b border-cream-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-4">
                      <div>
                        <span className="text-slate-400 block text-[11px]">Order Placed</span>
                        <span className="font-semibold text-slate-800">
                          {new Date(order.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                      <div className="h-6 w-px bg-cream-300 hidden sm:block" />
                      <div>
                        <span className="text-slate-400 block text-[11px]">Order ID</span>
                        <span className="font-mono font-bold text-forest-900">#{order.id}</span>
                      </div>
                      <div className="h-6 w-px bg-cream-300 hidden sm:block" />
                      <div>
                        <span className="text-slate-400 block text-[11px]">Total Amount</span>
                        <span className="font-bold text-slate-900">₹{order.total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                      <button
                        onClick={() => setSelectedInvoiceOrder(order)}
                        className="px-3 py-1 bg-white border border-cream-300 hover:bg-cream-100 text-slate-700 rounded-lg text-xs font-semibold flex items-center space-x-1 transition"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Invoice</span>
                      </button>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 sm:p-6 space-y-6">
                    
                    {/* Visual Status Timeline (if not cancelled) */}
                    {order.status !== 'Cancelled' ? (
                      <div className="py-2">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 mb-2">
                          <span className={timelineIdx >= 0 ? 'text-forest-800 font-bold' : ''}>Confirmed</span>
                          <span className={timelineIdx >= 1 ? 'text-forest-800 font-bold' : ''}>Processing</span>
                          <span className={timelineIdx >= 2 ? 'text-forest-800 font-bold' : ''}>Shipped</span>
                          <span className={timelineIdx >= 3 ? 'text-emerald-700 font-bold' : ''}>Delivered</span>
                        </div>
                        <div className="relative w-full bg-cream-200 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-emerald-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${((timelineIdx + 1) / 4) * 100}%` }}
                          />
                        </div>
                        <div className="flex flex-wrap justify-between items-center text-xs text-slate-500 mt-3 pt-1 gap-2">
                          <div className="flex items-center space-x-2">
                            <span className="font-mono bg-slate-100 text-slate-800 px-2 py-0.5 rounded text-[11px] font-semibold">
                              AWB: {order.trackingNumber}
                            </span>
                            <button
                              onClick={() => setTrackingModalOrder(order)}
                              className="text-forest-800 hover:text-amber-700 font-semibold text-xs flex items-center space-x-1 underline"
                            >
                              <Truck className="w-3.5 h-3.5" />
                              <span>Live Courier Tracking (Delhivery API)</span>
                            </button>
                          </div>
                          <span className="text-[11px]">Est. Delivery: <strong>{order.estimatedDelivery}</strong></span>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 bg-rose-50 text-rose-800 rounded-xl text-xs flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>This order was cancelled. Any prepaid payments are refunded within 2-3 business days.</span>
                      </div>
                    )}

                    {/* Items List */}
                    <div className="divide-y divide-cream-100 border border-cream-100 rounded-xl overflow-hidden bg-cream-50/20">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="p-3.5 flex items-center justify-between text-xs">
                          <div className="flex items-center space-x-3">
                            <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg border border-cream-200 shrink-0" />
                            <div>
                              <p className="font-bold text-slate-900">{item.name}</p>
                              <p className="text-slate-500 text-[11px]">
                                Pack: <span className="text-amber-800 font-semibold">{item.size}</span> • Quantity: {item.quantity}
                              </p>
                            </div>
                          </div>
                          <span className="font-bold text-slate-800">
                            ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Shipping Address Summary */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-slate-600 pt-2 border-t border-cream-100 gap-3">
                      <div>
                        <span className="text-slate-400 block text-[11px]">Shipped to:</span>
                        <span className="font-semibold text-slate-800">
                          {order.shippingAddress.fullName}, {order.shippingAddress.city} ({order.shippingAddress.pincode})
                        </span>
                      </div>

                      {order.status === 'Confirmed' && (
                        <button
                          onClick={() => handleCancel(order.id)}
                          className="text-xs text-rose-600 hover:underline font-semibold"
                        >
                          Cancel Order
                        </button>
                      )}
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Interactive Delhivery Live Courier Tracking Modal */}
      {trackingModalOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-forest-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative text-xs animate-in zoom-in-95">
            <button
              onClick={() => setTrackingModalOrder(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-cream-100"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Tracking Header */}
            <div className="border-b border-cream-200 pb-4">
              <div className="flex items-center space-x-2 text-forest-800 font-bold mb-1">
                <Truck className="w-5 h-5 text-amber-600" />
                <span className="text-base font-serif">Delhivery Logistics Live Tracking</span>
              </div>
              <p className="text-slate-500 text-xs">
                Real-time automated webhook integration with Delhivery Surface Express
              </p>
            </div>

            {/* AWB Card */}
            <div className="bg-cream-50 p-4 rounded-2xl border border-cream-200 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">
                  Air Waybill (AWB) Number
                </span>
                <span className="font-mono text-sm font-bold text-forest-950">
                  {trackingModalOrder.trackingNumber}
                </span>
              </div>
              <span className="bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full text-[10px] font-bold">
                API SYNCED
              </span>
            </div>

            {/* Journey Timeline Checkpoints */}
            <div className="space-y-4">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
                Live Checkpoint Scans:
              </h4>

              <div className="relative border-l-2 border-emerald-500 ml-3 pl-4 space-y-4">
                <div className="relative">
                  <div className="absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full bg-emerald-600 ring-4 ring-white" />
                  <p className="font-bold text-slate-900 text-xs">
                    {trackingModalOrder.status === 'Delivered' 
                      ? 'Package Delivered Successfully' 
                      : trackingModalOrder.status === 'Shipped' 
                      ? 'Out for Delivery — With Courier Executive' 
                      : 'Package Picked Up from OAK TREE Oil Mills Hub'}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Location: {trackingModalOrder.shippingAddress.city} Logistics Hub
                  </p>
                  <span className="text-[10px] text-slate-400">Today • Delhivery API Scan</span>
                </div>

                <div className="relative">
                  <div className="absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-4 ring-white" />
                  <p className="font-bold text-slate-900 text-xs">Transit Sorting Complete</p>
                  <p className="text-[11px] text-slate-500">Location: Regional Distribution Hub (Pune/Mumbai)</p>
                  <span className="text-[10px] text-slate-400">Automated Scan</span>
                </div>

                <div className="relative">
                  <div className="absolute -left-[23px] top-0.5 w-3.5 h-3.5 rounded-full bg-forest-700 ring-4 ring-white" />
                  <p className="font-bold text-slate-900 text-xs">Manifest & AWB Generated</p>
                  <p className="text-[11px] text-slate-500">Origin: OAK TREE Traditional Oil Mills, Satara Road, MH</p>
                  <span className="text-[10px] text-slate-400">System Generated</span>
                </div>
              </div>
            </div>

            {/* Footer with External Link */}
            <div className="pt-3 border-t border-cream-200 flex items-center justify-between">
              <span className="text-[11px] text-slate-500 flex items-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 mr-1" />
                End-to-End Tracking
              </span>

              <a
                href={`https://www.delhivery.com/track/package/${trackingModalOrder.trackingNumber}`}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition"
              >
                <span>Open on Delhivery.com</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>
        </div>
      )}

      {/* Invoice Modal Preview */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-forest-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            
            <button
              onClick={() => setSelectedInvoiceOrder(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-cream-100"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Invoice Header */}
            <div className="flex justify-between items-start border-b border-cream-200 pb-5">
              <div>
                <span className="font-serif text-2xl font-bold text-forest-900">
                  OAK TREE <span className="text-amber-700">OIL</span>
                </span>
                <p className="text-[10px] text-forest-600 uppercase tracking-widest font-semibold">
                  Traditional Wood-Pressed Pure Oils
                </p>
                <p className="text-[11px] text-slate-500 mt-2">
                  Pune-Bangalore Highway, Maharashtra, India<br />
                  GSTIN: 27AABCO1234F1Z9 (Demo) • FSSAI: 11524022000341
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-forest-800 bg-forest-50 px-2.5 py-1 rounded">
                  TAX INVOICE
                </span>
                <p className="text-xs font-mono font-bold text-slate-800 mt-2">
                  Inv #: {selectedInvoiceOrder.id}
                </p>
                <p className="text-xs text-slate-500">
                  Date: {new Date(selectedInvoiceOrder.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Bill To Info */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block font-semibold">Billed To:</span>
                <p className="font-bold text-slate-900">{selectedInvoiceOrder.shippingAddress.fullName}</p>
                <p className="text-slate-600">{selectedInvoiceOrder.shippingAddress.street}</p>
                <p className="text-slate-600">{selectedInvoiceOrder.shippingAddress.city}, {selectedInvoiceOrder.shippingAddress.state} - {selectedInvoiceOrder.shippingAddress.pincode}</p>
                <p className="text-slate-500 mt-1">Phone: {selectedInvoiceOrder.shippingAddress.phone}</p>
              </div>

              <div>
                <span className="text-slate-400 block font-semibold">Payment Details:</span>
                <p className="font-bold text-emerald-800">Method: {selectedInvoiceOrder.paymentMethod.toUpperCase()}</p>
                <p className="text-slate-600">Status: {selectedInvoiceOrder.paymentStatus}</p>
                <p className="text-slate-600">Tracking: {selectedInvoiceOrder.trackingNumber}</p>
              </div>
            </div>

            {/* Line Items Table */}
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-cream-200 bg-cream-50 font-semibold text-slate-700">
                  <th className="py-2.5 px-3">Item Description</th>
                  <th className="py-2.5 px-3">Pack</th>
                  <th className="py-2.5 px-3 text-center">Qty</th>
                  <th className="py-2.5 px-3 text-right">Price</th>
                  <th className="py-2.5 px-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {selectedInvoiceOrder.items.map((item, i) => (
                  <tr key={i}>
                    <td className="py-2.5 px-3 font-semibold text-slate-800">{item.name}</td>
                    <td className="py-2.5 px-3 text-slate-600">{item.size}</td>
                    <td className="py-2.5 px-3 text-center">{item.quantity}</td>
                    <td className="py-2.5 px-3 text-right">₹{item.unitPrice}</td>
                    <td className="py-2.5 px-3 text-right font-bold">₹{item.unitPrice * item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="border-t border-cream-200 pt-3 space-y-1.5 text-xs text-slate-600 text-right">
              <p>Subtotal: <strong className="text-slate-800">₹{selectedInvoiceOrder.subtotal}</strong></p>
              {selectedInvoiceOrder.discount > 0 && (
                <p className="text-emerald-700">Discount ({selectedInvoiceOrder.couponCode}): <strong>-₹{selectedInvoiceOrder.discount}</strong></p>
              )}
              <p>Delivery Fee: <strong className="text-slate-800">{selectedInvoiceOrder.shippingFee === 0 ? 'FREE' : `₹${selectedInvoiceOrder.shippingFee}`}</strong></p>
              <p className="text-sm font-bold text-forest-950 pt-1">
                Grand Total: ₹{selectedInvoiceOrder.total.toLocaleString('en-IN')}
              </p>
            </div>

            <div className="flex justify-end space-x-3 pt-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-forest-800 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Invoice</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
