import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function WishlistPage() {
  const { wishlist, navigate } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="border-b border-[#E6E0D6] pb-6 mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Saved Selection</p>
          <h1 className="mt-1.5 font-serif text-4xl font-medium text-[#161514]">Your Wishlist</h1>
        </div>
        <span className="text-xs text-[#5C564F] tabular-nums">
          {savedProducts.length} saved {savedProducts.length === 1 ? 'piece' : 'pieces'}
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="bg-white border border-[#ECE7DF] py-16 px-6 text-center max-w-xl mx-auto">
          <Heart className="w-7 h-7 text-[#9A7B4F] mx-auto" strokeWidth={1.5} />
          <h2 className="mt-4 font-serif text-2xl text-[#161514]">No saved pieces yet</h2>
          <p className="mt-2 text-sm text-[#5C564F]">
            Tap the heart icon on any silhouette to curate your personal seasonal wardrobe.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', collection: 'all' })}
            className="mt-6 px-6 py-3 bg-[#161514] text-white text-sm font-medium"
          >
            Explore Collections
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
