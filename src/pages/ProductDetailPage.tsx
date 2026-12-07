import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
  ZoomIn,
} from 'lucide-react';
import { BRAND_CONFIG, formatPKR, getDiscountPercent } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { PAKISTAN_CITIES } from '../data/content';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

interface ProductDetailPageProps {
  slug: string;
}

export function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const { navigate, addToCart, toggleWishlist, isWishlisted, reviews, addReview } = useStore();
  const product = getProductBySlug(slug);

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openSection, setOpenSection] = useState<'details' | 'care' | 'shipping'>('details');

  // Review form state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewCity, setReviewCity] = useState('Lahore');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedImageIdx(0);
      setSelectedSize(product.sizes[Math.min(1, product.sizes.length - 1)] || product.sizes[0]);
      setSelectedColor(product.colors[0]?.name || 'Standard');
      setQuantity(1);
      setZoomed(false);
    }
  }, [product]);

  const productReviews = useMemo(
    () => (product ? reviews.filter((r) => r.productId === product.id) : []),
    [product, reviews]
  );

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCat = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category);
    const others = PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category);
    return [...sameCat, ...others].slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#161514]">Piece Not Found</h1>
        <p className="mt-3 text-sm text-[#5C564F]">
          This item may have sold out or moved to a seasonal archive.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop', collection: 'all' })}
          className="mt-6 px-6 py-3 bg-[#161514] text-white text-sm font-medium"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const wishlisted = isWishlisted(product.id);
  const currentImg = product.images[selectedImageIdx] || product.images[0];

  const handleAddToCart = () => {
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
      openDrawer: true,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
      openDrawer: false,
    });
    navigate({ page: 'checkout' });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    addReview({
      productId: product.id,
      productName: product.name,
      author: reviewAuthor.trim(),
      city: reviewCity,
      rating: reviewRating,
      title: reviewTitle.trim() || 'Client Review',
      comment: reviewComment.trim(),
    });
    setReviewAuthor('');
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <div className="pb-24 lg:pb-16">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#5C564F] flex items-center gap-2 flex-wrap">
          <button type="button" onClick={() => navigate({ page: 'home' })} className="hover:text-[#161514]">
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', collection: product.category })}
            className="hover:text-[#161514]"
          >
            {product.categoryLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#161514] font-medium truncate">{product.name}</span>
        </nav>

        {/* Contiguous PDP Two-Column Split */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Responsive Multi-View Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="flex flex-col-reverse sm:flex-row gap-3.5">
              {/* Thumbnails */}
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible sm:w-20 shrink-0">
                {product.images.map((img, idx) => (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => {
                      setSelectedImageIdx(idx);
                      setZoomed(false);
                    }}
                    className={`relative w-20 aspect-[3/4] shrink-0 overflow-hidden bg-[#F3F0EB] border transition-colors ${
                      idx === selectedImageIdx ? 'border-[#161514]' : 'border-[#E6E0D6] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SmartImage
                      src={img.src}
                      alt={img.alt}
                      objectPosition={img.objectPosition}
                      className={`w-full h-full object-cover ${img.scaleClass || ''}`}
                    />
                    <span className="sr-only">{img.label}</span>
                  </button>
                ))}
              </div>

              {/* Primary Stage */}
              <div className="flex-1 relative aspect-[3/4] bg-[#F3F0EB] overflow-hidden border border-[#ECE7DF]">
                <SmartImage
                  src={currentImg.src}
                  alt={currentImg.alt}
                  loading="eager"
                  objectPosition={currentImg.objectPosition}
                  className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                    zoomed ? 'scale-[1.45] cursor-zoom-out' : `${currentImg.scaleClass || ''} cursor-zoom-in`
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setZoomed((prev) => !prev)}
                  aria-label={zoomed ? 'Reset image zoom' : 'Zoom product image'}
                  className="absolute bottom-3.5 right-3.5 h-9 px-3 bg-white/90 hover:bg-white text-[#161514] text-xs font-medium inline-flex items-center gap-1.5 shadow-sm"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>{zoomed ? 'Reset' : currentImg.label}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between gap-2 text-xs text-[#5C564F]">
              <span>
                {product.categoryLabel} · SKU {product.sku}
              </span>
              <a
                href="#product-reviews"
                className="inline-flex items-center gap-1 text-[#161514] hover:text-[#9A7B4F] tabular-nums"
              >
                <Star className="w-3.5 h-3.5 text-[#9A7B4F]" fill="#9A7B4F" />
                <span className="font-medium">{product.rating.toFixed(1)}</span>
                <span className="text-[#5C564F]">({product.reviewCount + Math.max(0, productReviews.length - 1)} reviews)</span>
              </a>
            </div>

            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#161514] leading-tight">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-[#5C564F]">{product.subtitle}</p>

            {/* Price Block */}
            <div className="mt-5 pb-5 border-b border-[#E6E0D6] flex items-baseline gap-3 flex-wrap tabular-nums">
              <span className="text-2xl font-semibold text-[#161514]">
                {formatPKR(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <>
                  <span className="text-base text-[#78716A] line-through">
                    {formatPKR(product.compareAtPrice)}
                  </span>
                  <span className="text-xs font-semibold text-[#7E1F2B]">
                    Save {discount}% ({formatPKR(product.compareAtPrice - product.price)})
                  </span>
                </>
              )}
            </div>

            {/* Stock Availability (Icon + explicit text, never color alone) */}
            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#165C3C]">
              <Check className="w-4 h-4 shrink-0" />
              <span>
                In Stock — {product.stockCount} pieces ready for dispatch from Lahore
              </span>
            </div>

            {/* Color / Finish Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#161514]">
                  Finish / Shade: <span className="font-normal text-[#5C564F]">{selectedColor}</span>
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-3 flex-wrap">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      className={`inline-flex items-center gap-2 px-3 py-2 border text-xs transition-colors ${
                        active
                          ? 'border-[#161514] bg-[#FAF9F6] text-[#161514] font-medium'
                          : 'border-[#DDD6CB] bg-white text-[#5C564F] hover:border-[#161514]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 border border-black/15 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size / Fit Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#161514]">
                  Size / Fit: <span className="font-normal text-[#5C564F]">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1 text-[#9A7B4F] hover:text-[#161514] font-medium"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Bangle & Jewellery Guide</span>
                </button>
              </div>
              <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-11 px-3.5 border text-xs sm:text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#161514] text-white border-[#161514]'
                          : 'bg-white text-[#161514] border-[#DDD6CB] hover:border-[#161514]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Primary Purchase Actions */}
            <div className="mt-7 space-y-3">
              <div className="flex items-stretch gap-3">
                <div className="inline-flex items-center border border-[#DDD6CB] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-12 inline-flex items-center justify-center text-[#161514] hover:bg-[#F3F0EB]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-12 inline-flex items-center justify-center text-[#161514] hover:bg-[#F3F0EB]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 h-12 px-6 bg-[#161514] hover:bg-[#2C2926] text-white text-sm font-medium tracking-wide inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`w-12 h-12 border inline-flex items-center justify-center transition-colors ${
                    wishlisted
                      ? 'border-[#7E1F2B] text-[#7E1F2B] bg-[#FDF7F8]'
                      : 'border-[#DDD6CB] text-[#161514] bg-white hover:border-[#161514]'
                  }`}
                >
                  <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-12 px-6 border border-[#161514] bg-white hover:bg-[#F3F0EB] text-[#161514] text-sm font-medium tracking-wide transition-colors"
              >
                Buy Now — Cash on Delivery Available
              </button>
            </div>

            {/* Delivery & Trust Summary */}
            <div className="mt-6 p-4 bg-[#F3F0EB] border border-[#E6E0D6] space-y-2 text-xs text-[#3D3935]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#9A7B4F] shrink-0" />
                <span>
                  <strong>{product.deliveryEstimate}</strong> · Free delivery above{' '}
                  {formatPKR(BRAND_CONFIG.freeShippingThreshold)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#9A7B4F] shrink-0" />
                <span>Velvet keepsake box included · Cash on Delivery nationwide</span>
              </div>
            </div>

            {/* Expandable Specification Accordions */}
            <div className="mt-6 border-t border-[#E6E0D6] divide-y divide-[#E6E0D6]">
              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'details' ? 'care' : 'details')}
                  className="w-full py-4 flex items-center justify-between text-sm font-medium text-[#161514]"
                >
                  <span>Craftsmanship & Materials</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openSection === 'details' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'details' && (
                  <div className="pb-5 space-y-3 text-sm leading-relaxed text-[#4E4943]">
                    <p>{product.description}</p>
                    <p className="text-xs font-medium text-[#161514]">
                      Materials: <span className="font-normal text-[#5C564F]">{product.material}</span>
                    </p>
                    <p className="text-xs font-medium text-[#161514]">
                      Comfort & Weight: <span className="font-normal text-[#5C564F]">{product.weightNote}</span>
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#4E4943] list-disc pl-4">
                      {product.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'care' ? 'details' : 'care')}
                  className="w-full py-4 flex items-center justify-between text-sm font-medium text-[#161514]"
                >
                  <span>Jewellery Care</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openSection === 'care' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'care' && (
                  <ul className="pb-5 space-y-1.5 text-sm text-[#4E4943] list-disc pl-4">
                    {product.care.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenSection(openSection === 'shipping' ? 'details' : 'shipping')}
                  className="w-full py-4 flex items-center justify-between text-sm font-medium text-[#161514]"
                >
                  <span>Delivery & Returns Across Pakistan</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openSection === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openSection === 'shipping' && (
                  <div className="pb-5 text-sm leading-relaxed text-[#4E4943] space-y-2">
                    <p>
                      Complimentary nationwide courier delivery on orders above{' '}
                      {formatPKR(BRAND_CONFIG.freeShippingThreshold)}. Orders below that threshold
                      carry a flat {formatPKR(BRAND_CONFIG.standardShippingFee)} shipping fee.
                    </p>
                    <p>
                      Every piece ships in protective cushioned boxes. Unused sealed necklaces,
                      bangles, clutches, and parandas may be exchanged within 7 days, and transit
                      damage is replaced free within 48 hours.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <section id="product-reviews" className="mt-16 lg:mt-20 pt-14 border-t border-[#E6E0D6]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Client Feedback</p>
              <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#161514]">
                Customer Reviews
              </h2>
              <p className="mt-2 text-sm text-[#5C564F]">
                Share your experience with craftsmanship, wearing comfort, packaging, and delivery across Pakistan.
              </p>

              <form onSubmit={handleReviewSubmit} className="mt-6 bg-white border border-[#ECE7DF] p-5 space-y-3.5">
                <h3 className="text-sm font-semibold text-[#161514]">Write a Review</h3>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-0.5 text-[#9A7B4F]"
                    >
                      <Star className="w-5 h-5" fill={star <= reviewRating ? '#9A7B4F' : 'none'} />
                    </button>
                  ))}
                  <span className="ml-2 text-xs text-[#5C564F] tabular-nums">{reviewRating} / 5</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Your name"
                    className="h-10 px-3 bg-[#FAF9F6] border border-[#DDD6CB] text-sm focus:outline-none focus:border-[#161514]"
                  />
                  <select
                    value={reviewCity}
                    onChange={(e) => setReviewCity(e.target.value)}
                    className="h-10 px-3 bg-[#FAF9F6] border border-[#DDD6CB] text-sm focus:outline-none focus:border-[#161514]"
                  >
                    {PAKISTAN_CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Review headline"
                  className="w-full h-10 px-3 bg-[#FAF9F6] border border-[#DDD6CB] text-sm focus:outline-none focus:border-[#161514]"
                />

                <textarea
                  required
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="How was the finish, weight, stone setting, and packaging?"
                  className="w-full p-3 bg-[#FAF9F6] border border-[#DDD6CB] text-sm focus:outline-none focus:border-[#161514]"
                />

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#161514] hover:bg-[#2C2926] text-white text-xs font-medium tracking-wide"
                >
                  Submit Review
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {productReviews.length === 0 ? (
                <div className="bg-white border border-[#ECE7DF] p-8 text-center text-sm text-[#5C564F]">
                  No written reviews for this piece yet. Be the first to share your thoughts.
                </div>
              ) : (
                productReviews.map((rev) => (
                  <article key={rev.id} className="bg-white border border-[#ECE7DF] p-6">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-[#9A7B4F]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5" fill="currentColor" />
                        ))}
                      </div>
                      <span className="text-xs text-[#78716A]">{rev.date}</span>
                    </div>
                    <h4 className="mt-2 font-serif text-xl font-medium text-[#161514]">{rev.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E4943]">{rev.comment}</p>
                    <p className="mt-3 text-xs text-[#5C564F]">
                      <strong className="text-[#161514]">{rev.author}</strong> · {rev.city}
                      {rev.verified ? ' · Verified Purchase' : ''}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-16 lg:mt-20 pt-14 border-t border-[#E6E0D6]">
          <h2 className="font-serif text-3xl font-medium text-[#161514] mb-8">
            You May Also Appreciate
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile Sticky Quick Purchase Bar (compact 60px bar) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E6E0D6] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-[#5C564F] truncate">{product.name}</p>
          <p className="text-sm font-semibold text-[#161514] tabular-nums">
            {formatPKR(product.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="h-10 px-5 bg-[#161514] text-white text-xs font-medium whitespace-nowrap shrink-0"
        >
          Add to Bag
        </button>
      </div>

      {/* Pakistani Bangle & Jewellery Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pakistani Bangle & Jewellery Size Guide"
        >
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSizeGuideOpen(false)}
          />
          <div className="relative w-full max-w-xl bg-white border border-[#E6E0D6] p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#ECE7DF]">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#161514]">
                  Pakistani Bangle & Jewellery Size Chart
                </h3>
                <p className="text-xs text-[#5C564F]">
                  Measure the inside diameter of a bangle that fits you comfortably.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="w-9 h-9 inline-flex items-center justify-center text-[#161514]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm tabular-nums border-collapse">
                <thead>
                  <tr className="border-b border-[#E6E0D6] text-[#5C564F]">
                    <th className="py-2.5 pr-3 font-medium">Pakistani Size</th>
                    <th className="py-2.5 px-3 font-medium">Fit Label</th>
                    <th className="py-2.5 px-3 font-medium">Inner Diameter (in)</th>
                    <th className="py-2.5 px-3 font-medium">Inner Diameter (mm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE6] text-[#161514]">
                  {[
                    { size: '2.2', label: 'Extra Small', inches: '2.12"', mm: '54 mm' },
                    { size: '2.4', label: 'Small / Medium', inches: '2.25"', mm: '57 mm' },
                    { size: '2.6', label: 'Medium / Large', inches: '2.37"', mm: '60 mm' },
                    { size: '2.8', label: 'Large / XL', inches: '2.50"', mm: '64 mm' },
                  ].map((row) => (
                    <tr key={row.size}>
                      <td className="py-2.5 pr-3 font-semibold">{row.size}</td>
                      <td className="py-2.5 px-3">{row.label}</td>
                      <td className="py-2.5 px-3">{row.inches}</td>
                      <td className="py-2.5 px-3">{row.mm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-[#5C564F]">
              Necklace chokers include adjustable silk doris, cocktail rings feature smooth adjustable bands, and our outer karas include openable screw clasps for easy wear.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
