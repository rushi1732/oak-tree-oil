import React, { useState, useMemo } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { Product, ProductCategory, PackSize } from '../types';
import { 
  ShoppingBag, 
  Search, 
  SlidersHorizontal, 
  Star, 
  Eye, 
  MapPin, 
  Sparkles,
  Filter,
  X
} from 'lucide-react';

export const CatalogView: React.FC = () => {
  const { products, addToCart, setSelectedProduct, navigateTo, viewParams } = useDatabase();

  const [selectedCategory, setSelectedCategory] = useState<string>(viewParams.category || 'All');
  const [searchQuery, setSearchQuery] = useState<string>(viewParams.search || '');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [selectedPackSizes, setSelectedPackSizes] = useState<Record<string, PackSize>>({});
  const [onlyInStock, setOnlyInStock] = useState(false);

  const categories: (string)[] = [
    'All',
    'Groundnut Oil',
    'Coconut Oil',
    'Sesame Oil',
    'Sunflower Oil',
    'Mustard Oil',
    'Specialty Oils'
  ];

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesTag = product.tagline.toLowerCase().includes(q);
        const matchesCat = product.category.toLowerCase().includes(q);
        const matchesOrigin = product.origin.toLowerCase().includes(q);
        if (!matchesName && !matchesTag && !matchesCat && !matchesOrigin) {
          return false;
        }
      }
      // In stock
      if (onlyInStock && !product.inStock) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      const priceA = a.sizes[0].price;
      const priceB = b.sizes[0].price;

      if (sortBy === 'price-low') return priceA - priceB;
      if (sortBy === 'price-high') return priceB - priceA;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'bestseller') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, selectedCategory, searchQuery, sortBy, onlyInStock]);

  const handleSizeSelect = (productId: string, size: PackSize) => {
    setSelectedPackSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const handleAddToCart = (product: Product) => {
    const size = selectedPackSizes[product.id] || '1L';
    addToCart(product, size, 1);
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    navigateTo('product-detail', { id: product.id });
  };

  return (
    <div className="bg-cream-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-xs text-slate-500 mb-2">
            <button onClick={() => navigateTo('home')} className="hover:text-forest-800">Home</button>
            <span>/</span>
            <span className="text-forest-900 font-semibold">Shop All Pure Oils</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-forest-950">
            Heritage Cold-Pressed Edible Oils
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl">
            100% natural, unrefined, and traditionally extracted in Vaagai wood churners. Select from 500ml glass bottles, 1 Litre bottles, or 5 Litre family tins.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-cream-200 shadow-soft mb-8 space-y-4">
          
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? 'bg-forest-800 text-cream-50 shadow-sm'
                    : 'bg-cream-50 text-slate-700 hover:bg-cream-100 border border-cream-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search, Sort & Stock Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-cream-100">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by oil name, seed, or region..."
                className="w-full pl-9 pr-8 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort & In Stock Options */}
            <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
              <label className="flex items-center space-x-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="rounded border-cream-300 text-forest-700 focus:ring-forest-500"
                />
                <span>In Stock Only</span>
              </label>

              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500 hidden sm:inline">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 text-xs bg-cream-50 border border-cream-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-600 text-slate-800 font-medium"
                >
                  <option value="featured">Featured First</option>
                  <option value="bestseller">Best Sellers</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

          </div>

        </div>

        {/* Catalog Results Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-cream-200 p-12 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-cream-100 flex items-center justify-center text-forest-500">
              <Filter className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900">
              No pure oils matched your criteria
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try adjusting your search terms or clearing category filters to view our full collection.
            </p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setOnlyInStock(false); }}
              className="px-4 py-2 bg-forest-800 text-cream-50 text-xs font-semibold rounded-xl hover:bg-forest-900 transition"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => {
              const currentSize = selectedPackSizes[product.id] || '1L';
              const packOption = product.sizes.find((s) => s.size === currentSize) || product.sizes[0];
              const discountPercent = Math.round(
                ((packOption.originalPrice - packOption.price) / packOption.originalPrice) * 100
              );

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-cream-200 overflow-hidden shadow-soft hover:shadow-premium transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Area */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Badges */}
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

                      {/* Origin pill */}
                      <div className="absolute bottom-3 left-3 bg-forest-950/80 backdrop-blur-sm text-cream-100 text-[10px] font-medium px-2.5 py-1 rounded-full flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-amber-400" />
                        <span>{product.origin.split(',')[0]}</span>
                      </div>

                      {/* Quick Details Eye */}
                      <button
                        onClick={() => handleViewDetails(product)}
                        className="absolute bottom-3 right-3 p-2 bg-white/90 hover:bg-white text-forest-900 rounded-lg shadow-md transition opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Content Details */}
                    <div className="p-5 space-y-3">
                      
                      {/* Category & Rating */}
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-forest-700 uppercase tracking-wider text-[10px]">
                          {product.category}
                        </span>
                        <div className="flex items-center text-amber-600 font-semibold">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-1" />
                          <span>{product.rating}</span>
                          <span className="text-slate-400 ml-0.5 font-normal">({product.reviewCount})</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3
                        onClick={() => handleViewDetails(product)}
                        className="font-serif text-lg font-bold text-slate-900 group-hover:text-forest-800 transition cursor-pointer line-clamp-1"
                      >
                        {product.name}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>

                      {/* Pack Size Selector */}
                      <div className="pt-2">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 uppercase tracking-wider mb-1.5">
                          <span>Select Size:</span>
                          <span className="text-forest-700 lowercase font-normal">
                            {packOption.stock} left in stock
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {product.sizes.map((s) => (
                            <button
                              key={s.size}
                              onClick={() => handleSizeSelect(product.id, s.size)}
                              className={`py-1.5 text-xs font-semibold rounded-lg border transition ${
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

                  {/* Bottom Price & Add to Cart */}
                  <div className="p-5 pt-0 border-t border-cream-100 mt-2 space-y-3">
                    
                    <div className="flex items-baseline justify-between pt-3">
                      <div>
                        <span className="text-xl font-bold text-forest-950">
                          ₹{packOption.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-400 line-through ml-2">
                          ₹{packOption.originalPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                        Fresh Batch
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleViewDetails(product)}
                        className="py-2.5 px-3 border border-forest-300 text-forest-800 hover:bg-forest-50 font-semibold text-xs rounded-xl transition text-center"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="py-2.5 px-3 bg-forest-800 hover:bg-forest-900 text-white font-semibold text-xs rounded-xl shadow-sm transition flex items-center justify-center space-x-1.5"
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
        )}

      </div>
    </div>
  );
};
