import { Heart, Plus, Star } from 'lucide-react';
import { formatPKR, getDiscountPercent } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { Product } from '../types/store';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { navigate, addToCart, toggleWishlist, isWishlisted } = useStore();
  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images[0];

  return (
    <article className="group flex flex-col bg-white border border-[#ECE7DF] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Portrait Product Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F3F0EB]">
        <a
          href={`#/product/${product.slug}`}
          onClick={(e) => {
            e.preventDefault();
            navigate({ page: 'product', slug: product.slug });
          }}
          className="block w-full h-full"
        >
          <SmartImage
            src={primaryImage.src}
            alt={primaryImage.alt}
            fallbackTitle={product.name}
            objectPosition={primaryImage.objectPosition}
            className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] ${
              primaryImage.scaleClass || ''
            }`}
          />
        </a>

        {/* Minimal Editorial Discount or New Label (max 1 subtle tag) */}
        {discount > 0 ? (
          <span className="absolute top-3 left-3 bg-[#7E1F2B] text-white text-[11px] font-medium px-2 py-0.5 tracking-wide tabular-nums">
            Save {discount}%
          </span>
        ) : product.isNewArrival ? (
          <span className="absolute top-3 left-3 bg-[#161514] text-white text-[11px] font-medium px-2 py-0.5 tracking-wide">
            New
          </span>
        ) : null}

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 inline-flex items-center justify-center bg-white/90 hover:bg-white transition-colors ${
            wishlisted ? 'text-[#7E1F2B]' : 'text-[#161514]'
          }`}
        >
          <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Desktop Hover Quick Add */}
        <div className="hidden sm:block absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="w-full py-2.5 px-4 bg-[#161514]/95 hover:bg-[#161514] text-white text-xs font-medium tracking-wide inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Quick Add</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#5C564F]">
          <span className="truncate">{product.categoryLabel}</span>
          <span className="inline-flex items-center gap-1 shrink-0 tabular-nums text-[#161514]">
            <Star className="w-3 h-3 text-[#9A7B4F]" fill="#9A7B4F" />
            <span>{product.rating.toFixed(1)}</span>
          </span>
        </div>

        <h3 className="mt-1.5 font-sans text-[14px] sm:text-[15px] font-medium text-[#161514] leading-snug line-clamp-2 min-h-[2.6em]">
          <a
            href={`#/product/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigate({ page: 'product', slug: product.slug });
            }}
            className="hover:text-[#9A7B4F] transition-colors"
          >
            {product.name}
          </a>
        </h3>

        <div className="mt-auto pt-3 flex items-baseline gap-2 flex-wrap tabular-nums">
          <span className="text-[14.5px] sm:text-[15.5px] font-semibold text-[#161514]">
            {formatPKR(product.price)}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-xs text-[#78716A] line-through">
              {formatPKR(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Mobile Quick Add Button */}
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="mt-3 sm:hidden w-full py-2.5 px-3 border border-[#161514] text-[#161514] hover:bg-[#161514] hover:text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add to Bag</span>
        </button>
      </div>
    </article>
  );
}
