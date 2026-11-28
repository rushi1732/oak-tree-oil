import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { Product, Order, OrderStatus, ProductCategory, PackSize } from '../types';
import { 
  ShieldCheck, 
  Package, 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Plus, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  Search, 
  Filter, 
  AlertCircle, 
  ArrowLeft,
  FileText,
  BarChart3,
  Layers,
  X
} from 'lucide-react';

export const AdminDashboardView: React.FC = () => {
  const { 
    currentUser, 
    products, 
    orders, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    toggleProductStock, 
    updateOrderStatus, 
    navigateTo,
    showToast
  } = useDatabase();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'customers' | 'reports'>('overview');
  
  // Guard check: Normal customers must not access admin controls
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="min-h-screen bg-cream-50 py-20 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-3xl border border-rose-200 shadow-premium max-w-md text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-slate-900">
            Admin Access Restricted
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            You must be signed in with store administrative privileges to access this dashboard. Normal customer accounts are blocked.
          </p>
          <div className="flex gap-2 pt-2">
            <button
              onClick={() => navigateTo('admin-login')}
              className="flex-1 py-2.5 bg-forest-800 text-white font-semibold text-xs rounded-xl"
            >
              Admin Sign In
            </button>
            <button
              onClick={() => navigateTo('home')}
              className="flex-1 py-2.5 bg-cream-100 text-slate-800 font-semibold text-xs rounded-xl border border-cream-300"
            >
              Public Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  const totalProductsCount = products.length;
  // unique customers from orders + registered
  const uniqueCustomersCount = new Set(orders.map((o) => o.customerEmail)).size + 2;
  const averageOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;

  // Product modal state
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    tagline: '',
    category: 'Groundnut Oil' as ProductCategory,
    description: '',
    fullDescription: '',
    traditionalMethod: 'Traditional Vaagai wood churned at slow RPM below 42°C, khadi cotton filtered.',
    smokePoint: '230°C - High smoke point',
    aroma: 'Nutty and aromatic',
    origin: 'Gujarat, India',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    price500ml: 220,
    price1L: 410,
    price5L: 1950,
    stock1L: 50
  });

  // Order Details Modal state
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('All');

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter !== 'All' && o.status !== orderStatusFilter) return false;
    if (orderSearchQuery.trim()) {
      const q = orderSearchQuery.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleOpenAddProduct = () => {
    setEditingProductId(null);
    setProductForm({
      name: '',
      tagline: '',
      category: 'Groundnut Oil',
      description: '',
      fullDescription: '',
      traditionalMethod: 'Traditional Vaagai wood churned at slow RPM below 42°C, khadi cotton filtered.',
      smokePoint: '230°C - High smoke point',
      aroma: 'Nutty and authentic',
      origin: 'Gujarat, India',
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
      price500ml: 220,
      price1L: 410,
      price5L: 1950,
      stock1L: 50
    });
    setShowProductModal(true);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    const p500 = prod.sizes.find((s) => s.size === '500ml')?.price || 220;
    const p1 = prod.sizes.find((s) => s.size === '1L')?.price || 410;
    const p5 = prod.sizes.find((s) => s.size === '5L')?.price || 1950;
    const stock = prod.sizes.find((s) => s.size === '1L')?.stock || 50;

    setProductForm({
      name: prod.name,
      tagline: prod.tagline,
      category: prod.category,
      description: prod.description,
      fullDescription: prod.fullDescription,
      traditionalMethod: prod.traditionalMethod,
      smokePoint: prod.smokePoint,
      aroma: prod.aroma,
      origin: prod.origin,
      image: prod.image,
      price500ml: p500,
      price1L: p1,
      price5L: p5,
      stock1L: stock
    });
    setShowProductModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.description) {
      showToast('Please fill all required product details.', 'error');
      return;
    }

    const sizes = [
      { size: '500ml' as PackSize, price: Number(productForm.price500ml), originalPrice: Math.round(Number(productForm.price500ml) * 1.2), stock: 40, sku: `OAK-${Date.now()}-500` },
      { size: '1L' as PackSize, price: Number(productForm.price1L), originalPrice: Math.round(Number(productForm.price1L) * 1.2), stock: Number(productForm.stock1L), sku: `OAK-${Date.now()}-1000` },
      { size: '5L' as PackSize, price: Number(productForm.price5L), originalPrice: Math.round(Number(productForm.price5L) * 1.2), stock: 15, sku: `OAK-${Date.now()}-5000` }
    ];

    if (editingProductId) {
      updateProduct(editingProductId, {
        name: productForm.name,
        tagline: productForm.tagline,
        category: productForm.category,
        description: productForm.description,
        fullDescription: productForm.fullDescription || productForm.description,
        traditionalMethod: productForm.traditionalMethod,
        smokePoint: productForm.smokePoint,
        aroma: productForm.aroma,
        origin: productForm.origin,
        image: productForm.image,
        sizes
      });
    } else {
      addProduct({
        name: productForm.name,
        tagline: productForm.tagline,
        category: productForm.category,
        description: productForm.description,
        fullDescription: productForm.fullDescription || productForm.description,
        traditionalMethod: productForm.traditionalMethod,
        smokePoint: productForm.smokePoint,
        aroma: productForm.aroma,
        origin: productForm.origin,
        bestFor: ['Daily Cooking', 'Tadka'],
        healthHighlights: ['100% Cold-Pressed', 'Zero Trans Fats', 'Rich in MUFA'],
        nutrition: {
          energy: '884 kcal',
          totalFat: '100g',
          mufa: '45.0g',
          pufa: '35.0g',
          sfa: '15.0g',
          vitaminE: '15.0mg',
          cholesterol: '0mg'
        },
        image: productForm.image,
        secondaryImages: [],
        sizes,
        rating: 5.0,
        reviewCount: 1,
        isFeatured: false,
        isBestSeller: false,
        inStock: true
      });
    }

    setShowProductModal(false);
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs text-amber-400 font-semibold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>OAK TREE OIL • STORE ADMINISTRATION</span>
            </div>
            <h1 className="font-serif text-3xl font-bold text-white">
              Executive Commerce Dashboard
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigateTo('home')}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center space-x-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Public Store</span>
            </button>
            <button
              onClick={handleOpenAddProduct}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-xl transition flex items-center space-x-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Oil</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 border-b border-slate-800 my-6 overflow-x-auto pb-1">
          {[
            { id: 'overview', label: 'Overview & Metrics', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'products', label: `Products (${products.length})`, icon: <ShoppingBag className="w-4 h-4" /> },
            { id: 'orders', label: `Orders (${orders.length})`, icon: <Package className="w-4 h-4" /> },
            { id: 'customers', label: 'Customers', icon: <Users className="w-4 h-4" /> },
            { id: 'reports', label: 'Sales Reports', icon: <TrendingUp className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 shadow-md">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2 font-medium">
                  <span>Total Revenue</span>
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-white">
                  ₹{totalRevenue.toLocaleString('en-IN')}
                </div>
                <span className="text-[11px] text-emerald-400 mt-1 block">
                  +18.4% vs last week
                </span>
              </div>

              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 shadow-md">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2 font-medium">
                  <span>Total Orders</span>
                  <Package className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-white">
                  {totalOrdersCount}
                </div>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  100% fulfillment rate
                </span>
              </div>

              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 shadow-md">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2 font-medium">
                  <span>Unique Customers</span>
                  <Users className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl font-bold text-white">
                  {uniqueCustomersCount}
                </div>
                <span className="text-[11px] text-emerald-400 mt-1 block">
                  High repeat rate
                </span>
              </div>

              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 shadow-md">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2 font-medium">
                  <span>Avg Order Value (AOV)</span>
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-bold text-white">
                  ₹{averageOrderValue.toLocaleString('en-IN')}
                </div>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  Bulk 5L family tins preferred
                </span>
              </div>
            </div>

            {/* Recent Orders Snapshot */}
            <div className="bg-slate-800/80 rounded-2xl border border-slate-700/80 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-white">
                  Recent Orders Stream
                </h3>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs font-semibold text-amber-400 hover:underline"
                >
                  View All Orders
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-700 text-slate-400">
                      <th className="py-2.5 px-3">Order ID</th>
                      <th className="py-2.5 px-3">Customer</th>
                      <th className="py-2.5 px-3">Amount</th>
                      <th className="py-2.5 px-3">Payment</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/60">
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.id} className="hover:bg-slate-700/30">
                        <td className="py-3 px-3 font-mono font-bold text-amber-300">{o.id}</td>
                        <td className="py-3 px-3">{o.customerName}</td>
                        <td className="py-3 px-3 font-semibold">₹{o.total.toLocaleString('en-IN')}</td>
                        <td className="py-3 px-3 uppercase text-[10px] text-slate-400">{o.paymentMethod} • {o.paymentStatus}</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-700 text-slate-200">
                            {o.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            onClick={() => setSelectedOrderDetails(o)}
                            className="text-amber-400 hover:text-amber-300 font-semibold"
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: PRODUCTS MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-white">
                  Live Product Catalog & Inventory
                </h3>
                <p className="text-xs text-slate-400">
                  Update pricing, toggle stock status, add new oil varieties, or edit descriptions.
                </p>
              </div>
              <button
                onClick={handleOpenAddProduct}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center space-x-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-slate-800/80 rounded-2xl border border-slate-700/80 p-5 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex space-x-3 items-center">
                      <img src={prod.image} alt={prod.name} className="w-16 h-16 object-cover rounded-xl border border-slate-700 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] uppercase font-bold text-amber-400">
                          {prod.category}
                        </span>
                        <h4 className="font-serif text-sm font-bold text-white truncate">
                          {prod.name}
                        </h4>
                        <p className="text-xs text-slate-400 truncate">{prod.origin}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs bg-slate-900/60 p-2 rounded-xl">
                      {prod.sizes.map((s) => (
                        <div key={s.size}>
                          <span className="block text-[10px] text-slate-400">{s.size}</span>
                          <span className="font-bold text-white">₹{s.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-700/70 flex items-center justify-between text-xs">
                    <button
                      onClick={() => toggleProductStock(prod.id)}
                      className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] transition ${
                        prod.inStock
                          ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700'
                          : 'bg-rose-900/60 text-rose-300 border border-rose-700'
                      }`}
                    >
                      {prod.inStock ? '● In Stock' : '○ Out of Stock'}
                    </button>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleOpenEditProduct(prod)}
                        className="p-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-200 transition"
                        title="Edit product"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteProduct(prod.id)}
                        className="p-1.5 bg-rose-900/50 hover:bg-rose-800 text-rose-300 rounded-lg transition"
                        title="Delete product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-white">
                  Customer Orders & Status Management
                </h3>
                <p className="text-xs text-slate-400">
                  Manage shipping status from Pending to Confivered, Shipped, and Delivered.
                </p>
              </div>

              {/* Status Filter */}
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-400">Status:</span>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
                >
                  <option value="All">All Statuses</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="bg-slate-800/80 rounded-2xl border border-slate-700/80 overflow-hidden shadow-md">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-700 text-slate-400 bg-slate-900/40">
                      <th className="py-3 px-4">Order ID</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Destination</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Update Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/60">
                    {filteredOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-slate-700/30">
                        <td className="py-3.5 px-4 font-mono font-bold text-amber-300">
                          {ord.id}
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-white">{ord.customerName}</p>
                          <p className="text-[11px] text-slate-400">{ord.customerPhone}</p>
                        </td>
                        <td className="py-3.5 px-4 text-slate-300">
                          {ord.shippingAddress.city}, {ord.shippingAddress.state}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-white">
                          ₹{ord.total.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={ord.status}
                            onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                            className="bg-slate-900 border border-slate-700 text-xs text-amber-300 rounded-lg px-2.5 py-1 focus:outline-none"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => setSelectedOrderDetails(ord)}
                            className="px-3 py-1 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 rounded-lg font-semibold text-xs"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CUSTOMERS */}
        {activeTab === 'customers' && (
          <div className="space-y-6">
            <h3 className="font-serif text-lg font-bold text-white">
              Customer Accounts & Spend Analytics
            </h3>

            <div className="bg-slate-800/80 rounded-2xl border border-slate-700/80 overflow-hidden shadow-md">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-700 text-slate-400 bg-slate-900/40">
                    <th className="py-3 px-4">Customer Name</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Phone</th>
                    <th className="py-3 px-4">Orders Placed</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/60">
                  <tr className="hover:bg-slate-700/30">
                    <td className="py-3.5 px-4 font-bold text-white">Priya Sharma</td>
                    <td className="py-3.5 px-4 text-slate-300">priya.sharma@example.com</td>
                    <td className="py-3.5 px-4 text-slate-300">+91 98201 45678</td>
                    <td className="py-3.5 px-4 font-bold text-amber-400">2 Orders (₹3,149)</td>
                    <td className="py-3.5 px-4 text-emerald-400 font-semibold">Active & Verified</td>
                  </tr>
                  <tr className="hover:bg-slate-700/30">
                    <td className="py-3.5 px-4 font-bold text-white">Rajesh Patel</td>
                    <td className="py-3.5 px-4 text-slate-300">rajesh.patel@example.com</td>
                    <td className="py-3.5 px-4 text-slate-300">+91 94260 88219</td>
                    <td className="py-3.5 px-4 font-bold text-amber-400">1 Order (₹3,713)</td>
                    <td className="py-3.5 px-4 text-emerald-400 font-semibold">Active & Verified</td>
                  </tr>
                  <tr className="hover:bg-slate-700/30">
                    <td className="py-3.5 px-4 font-bold text-white">Ananya Iyer</td>
                    <td className="py-3.5 px-4 text-slate-300">ananya.iyer@example.com</td>
                    <td className="py-3.5 px-4 text-slate-300">+91 97401 22345</td>
                    <td className="py-3.5 px-4 font-bold text-amber-400">1 Order (₹610)</td>
                    <td className="py-3.5 px-4 text-emerald-400 font-semibold">Active & Verified</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: REPORTS & ANALYTICS */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <h3 className="font-serif text-lg font-bold text-white">
              Sales Distribution & Oil Category Performance
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-4">
                <h4 className="font-bold text-sm text-amber-400">
                  Revenue Share by Edible Oil Variety
                </h4>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Wood Pressed Groundnut Oil</span>
                      <span className="font-bold">48% (₹48,200)</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2">
                      <div className="bg-amber-500 h-2 rounded-full" style={{ width: '48%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Extra Virgin Coconut Oil</span>
                      <span className="font-bold">24% (₹24,100)</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '24%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Gingelly Sesame Oil</span>
                      <span className="font-bold">16% (₹16,050)</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '16%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Kachi Ghani Mustard & Sunflower</span>
                      <span className="font-bold">12% (₹12,050)</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '12%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-4">
                <h4 className="font-bold text-sm text-emerald-400">
                  Packaging Size Popularity
                </h4>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>5 Litres Family Tin</span>
                      <span className="font-bold">52% of total volume</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '52%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>1 Litre Glass & Pet Bottle</span>
                      <span className="font-bold">36% of total volume</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2">
                      <div className="bg-amber-500 h-2 rounded-full" style={{ width: '36%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>500ml Trial Bottle</span>
                      <span className="font-bold">12% of total volume</span>
                    </div>
                    <div className="w-full bg-slate-900 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '12%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Add / Edit Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <h3 className="font-serif text-xl font-bold text-white">
                {editingProductId ? 'Edit Product Oil' : 'Add New Cold-Pressed Oil'}
              </h3>
              <button onClick={() => setShowProductModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Oil Name *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    placeholder="e.g. Cold Pressed Walnut Oil"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Category *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  >
                    <option value="Groundnut Oil">Groundnut Oil</option>
                    <option value="Coconut Oil">Coconut Oil</option>
                    <option value="Sesame Oil">Sesame Oil</option>
                    <option value="Sunflower Oil">Sunflower Oil</option>
                    <option value="Mustard Oil">Mustard Oil</option>
                    <option value="Specialty Oils">Specialty Oils</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Short Tagline</label>
                <input
                  type="text"
                  value={productForm.tagline}
                  onChange={(e) => setProductForm({ ...productForm, tagline: e.target.value })}
                  placeholder="e.g. 100% Raw wood pressed from Himalayan nuts"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Short Description *</label>
                <textarea
                  required
                  rows={2}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">500ml Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.price500ml}
                    onChange={(e) => setProductForm({ ...productForm, price500ml: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">1 Litre Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.price1L}
                    onChange={(e) => setProductForm({ ...productForm, price1L: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">5 Litres Price (₹)</label>
                  <input
                    type="number"
                    value={productForm.price5L}
                    onChange={(e) => setProductForm({ ...productForm, price5L: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Product Image URL</label>
                <input
                  type="url"
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div className="flex space-x-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition"
                >
                  {editingProductId ? 'Save Product Changes' : 'Publish Product to Store'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-4 py-3 bg-slate-800 text-slate-300 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Details View Modal */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-4 shadow-2xl relative text-xs">
            <button
              onClick={() => setSelectedOrderDetails(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-lg font-bold text-white border-b border-slate-800 pb-3">
              Order Details — #{selectedOrderDetails.id}
            </h3>

            <div className="grid grid-cols-2 gap-3 text-slate-300">
              <div>
                <span className="text-slate-500 block">Customer</span>
                <p className="font-bold text-white">{selectedOrderDetails.customerName}</p>
                <p>{selectedOrderDetails.customerEmail}</p>
                <p>{selectedOrderDetails.customerPhone}</p>
              </div>
              <div>
                <span className="text-slate-500 block">Shipping Address</span>
                <p>{selectedOrderDetails.shippingAddress.street}</p>
                <p>{selectedOrderDetails.shippingAddress.city}, {selectedOrderDetails.shippingAddress.state} - {selectedOrderDetails.shippingAddress.pincode}</p>
              </div>
            </div>

            <div className="border border-slate-800 rounded-xl p-3 space-y-2 bg-slate-950/60">
              <span className="font-bold text-amber-400 block">Ordered Products:</span>
              {selectedOrderDetails.items.map((it, idx) => (
                <div key={idx} className="flex justify-between items-center text-slate-200">
                  <span>{it.name} ({it.size}) × {it.quantity}</span>
                  <span className="font-bold">₹{it.unitPrice * it.quantity}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2 text-sm font-bold text-white">
              <span>Total Value:</span>
              <span className="text-amber-400">₹{selectedOrderDetails.total.toLocaleString('en-IN')}</span>
            </div>

            <div className="pt-2">
              <label className="block text-slate-400 mb-1">Change Order Status:</label>
              <select
                value={selectedOrderDetails.status}
                onChange={(e) => {
                  updateOrderStatus(selectedOrderDetails.id, e.target.value as OrderStatus);
                  setSelectedOrderDetails({ ...selectedOrderDetails, status: e.target.value as OrderStatus });
                }}
                className="w-full bg-slate-800 border border-slate-700 text-amber-400 p-2.5 rounded-xl font-bold text-xs"
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
