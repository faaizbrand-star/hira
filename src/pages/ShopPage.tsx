import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { formatPKR, getDiscountPercent } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { CollectionFilter } from '../types/store';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  initialCollection?: CollectionFilter;
  initialQuery?: string;
}

const COLLECTION_TABS: { id: CollectionFilter; label: string; description: string }[] = [
  {
    id: 'all',
    label: 'All Jewellery & Accessories',
    description:
      'Explore handcrafted Pakistani women’s jewellery, Kundan bridal chokers, pearl jhumkas, bangles, and festive hair parandas.',
  },
  {
    id: 'bridal',
    label: 'Bridal & Wedding',
    description: 'Heirloom Kundan & meenakari choker sets, pearl collars, and bridal matha pattis.',
  },
  {
    id: 'earrings',
    label: 'Earrings & Jhumkas',
    description: 'Lightweight hand-beaded chandbalis, ghungroo jhumkas, and festive kundan studs.',
  },
  {
    id: 'bangles',
    label: 'Bangles & Rings',
    description: 'Screw-clasp meenakari karas, pearl chooriyan stacks, antique brass cuffs, and cocktail rings.',
  },
  {
    id: 'accessories',
    label: 'Parandas & Clutches',
    description: 'Hand-embroidered silk ghungroo parandas and wine velvet zardozi evening clutches.',
  },
  {
    id: 'new-arrivals',
    label: 'New Arrivals',
    description: 'Freshly finished artisan jewellery and festive pieces from our Lahore studio.',
  },
  {
    id: 'best-sellers',
    label: 'Best Sellers',
    description: 'Most-loved jewellery pieces with top ratings across Lahore, Karachi, and Islamabad.',
  },
  {
    id: 'sale',
    label: 'Sale Collection',
    description: 'Limited festive savings across signature women’s jewellery and bridal edits.',
  },
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount';

const OCCASION_FILTERS = [
  { id: 'all', label: 'All Pieces' },
  { id: 'under-4000', label: 'Under Rs. 4,000' },
  { id: 'sale-only', label: 'On Sale' },
] as const;

export function ShopPage({ initialCollection = 'all', initialQuery = '' }: ShopPageProps) {
  const { navigate } = useStore();
  const [collection, setCollection] = useState<CollectionFilter>(initialCollection);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [quickFilter, setQuickFilter] = useState<(typeof OCCASION_FILTERS)[number]['id']>('all');
  const [maxPrice, setMaxPrice] = useState<number>(16000);

  useEffect(() => {
    setCollection(initialCollection);
  }, [initialCollection]);

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  const activeMeta = COLLECTION_TABS.find((t) => t.id === collection) || COLLECTION_TABS[0];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (collection === 'bridal' && product.category !== 'bridal') return false;
      if (collection === 'earrings' && product.category !== 'earrings') return false;
      if (collection === 'bangles' && product.category !== 'bangles') return false;
      if (collection === 'accessories' && product.category !== 'accessories') return false;
      if (collection === 'necklaces' && product.category !== 'bridal' && product.category !== 'necklaces') {
        return false;
      }
      if (collection === 'new-arrivals' && !product.isNewArrival) return false;
      if (collection === 'best-sellers' && !product.isBestSeller) return false;
      if (collection === 'sale' && !product.isOnSale) return false;

      if (product.price > maxPrice) return false;
      if (quickFilter === 'under-4000' && product.price > 4000) return false;
      if (quickFilter === 'sale-only' && !product.isOnSale) return false;

      if (q) {
        const haystack =
          `${product.name} ${product.subtitle} ${product.categoryLabel} ${product.material} ${product.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'discount') {
      sorted.sort(
        (a, b) =>
          getDiscountPercent(b.price, b.compareAtPrice) -
          getDiscountPercent(a.price, a.compareAtPrice)
      );
    }

    return sorted;
  }, [collection, searchQuery, sortBy, quickFilter, maxPrice]);

  const hasCustomFilters =
    collection !== 'all' || searchQuery.trim() !== '' || quickFilter !== 'all' || maxPrice < 16000;

  const resetFilters = () => {
    setCollection('all');
    setSearchQuery('');
    setQuickFilter('all');
    setMaxPrice(16000);
    setSortBy('featured');
    navigate({ page: 'shop', collection: 'all' });
  };

  return (
    <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Page Header */}
      <div className="border-b border-[#E6E0D6] pb-8">
        <div className="text-xs text-[#5C564F] flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="hover:text-[#161514]"
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#161514] font-medium">{activeMeta.label}</span>
        </div>

        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#161514]">
          {activeMeta.label}
        </h1>
        <p className="mt-2.5 text-sm sm:text-[15px] text-[#5C564F] max-w-2xl">
          {activeMeta.description}
        </p>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1">
          {COLLECTION_TABS.map((tab) => {
            const active = tab.id === collection;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCollection(tab.id);
                  navigate({
                    page: 'shop',
                    collection: tab.id,
                    query: searchQuery.trim() || undefined,
                  });
                }}
                className={`px-4 py-2 text-xs sm:text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#161514] text-white border-[#161514]'
                    : 'bg-white text-[#3D3935] border-[#DDD6CB] hover:border-[#161514]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#ECE7DF]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#78716A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Kundan, jhumkas, bangles, parandas..."
              className="w-full h-10 pl-10 pr-4 bg-white border border-[#DDD6CB] text-sm text-[#161514] placeholder:text-[#8E877F] focus:outline-none focus:border-[#161514]"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-[#5C564F] inline-flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filter:</span>
            </span>
            {OCCASION_FILTERS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setQuickFilter(opt.id)}
                className={`h-8 px-3 text-xs font-medium border transition-colors whitespace-nowrap ${
                  quickFilter === opt.id
                    ? 'bg-[#161514] text-white border-[#161514]'
                    : 'bg-white text-[#3D3935] border-[#DDD6CB] hover:border-[#161514]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2.5 text-xs text-[#5C564F]">
            <span className="whitespace-nowrap">Max Price:</span>
            <input
              type="range"
              min={2000}
              max={16000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-24 accent-[#161514]"
            />
            <span className="font-medium text-[#161514] tabular-nums w-20">
              {formatPKR(maxPrice)}
            </span>
          </label>

          <div className="flex items-center gap-2">
            <label htmlFor="shop-sort" className="text-xs text-[#5C564F] whitespace-nowrap">
              Sort:
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 px-3 bg-white border border-[#DDD6CB] text-xs sm:text-sm text-[#161514] focus:outline-none focus:border-[#161514]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Savings</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count + Clear */}
      <div className="py-5 flex items-center justify-between gap-4 text-xs text-[#5C564F]">
        <span className="tabular-nums">
          Showing <strong className="text-[#161514]">{filteredProducts.length}</strong> of{' '}
          {PRODUCTS.length} pieces
        </span>
        {hasCustomFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-[#161514] hover:text-[#7E1F2B] font-medium"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center bg-white border border-[#ECE7DF] px-6">
          <h2 className="font-serif text-2xl text-[#161514]">No matching jewellery pieces found</h2>
          <p className="mt-2 text-sm text-[#5C564F] max-w-md mx-auto">
            Try widening your price range or clearing your search to explore our full women’s jewellery collection.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 px-6 py-3 bg-[#161514] text-white text-sm font-medium hover:bg-[#2C2926]"
          >
            View All Jewellery
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
