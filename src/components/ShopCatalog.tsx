import React, { useState, useMemo } from 'react';
import { 
  SlidersHorizontal, 
  LayoutGrid, 
  List, 
  RotateCcw, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  Check, 
  Search,
  Filter as FilterIcon,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, BRANDS, PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';

export const ShopCatalog: React.FC = () => {
  const { 
    language, 
    t, 
    filters, 
    setFilters, 
    resetFilters,
    selectedVehicle
  } = useStore();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    category: true,
    price: true,
    brand: true,
    rating: true
  });

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      // Category filter
      if (filters.category && filters.category !== 'all') {
        if (product.category !== filters.category) return false;
      }

      // Search Query
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const matchName = product.nameAr.toLowerCase().includes(q) || product.nameEn.toLowerCase().includes(q);
        const matchBrand = product.brand.toLowerCase().includes(q);
        const matchPartNo = product.partNumber.toLowerCase().includes(q) || product.oemNumber.toLowerCase().includes(q);
        if (!matchName && !matchBrand && !matchPartNo) return false;
      }

      // Price filter
      if (product.priceUSD < filters.minPrice || product.priceUSD > filters.maxPrice) {
        return false;
      }

      // Brands filter
      if (filters.brands.length > 0) {
        if (!filters.brands.includes(product.brand)) return false;
      }

      // Rating filter
      if (filters.minRating > 0 && product.rating < filters.minRating) {
        return false;
      }

      // In Stock filter
      if (filters.inStockOnly && !product.inStock) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.priceUSD - b.priceUSD;
      if (filters.sortBy === 'price-desc') return b.priceUSD - a.priceUSD;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'newest') return b.reviewsCount - a.reviewsCount;
      return 0; // relevance
    });
  }, [filters, selectedVehicle]);

  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleBrandToggle = (brand: string) => {
    setFilters(prev => {
      const exists = prev.brands.includes(brand);
      return {
        ...prev,
        brands: exists ? prev.brands.filter(b => b !== brand) : [...prev.brands, brand]
      };
    });
  };

  const handleRatingSelect = (rating: number) => {
    setFilters(prev => ({
      ...prev,
      minRating: prev.minRating === rating ? 0 : rating
    }));
  };

  return (
    <div className="space-y-6 text-start">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex items-center justify-between bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-2xl p-3.5 shadow-sm">
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white"
        >
          <FilterIcon className="w-4 h-4 text-red-500" />
          <span>{t.filters}</span>
          {(filters.brands.length > 0 || filters.category !== 'all' || filters.minRating > 0) && (
            <span className="w-2 h-2 rounded-full bg-red-500" />
          )}
        </button>
        <span className="text-xs text-slate-500 dark:text-zinc-400 font-semibold">
          {filteredProducts.length} {t.productsCount}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Filter Sidebar */}
        <aside className={`lg:col-span-3 bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-5 space-y-6 shadow-sm dark:shadow-xl ${
          isMobileFilterOpen 
            ? 'fixed inset-4 z-50 overflow-y-auto lg:static lg:inset-auto' 
            : 'hidden lg:block'
        }`}>
          {/* Filter Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-zinc-800">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-red-500" />
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white">
                {t.filters}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={resetFilters}
                className="text-[11px] text-slate-500 hover:text-red-500 dark:text-zinc-400 dark:hover:text-red-400 flex items-center gap-1 transition-colors font-bold"
                title="Reset Filters"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{language === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
              {isMobileFilterOpen && (
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="lg:hidden p-1 text-slate-400 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* 1. Category Filter */}
          <div className="space-y-3">
            <button
              onClick={() => toggleSection('category')}
              className="w-full flex items-center justify-between text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-200"
            >
              <span>{t.category}</span>
              {expandedSections.category ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
            </button>

            {expandedSections.category && (
              <div className="space-y-1 pt-1">
                <button
                  onClick={() => setFilters(prev => ({ ...prev, category: 'all' }))}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors text-start font-bold ${
                    filters.category === 'all'
                      ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                      : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span>{t.allCategories}</span>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-500">{PRODUCTS.length}</span>
                </button>

                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setFilters(prev => ({ ...prev, category: cat.id }))}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors text-start font-bold ${
                      filters.category === cat.id
                        ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                        : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>{language === 'ar' ? cat.nameAr : cat.nameEn}</span>
                    <span className="text-[10px] text-slate-400 dark:text-zinc-500">{cat.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 2. Price Range Filter */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-zinc-800/80">
            <button
              onClick={() => toggleSection('price')}
              className="w-full flex items-center justify-between text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-200"
            >
              <span>{t.price}</span>
              {expandedSections.price ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
            </button>

            {expandedSections.price && (
              <div className="space-y-3 pt-1">
                <div className="text-xs font-mono text-slate-600 dark:text-zinc-400 flex items-center justify-between font-bold">
                  <span>${filters.minPrice}</span>
                  <span className="text-red-600 dark:text-red-400 font-extrabold">${filters.maxPrice}</span>
                </div>

                <input
                  type="range"
                  min="10"
                  max="1000"
                  step="10"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                  className="w-full cursor-pointer h-1.5 bg-slate-200 dark:bg-zinc-700 rounded-lg appearance-none accent-red-600"
                />

                <div className="grid grid-cols-2 gap-2">
                  <div className="relative">
                    <span className="absolute start-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">$</span>
                    <input
                      type="number"
                      value={filters.minPrice}
                      onChange={(e) => setFilters(prev => ({ ...prev, minPrice: Number(e.target.value) }))}
                      className="w-full bg-slate-50 dark:bg-[#0f1217] border border-slate-200 dark:border-zinc-700 rounded-xl px-2.5 py-1.5 ps-6 text-xs text-slate-900 dark:text-white font-semibold"
                      placeholder="Min"
                    />
                  </div>
                  <div className="relative">
                    <span className="absolute start-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">$</span>
                    <input
                      type="number"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
                      className="w-full bg-slate-50 dark:bg-[#0f1217] border border-slate-200 dark:border-zinc-700 rounded-xl px-2.5 py-1.5 ps-6 text-xs text-slate-900 dark:text-white font-semibold"
                      placeholder="Max"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3. Brand Filter */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-zinc-800/80">
            <button
              onClick={() => toggleSection('brand')}
              className="w-full flex items-center justify-between text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-200"
            >
              <span>{t.brands}</span>
              {expandedSections.brand ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
            </button>

            {expandedSections.brand && (
              <div className="space-y-2 pt-1 max-h-56 overflow-y-auto pe-1">
                {BRANDS.map(brand => {
                  const isChecked = filters.brands.includes(brand);
                  return (
                    <label
                      key={brand}
                      onClick={() => handleBrandToggle(brand)}
                      className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white cursor-pointer select-none font-medium"
                    >
                      <div className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                        isChecked 
                          ? 'bg-red-600 border-red-500 text-white' 
                          : 'border-slate-300 dark:border-zinc-700 bg-white dark:bg-[#0f1217]'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>{brand}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>

          {/* 4. Rating Filter */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-zinc-800/80">
            <button
              onClick={() => toggleSection('rating')}
              className="w-full flex items-center justify-between text-xs font-black uppercase tracking-wider text-slate-800 dark:text-zinc-200"
            >
              <span>{t.rating}</span>
              {expandedSections.rating ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
            </button>

            {expandedSections.rating && (
              <div className="space-y-1.5 pt-1">
                {[5, 4, 3, 2, 1].map(stars => {
                  const isSelected = filters.minRating === stars;
                  return (
                    <button
                      key={stars}
                      onClick={() => handleRatingSelect(stars)}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-xs transition-colors ${
                        isSelected ? 'bg-red-500/10 text-red-600 dark:text-red-400 font-bold' : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < stars ? 'fill-amber-400 text-amber-400' : 'text-slate-200 dark:text-zinc-700'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-slate-500 dark:text-zinc-400 font-semibold">
                        {language === 'ar' ? `فأكثر` : `& above`}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Mobile Apply Button */}
          {isMobileFilterOpen && (
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-2xl mt-4"
            >
              {language === 'ar' ? 'تطبيق الفلاتر' : 'Apply Filters'}
            </button>
          )}
        </aside>

        {/* Right Product Grid Column */}
        <main className="lg:col-span-9 space-y-6">
          {/* Top Control Bar */}
          <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
                {t.shop}
              </h1>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5 font-semibold">
                {t.showingResults} <strong className="text-slate-900 dark:text-white font-black">{filteredProducts.length}</strong> {t.productsCount}
              </p>
            </div>

            {/* Controls: Sort Dropdown & View Mode Switcher */}
            <div className="flex items-center gap-3">
              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 dark:text-zinc-400 hidden sm:inline font-bold">{t.sortBy}</span>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                  aria-label={t.sortBy}
                  className="bg-slate-50 dark:bg-[#0e1015] border border-slate-200 dark:border-zinc-700 text-slate-800 dark:text-zinc-200 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-red-500 cursor-pointer shadow-xs"
                >
                  <option value="relevance">{t.relevance}</option>
                  <option value="price-asc">{t.priceAsc}</option>
                  <option value="price-desc">{t.priceDesc}</option>
                  <option value="rating">{t.highestRated}</option>
                  <option value="newest">{t.newest}</option>
                </select>
              </div>

              {/* View Grid/List Switcher */}
              <div className="flex items-center gap-1 bg-slate-50 dark:bg-[#0e1015] border border-slate-200 dark:border-zinc-700 rounded-xl p-1 shadow-xs">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-red-600 text-white shadow' 
                      : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    viewMode === 'list' 
                      ? 'bg-red-600 text-white shadow' 
                      : 'text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          {(filters.category !== 'all' || filters.brands.length > 0 || filters.searchQuery) && (
            <div className="flex flex-wrap items-center gap-2">
              {filters.category !== 'all' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 dark:bg-zinc-800 border border-red-200 dark:border-zinc-700 text-xs font-bold text-red-600 dark:text-red-400">
                  <span>{filters.category}</span>
                  <button onClick={() => setFilters(prev => ({ ...prev, category: 'all' }))}>
                    <X className="w-3 h-3 hover:text-red-700" />
                  </button>
                </span>
              )}

              {filters.brands.map(b => (
                <span key={b} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-xs font-bold text-slate-800 dark:text-zinc-200">
                  <span>{b}</span>
                  <button onClick={() => handleBrandToggle(b)}>
                    <X className="w-3 h-3 hover:text-red-500" />
                  </button>
                </span>
              ))}

              {filters.searchQuery && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-xs font-bold text-slate-800 dark:text-zinc-200">
                  <span>"{filters.searchQuery}"</span>
                  <button onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}>
                    <X className="w-3 h-3 hover:text-red-500" />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Product Grid / List */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white dark:bg-[#13161c] border border-slate-200/90 dark:border-zinc-800/90 rounded-3xl p-12 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center mx-auto text-slate-400 dark:text-zinc-500">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-black text-slate-900 dark:text-white">
                {t.noProductsFound}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 max-w-md mx-auto">
                {language === 'ar' 
                  ? 'جرب تقليل الفلاتر أو استخدام كلمات بحث مختلفة مثل "بريمبو" أو "فلتر زيت".' 
                  : 'Try expanding your price range or clearing brand selections.'}
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-2xl transition-colors shadow-md shadow-red-600/20"
              >
                {t.resetSearch}
              </button>
            </div>
          ) : (
            <div className={
              viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4' 
                : 'space-y-4'
            }>
              {paginatedProducts.map(product => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-6 pb-2">
              <button
                onClick={() => {
                  setCurrentPage(prev => Math.max(prev - 1, 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-xl bg-white dark:bg-[#13161c] border border-slate-200 dark:border-zinc-800 text-xs font-bold text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-xs"
              >
                {language === 'ar' ? 'السابق' : 'Previous'}
              </button>

              {[...Array(totalPages)].map((_, i) => {
                const page = i + 1;
                return (
                  <button
                    key={page}
                    onClick={() => {
                      setCurrentPage(page);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-9 h-9 rounded-xl text-xs font-black transition-all ${
                      currentPage === page 
                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/30' 
                        : 'bg-white dark:bg-[#13161c] border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                onClick={() => {
                  setCurrentPage(prev => Math.min(prev + 1, totalPages));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-xl bg-white dark:bg-[#13161c] border border-slate-200 dark:border-zinc-800 text-xs font-bold text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-xs"
              >
                {language === 'ar' ? 'التالي' : 'Next'}
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
