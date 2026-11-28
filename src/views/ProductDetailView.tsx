import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { PackSize } from '../types';
import { 
  ShoppingBag, 
  Star, 
  ArrowLeft, 
  ShieldCheck, 
  Droplets, 
  CheckCircle2, 
  Sparkles, 
  Flame, 
  Truck, 
  MapPin, 
  Share2, 
  Clock,
  Heart
} from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const { 
    selectedProduct, 
    products, 
    addToCart, 
    setIsCartOpen, 
    navigateTo, 
    viewParams,
    showToast 
  } = useDatabase();

  // If selectedProduct is null, try to load from viewParams.id
  const product = selectedProduct || products.find((p) => p.id === viewParams.id) || products[0];

  const [selectedSize, setSelectedSize] = useState<PackSize>('1L');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'nutrition' | 'extraction' | 'culinary'>('details');
  const [mainImage, setMainImage] = useState(product?.image);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <p>Product not found.</p>
        <button onClick={() => navigateTo('catalog')} className="mt-4 text-forest-800 underline">
          Back to catalog
        </button>
      </div>
    );
  }

  const currentPack = product.sizes.find((s) => s.size === selectedSize) || product.sizes[0];
  const discountPercent = Math.round(
    ((currentPack.originalPrice - currentPack.price) / currentPack.originalPrice) * 100
  );

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity);
    setIsCartOpen(false);
    navigateTo('checkout');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Product link copied to clipboard!', 'info');
  };

  return (
    <div className="bg-cream-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 mb-6">
          <button onClick={() => navigateTo('home')} className="hover:text-forest-800">Home</button>
          <span>/</span>
          <button onClick={() => navigateTo('catalog')} className="hover:text-forest-800">Shop Oils</button>
          <span>/</span>
          <span className="text-forest-900 font-semibold truncate max-w-xs">{product.name}</span>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigateTo('catalog')}
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-forest-800 hover:text-forest-950 mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Catalog</span>
        </button>

        {/* Main Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white rounded-3xl border border-cream-200 p-6 sm:p-10 shadow-soft mb-12">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-100 border border-cream-200 shadow-inner">
              <img
                src={mainImage || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="bg-forest-900 text-cream-50 text-[11px] font-bold px-3 py-1 rounded-full shadow">
                  100% WOOD PRESSED
                </span>
                <span className="bg-amber-500 text-forest-950 text-[11px] font-bold px-3 py-1 rounded-full shadow">
                  SAVE {discountPercent}%
                </span>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setMainImage(product.image)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                  mainImage === product.image ? 'border-forest-800 shadow-md' : 'border-cream-300 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </button>
              {product.secondaryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                    mainImage === img ? 'border-forest-800 shadow-md' : 'border-cream-300 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Gallery view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Quality Badges Row */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-cream-100 text-center text-xs">
              <div className="p-3 bg-cream-50 rounded-xl border border-cream-200">
                <Droplets className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                <span className="font-semibold block text-slate-800">Unheated</span>
                <span className="text-[10px] text-slate-500">&lt; 42°C Cold Press</span>
              </div>
              <div className="p-3 bg-cream-50 rounded-xl border border-cream-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                <span className="font-semibold block text-slate-800">Lab Tested</span>
                <span className="text-[10px] text-slate-500">Zero Argemone</span>
              </div>
              <div className="p-3 bg-cream-50 rounded-xl border border-cream-200">
                <Truck className="w-4 h-4 text-forest-700 mx-auto mb-1" />
                <span className="font-semibold block text-slate-800">Fast Shipping</span>
                <span className="text-[10px] text-slate-500">Pan-India Delivery</span>
              </div>
            </div>

          </div>

          {/* Right Column: Product Meta, Pricing, Sizes & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Origin & Rating */}
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-1.5 text-forest-800 font-semibold bg-forest-50 px-2.5 py-1 rounded-lg border border-forest-100">
                <MapPin className="w-3.5 h-3.5" />
                <span>Single Origin: {product.origin}</span>
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-slate-600 font-semibold text-xs">
                  {product.rating} ({product.reviewCount} customer reviews)
                </span>
              </div>
            </div>

            {/* Title & Tagline */}
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950 leading-tight">
                {product.name}
              </h1>
              <p className="text-xs sm:text-sm text-amber-800 font-medium mt-1">
                {product.tagline}
              </p>
            </div>

            {/* Pricing Section */}
            <div className="p-4 bg-cream-50 rounded-2xl border border-cream-200 flex items-baseline justify-between">
              <div>
                <span className="text-3xl font-bold text-forest-950">
                  ₹{currentPack.price.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-slate-400 line-through ml-3">
                  ₹{currentPack.originalPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-emerald-700 font-bold ml-2">
                  (Save ₹{currentPack.originalPrice - currentPack.price})
                </span>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Inclusive of all taxes. Free shipping on orders above ₹499.
                </p>
              </div>

              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
                {currentPack.stock > 0 ? 'Fresh In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Pack Size Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <span className="uppercase tracking-wider">Select Pack Size:</span>
                <span className="text-forest-700 font-normal">
                  SKU: {currentPack.sku}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map((s) => (
                  <button
                    key={s.size}
                    onClick={() => setSelectedSize(s.size)}
                    className={`p-3 rounded-xl border text-center transition ${
                      selectedSize === s.size
                        ? 'bg-forest-800 text-cream-50 border-forest-800 shadow-md ring-2 ring-forest-500'
                        : 'bg-white text-slate-800 border-cream-300 hover:border-forest-400'
                    }`}
                  >
                    <span className="block text-sm font-bold">{s.size}</span>
                    <span className={`block text-xs mt-0.5 ${selectedSize === s.size ? 'text-amber-300' : 'text-slate-500'}`}>
                      ₹{s.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-4">
                <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Quantity:</span>
                <div className="flex items-center border border-cream-300 rounded-xl bg-white overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-slate-600 hover:bg-cream-100 text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-sm font-bold text-slate-900 min-w-[36px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-slate-600 hover:bg-cream-100 text-sm font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  className="py-3.5 px-6 bg-forest-800 hover:bg-forest-900 text-white font-semibold text-sm rounded-xl shadow-md transition flex items-center justify-center space-x-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Basket</span>
                </button>
                <button
                  onClick={handleBuyNow}
                  className="py-3.5 px-6 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-sm rounded-xl shadow-md transition flex items-center justify-center space-x-2"
                >
                  <span>Buy Now (Instant Checkout)</span>
                </button>
              </div>

              <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
                <button onClick={handleShare} className="flex items-center space-x-1 hover:text-forest-800">
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Product</span>
                </button>
                <span>Estimated dispatch within 24 hours</span>
              </div>
            </div>

          </div>

        </div>

        {/* Tabbed Product Details */}
        <div className="bg-white rounded-3xl border border-cream-200 shadow-soft overflow-hidden mb-16">
          
          {/* Tabs Bar */}
          <div className="flex border-b border-cream-200 overflow-x-auto bg-cream-50/70">
            {[
              { id: 'details', label: 'Overview & Highlights' },
              { id: 'nutrition', label: 'Nutritional Facts' },
              { id: 'extraction', label: 'Heritage Extraction' },
              { id: 'culinary', label: 'Smoke Point & Cooking Uses' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-6 text-xs sm:text-sm font-bold transition whitespace-nowrap border-b-2 ${
                  activeTab === tab.id
                    ? 'border-forest-800 text-forest-900 bg-white'
                    : 'border-transparent text-slate-600 hover:text-forest-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div className="p-6 sm:p-8">
            
            {activeTab === 'details' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-lg font-bold text-forest-950 mb-2">
                    About this Pure Oil
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {product.fullDescription}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest-800 mb-3">
                    Health & Wellness Highlights:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.healthHighlights.map((hl, i) => (
                      <div key={i} className="flex items-center space-x-2 text-xs text-slate-800 bg-cream-50 p-3 rounded-xl border border-cream-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-forest-950">
                    Typical Nutritional Values (Per 100g)
                  </h3>
                  <span className="text-xs text-slate-500">Tested by NABL Accredited Lab</span>
                </div>

                <div className="border border-cream-200 rounded-2xl overflow-hidden max-w-xl">
                  <table className="w-full text-xs text-left">
                    <tbody className="divide-y divide-cream-200">
                      <tr className="bg-cream-50/50">
                        <td className="py-2.5 px-4 font-semibold text-slate-700">Energy Value</td>
                        <td className="py-2.5 px-4 font-bold text-forest-900">{product.nutrition.energy}</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-slate-700">Total Fat</td>
                        <td className="py-2.5 px-4 text-slate-800">{product.nutrition.totalFat}</td>
                      </tr>
                      <tr className="bg-cream-50/50">
                        <td className="py-2.5 px-4 font-semibold text-slate-700 pl-8">
                          • Monounsaturated Fatty Acids (MUFA)
                        </td>
                        <td className="py-2.5 px-4 text-emerald-800 font-semibold">{product.nutrition.mufa}</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-slate-700 pl-8">
                          • Polyunsaturated Fatty Acids (PUFA)
                        </td>
                        <td className="py-2.5 px-4 text-emerald-800 font-semibold">{product.nutrition.pufa}</td>
                      </tr>
                      <tr className="bg-cream-50/50">
                        <td className="py-2.5 px-4 font-semibold text-slate-700 pl-8">
                          • Saturated Fatty Acids (SFA)
                        </td>
                        <td className="py-2.5 px-4 text-slate-800">{product.nutrition.sfa}</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-semibold text-slate-700">Natural Vitamin E</td>
                        <td className="py-2.5 px-4 font-bold text-forest-900">{product.nutrition.vitaminE}</td>
                      </tr>
                      <tr className="bg-emerald-50/50">
                        <td className="py-2.5 px-4 font-semibold text-emerald-900">Cholesterol</td>
                        <td className="py-2.5 px-4 font-bold text-emerald-700">{product.nutrition.cholesterol}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'extraction' && (
              <div className="space-y-4 max-w-2xl">
                <h3 className="font-serif text-lg font-bold text-forest-950">
                  How This Oil Is Extracted
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {product.traditionalMethod}
                </p>
                <div className="p-4 bg-forest-50 rounded-2xl border border-forest-200 text-xs text-forest-900 space-y-2">
                  <p className="font-bold flex items-center text-forest-900">
                    <Sparkles className="w-4 h-4 mr-1.5 text-amber-600" />
                    Why Vaagai Wood Matters:
                  </p>
                  <p>
                    Albizia lebbeck (Vaagai) wood has natural thermodynamic properties that prevent heat buildup during continuous crushing. While metal expellers heat seeds to above 120°C, our wooden mortaring keeps the oil below 42°C throughout the run.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'culinary' && (
              <div className="space-y-6">
                <div className="p-4 bg-cream-50 rounded-2xl border border-cream-200">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">
                    Smoke Point & Temperature Profile:
                  </span>
                  <p className="text-sm font-semibold text-forest-950">
                    {product.smokePoint}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest-800 mb-3">
                    Recommended Culinary Applications:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.bestFor.map((bf, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-800 bg-white p-3 rounded-xl border border-cream-300">
                        <Flame className="w-4 h-4 text-amber-600 shrink-0" />
                        <span className="font-medium">{bf}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
