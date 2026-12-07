import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { CollectionFilter } from '../types/store';

const CATEGORY_LINKS: { label: string; subtitle: string; collection: CollectionFilter }[] = [
  { label: 'Bridal & Wedding', subtitle: 'Kundan chokers, pearl collars & matha pattis', collection: 'bridal' },
  { label: 'Earrings & Jhumkas', subtitle: 'Hand-beaded chandbalis, jhumkas & studs', collection: 'earrings' },
  { label: 'Bangles & Rings', subtitle: 'Meenakari karas, pearl stacks & cocktail rings', collection: 'bangles' },
  { label: 'Parandas & Clutches', subtitle: 'Ghungroo hair tassels & velvet zardozi clutches', collection: 'accessories' },
  { label: 'Sale Collection', subtitle: 'Festive savings across signature jewellery', collection: 'sale' },
];

export function Header() {
  const {
    route,
    navigate,
    cartCount,
    wishlist,
    setCartDrawerOpen,
    setSearchOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
  }, [route]);

  const isNavActive = (target: string) => {
    if (target === 'home') return route.page === 'home';
    if (target === 'shop') return route.page === 'shop' && (!route.collection || route.collection === 'all');
    if (target === 'new-arrivals') return route.page === 'shop' && route.collection === 'new-arrivals';
    if (target === 'best-sellers') return route.page === 'shop' && route.collection === 'best-sellers';
    if (target === 'contact') return route.page === 'contact';
    return false;
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E0D6]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Left Zone: Mobile Trigger + Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 text-[#161514] hover:text-[#9A7B4F] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate({ page: 'home' });
              }}
              className="font-serif text-2xl sm:text-[26px] font-semibold tracking-[0.22em] text-[#161514] whitespace-nowrap shrink-0"
            >
              {BRAND_CONFIG.name}
            </a>
          </div>

          {/* Center Zone: Clean Single-Line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium text-[#3D3935]"
          >
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate({ page: 'home' });
              }}
              className={`py-1 whitespace-nowrap shrink-0 border-b transition-colors ${
                isNavActive('home')
                  ? 'border-[#161514] text-[#161514]'
                  : 'border-transparent hover:text-[#161514] hover:border-[#9A7B4F]'
              }`}
            >
              Home
            </a>

            <a
              href="#/shop"
              onClick={(e) => {
                e.preventDefault();
                navigate({ page: 'shop', collection: 'all' });
              }}
              className={`py-1 whitespace-nowrap shrink-0 border-b transition-colors ${
                isNavActive('shop')
                  ? 'border-[#161514] text-[#161514]'
                  : 'border-transparent hover:text-[#161514] hover:border-[#9A7B4F]'
              }`}
            >
              Shop
            </a>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setCategoriesOpen((prev) => !prev)}
                aria-expanded={categoriesOpen}
                className="py-1 inline-flex items-center gap-1 whitespace-nowrap shrink-0 border-b border-transparent hover:text-[#161514] hover:border-[#9A7B4F] transition-colors"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    categoriesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {categoriesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[340px] bg-white border border-[#E6E0D6] shadow-lg p-3 z-50">
                  <div className="divide-y divide-[#F0ECE6]">
                    {CATEGORY_LINKS.map((item) => (
                      <button
                        key={item.collection}
                        type="button"
                        onClick={() => {
                          navigate({ page: 'shop', collection: item.collection });
                          setCategoriesOpen(false);
                        }}
                        className="w-full text-left px-3 py-2.5 hover:bg-[#FAF9F6] transition-colors block"
                      >
                        <div className="text-sm font-medium text-[#161514]">{item.label}</div>
                        <div className="text-xs text-[#5C564F] mt-0.5">{item.subtitle}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="#/shop?collection=new-arrivals"
              onClick={(e) => {
                e.preventDefault();
                navigate({ page: 'shop', collection: 'new-arrivals' });
              }}
              className={`py-1 whitespace-nowrap shrink-0 border-b transition-colors ${
                isNavActive('new-arrivals')
                  ? 'border-[#161514] text-[#161514]'
                  : 'border-transparent hover:text-[#161514] hover:border-[#9A7B4F]'
              }`}
            >
              New Arrivals
            </a>

            <a
              href="#/shop?collection=best-sellers"
              onClick={(e) => {
                e.preventDefault();
                navigate({ page: 'shop', collection: 'best-sellers' });
              }}
              className={`py-1 whitespace-nowrap shrink-0 border-b transition-colors ${
                isNavActive('best-sellers')
                  ? 'border-[#161514] text-[#161514]'
                  : 'border-transparent hover:text-[#161514] hover:border-[#9A7B4F]'
              }`}
            >
              Best Sellers
            </a>

            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate({ page: 'contact' });
              }}
              className={`py-1 whitespace-nowrap shrink-0 border-b transition-colors ${
                isNavActive('contact')
                  ? 'border-[#161514] text-[#161514]'
                  : 'border-transparent hover:text-[#161514] hover:border-[#9A7B4F]'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Right Zone: Functional Utility Icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="inline-flex items-center justify-center w-10 h-10 text-[#161514] hover:text-[#9A7B4F] transition-colors"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'wishlist' })}
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="hidden sm:inline-flex relative items-center justify-center w-10 h-10 text-[#161514] hover:text-[#9A7B4F] transition-colors"
            >
              <Heart className="w-[19px] h-[19px]" strokeWidth={1.75} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 bg-[#9A7B4F] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'account' })}
              aria-label="Account and orders"
              className="inline-flex items-center justify-center w-10 h-10 text-[#161514] hover:text-[#9A7B4F] transition-colors"
            >
              <User className="w-[19px] h-[19px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative inline-flex items-center justify-center w-10 h-10 text-[#161514] hover:text-[#9A7B4F] transition-colors"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.75} />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-0.5 min-w-[17px] h-[17px] px-1 bg-[#161514] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-[84vw] max-w-[340px] bg-white h-full flex flex-col shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between px-5 h-16 border-b border-[#E6E0D6]">
              <span className="font-serif text-xl font-semibold tracking-[0.22em] text-[#161514]">
                {BRAND_CONFIG.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 -mr-2 inline-flex items-center justify-center text-[#161514]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex-1 space-y-1">
              {[
                { label: 'Home', action: () => navigate({ page: 'home' }) },
                { label: 'Shop All', action: () => navigate({ page: 'shop', collection: 'all' }) },
                { label: 'New Arrivals', action: () => navigate({ page: 'shop', collection: 'new-arrivals' }) },
                { label: 'Best Sellers', action: () => navigate({ page: 'shop', collection: 'best-sellers' }) },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={link.action}
                  className="w-full text-left py-3 text-[15px] font-medium text-[#161514] border-b border-[#F0ECE6]"
                >
                  {link.label}
                </button>
              ))}

              <div className="border-b border-[#F0ECE6]">
                <button
                  type="button"
                  onClick={() => setMobileCategoriesOpen((prev) => !prev)}
                  className="w-full py-3 flex items-center justify-between text-[15px] font-medium text-[#161514]"
                >
                  <span>Categories</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileCategoriesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileCategoriesOpen && (
                  <div className="pb-3 pl-3 space-y-2">
                    {CATEGORY_LINKS.map((cat) => (
                      <button
                        key={cat.collection}
                        type="button"
                        onClick={() => navigate({ page: 'shop', collection: cat.collection })}
                        className="block w-full text-left py-1.5 text-sm text-[#5C564F] hover:text-[#161514]"
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => navigate({ page: 'track' })}
                className="w-full text-left py-3 text-[15px] font-medium text-[#161514] border-b border-[#F0ECE6]"
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'wishlist' })}
                className="w-full text-left py-3 text-[15px] font-medium text-[#161514] border-b border-[#F0ECE6] flex items-center justify-between"
              >
                <span>Wishlist</span>
                <span className="text-xs text-[#5C564F] tabular-nums">{wishlist.length}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'contact' })}
                className="w-full text-left py-3 text-[15px] font-medium text-[#161514] border-b border-[#F0ECE6]"
              >
                Contact Us
              </button>
            </div>

            <div className="p-5 bg-[#FAF9F6] border-t border-[#E6E0D6] text-xs text-[#5C564F] space-y-1.5">
              <p className="font-medium text-[#161514]">Nationwide Cash on Delivery</p>
              <p>Complimentary delivery across Pakistan on orders above Rs. 3,000.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
