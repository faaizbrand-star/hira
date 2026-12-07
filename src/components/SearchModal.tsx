import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { formatPKR } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { SmartImage } from './SmartImage';

export function SearchModal() {
  const { searchOpen, setSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
    );
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search store"
    >
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={() => setSearchOpen(false)}
      />

      <div className="relative w-full max-w-2xl bg-white border border-[#E6E0D6] shadow-2xl overflow-hidden">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSearchOpen(false);
            navigate({ page: 'shop', collection: 'all', query: query.trim() || undefined });
          }}
          className="flex items-center px-5 h-16 border-b border-[#E6E0D6] gap-3"
        >
          <Search className="w-5 h-5 text-[#5C564F] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Kundan chokers, jhumkas, bangles, parandas..."
            className="flex-1 text-sm sm:text-base text-[#161514] placeholder:text-[#8E877F] focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="w-9 h-9 inline-flex items-center justify-center text-[#5C564F] hover:text-[#161514]"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="p-5 max-h-[65vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#5C564F]">
              {query.trim() ? `${matches.length} Matching Pieces` : 'Popular Searches'}
            </span>
            {query.trim() && matches.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  navigate({ page: 'shop', collection: 'all', query: query.trim() });
                }}
                className="text-xs font-medium text-[#161514] hover:text-[#9A7B4F] inline-flex items-center gap-1"
              >
                <span>View all in Shop</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {matches.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#5C564F]">
              No pieces matched “{query}”. Try searching for <strong>kundan</strong>,{' '}
              <strong>jhumkas</strong>, <strong>bangles</strong>, or <strong>paranda</strong>.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {matches.slice(0, 6).map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    navigate({ page: 'product', slug: product.slug });
                  }}
                  className="flex items-center gap-3.5 p-2.5 text-left hover:bg-[#FAF9F6] border border-transparent hover:border-[#ECE7DF] transition-colors"
                >
                  <div className="w-14 h-18 bg-[#F3F0EB] shrink-0 overflow-hidden">
                    <SmartImage
                      src={product.images[0].src}
                      alt={product.name}
                      objectPosition={product.images[0].objectPosition}
                      className={`w-full h-full object-cover ${product.images[0].scaleClass || ''}`}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#5C564F]">{product.categoryLabel}</p>
                    <p className="text-sm font-medium text-[#161514] truncate">{product.name}</p>
                    <p className="text-xs font-semibold text-[#161514] mt-1 tabular-nums">
                      {formatPKR(product.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
