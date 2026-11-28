import React, { useState } from 'react';
import { useDatabase } from '../../context/DatabaseContext';
import { Product, PackSize } from '../../types';
import { 
  ShoppingBag, 
  Star, 
  ArrowRight, 
  Eye, 
  Check, 
  Sparkles,
  Flame,
  MapPin
} from 'lucide-react';

export const FeaturedProducts: React.FC = () => {
  const { products, addToCart, navigateTo, setSelectedProduct } = useDatabase();
  
  // Track selected pack size per product card: { [productId]: '500ml' | '1L' | '5L' }
  const [selectedSizes, setSelectedSizes] = useState<Record<string, PackSize>>({
    'oak-groundnut-01': '1L',
    'oak-coconut-02': '1L',
    'oak-sesame-03': '1L',
    'oak-sunflower-04': '1L'
  });

  const featured = products.filter((p) => p.isFeatured).slice(0, 4);

  const handleSizeChange = (productId: string, size: PackSize) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleAddToCart = (product: Product) => {
    const size = selectedSizes[product.id] || '1L';
    addToCart(product, size, 1);
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    navigateTo('product-detail', { id: product.id });
  };

  return (
    <section className="py-20 bg-cream-50 border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-forest-700 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Handcrafted Harvest</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
              Featured Pure Cold-Pressed Oils
            </h2>
            <p className="text-sm text-slate-600 mt-2 max-w-xl">
              Slowly extracted in small batches using traditional wood press techniques. No refining, no palm oil blending, no synthetic deodorizing.
            </p>
          </div>

          <button
            onClick={() => navigateTo('catalog')}
            className="mt-4 md:mt-0 inline-flex items-center text-sm font-semibold text-forest-800 hover:text-amber-700 transition space-x-1.5"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {featured.map((product) => {
            const currentSize = selectedSizes[product.id] || '1L';
            const packOption = product.sizes.find((s) => s.size === currentSize) || product.sizes[0];
            const discountPercent = Math.round(
              ((packOption.originalPrice - packOption.price) / packOption.originalPrice) * 100
            );

            return (
              <div
                key={product.id}
                className="group bg-white rounded-2xl border border-cream-200 overflow-hidden shadow-soft hover:shadow-premium transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Badge: Best Seller or Discount */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {product.isBestSeller && (
                        <span className="bg-forest-900 text-cream-50 text-[10px] font-bold px-2 py-0.5 rounded shadow">
                          BESTSELLER
                        </span>
                      )}
                      <span className="bg-amber-500 text-forest-950 text-[10px] font-bold px-2 py-0.5 rounded shadow">
                        SAVE {discountPercent}%
                      </span>
                    </div>

                    {/* Quick View Button */}
                    <button
                      onClick={() => handleViewDetails(product)}
                      className="absolute bottom-3 right-3 p-2 bg-white/90 hover:bg-white text-forest-900 rounded-lg shadow-md transition opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-200"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5 space-y-3">
                    
                    {/* Origin & Rating */}
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center truncate max-w-[140px]">
                        <MapPin className="w-3 h-3 mr-1 text-forest-600 shrink-0" />
                        {product.origin.split(',')[0]}
                      </span>
                      <div className="flex items-center text-amber-600 font-semibold">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400 mr-1" />
                        <span>{product.rating}</span>
                        <span className="text-slate-400 ml-0.5 font-normal">({product.reviewCount})</span>
                      </div>
                    </div>

                    {/* Product Name */}
                    <h3 
                      onClick={() => handleViewDetails(product)}
                      className="font-serif text-base font-bold text-slate-900 group-hover:text-forest-800 transition cursor-pointer line-clamp-1"
                    >
                      {product.name}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Pack Size Selector Tabs */}
                    <div className="pt-1">
                      <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                        Select Pack Size:
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {product.sizes.map((s) => (
                          <button
                            key={s.size}
                            onClick={() => handleSizeChange(product.id, s.size)}
                            className={`py-1 text-xs font-semibold rounded-md border transition ${
                              currentSize === s.size
                                ? 'bg-forest-800 text-cream-50 border-forest-800 shadow-sm'
                                : 'bg-cream-50 text-slate-700 border-cream-300 hover:border-forest-400'
                            }`}
                          >
                            {s.size}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Bottom Pricing & Action */}
                <div className="p-4 sm:p-5 pt-0 border-t border-cream-100 mt-2 space-y-3">
                  
                  {/* Price Row */}
                  <div className="flex items-baseline justify-between pt-2">
                    <div>
                      <span className="text-lg font-bold text-forest-950">
                        ₹{packOption.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400 line-through ml-2">
                        ₹{packOption.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                      In Stock
                    </span>
                  </div>

                  {/* Add to Cart and Details Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleViewDetails(product)}
                      className="py-2 px-3 border border-forest-300 text-forest-800 hover:bg-forest-50 font-semibold text-xs rounded-xl transition text-center"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="py-2 px-3 bg-forest-800 hover:bg-forest-900 text-white font-semibold text-xs rounded-xl shadow-sm transition flex items-center justify-center space-x-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
