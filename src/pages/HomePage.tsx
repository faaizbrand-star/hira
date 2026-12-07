import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ShieldCheck, Star, Truck, RefreshCw } from 'lucide-react';
import { BRAND_CONFIG, formatPKR } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { FAQ_ITEMS, FEATURED_COLLECTIONS } from '../data/content';
import { PRODUCTS, STORE_IMAGES } from '../data/products';
import { HeroSlider } from '../components/HeroSlider';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

export function HomePage() {
  const { navigate, reviews, showToast } = useStore();
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const trendingProducts = PRODUCTS.filter((p) => p.isTrending).slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setSubscribed(true);
    setNewsletterEmail('');
    showToast(`Subscribed! Use code ${BRAND_CONFIG.welcomePromoCode} at checkout.`);
  };

  return (
    <div>
      {/* Section 3: Hero Image Slider */}
      <HeroSlider />

      {/* Subtle Trust Strip directly grounding delivery & COD claims */}
      <div className="bg-white border-b border-[#E6E0D6]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
          <div className="flex items-center gap-3.5">
            <Truck className="w-5 h-5 text-[#9A7B4F] shrink-0" strokeWidth={1.6} />
            <div>
              <p className="font-medium text-[#161514]">Free Nationwide Delivery</p>
              <p className="text-xs text-[#5C564F]">
                Complimentary across Pakistan on orders above {formatPKR(BRAND_CONFIG.freeShippingThreshold)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#9A7B4F] shrink-0" strokeWidth={1.6} />
            <div>
              <p className="font-medium text-[#161514]">Cash on Delivery Available</p>
              <p className="text-xs text-[#5C564F]">
                Inspect your parcel and pay at your doorstep anywhere in Pakistan
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <RefreshCw className="w-5 h-5 text-[#9A7B4F] shrink-0" strokeWidth={1.6} />
            <div>
              <p className="font-medium text-[#161514]">Velvet Keepsake Packaging</p>
              <p className="text-xs text-[#5C564F]">
                Every jewellery piece arrives cushioned & protected with safe-transit replacement
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 4: Featured Collections */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Curated Edits</p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#161514]">
              Featured Collections
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', collection: 'all' })}
            className="text-sm font-medium text-[#161514] hover:text-[#9A7B4F] inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {FEATURED_COLLECTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => navigate({ page: 'shop', collection: col.id })}
              className="group relative aspect-[4/5] w-full overflow-hidden bg-[#1D1B19] text-left"
            >
              <SmartImage
                src={col.image}
                alt={col.title}
                objectPosition={col.objectPosition}
                className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] ${
                  col.scaleClass || ''
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#121110]/85 via-[#121110]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-[11px] tracking-[0.12em] text-[#E5D5BA]">{col.itemCountLabel}</p>
                <h3 className="mt-1 font-serif text-2xl font-medium leading-tight">{col.title}</h3>
                <p className="mt-1 text-xs text-[#DFD9D0] line-clamp-2">{col.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Section 5: Best Sellers */}
      <section className="bg-white border-y border-[#ECE7DF]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Most Coveted</p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#161514]">
                Best Sellers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', collection: 'best-sellers' })}
              className="text-sm font-medium text-[#161514] hover:text-[#9A7B4F] inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto"
            >
              <span>View All Best Sellers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: New Arrivals */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Fresh From The Studio</p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#161514]">
              New Arrivals
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop', collection: 'new-arrivals' })}
            className="text-sm font-medium text-[#161514] hover:text-[#9A7B4F] inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <span>Explore New Arrivals</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section 7: Promotional Editorial Banner */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#181615] text-white overflow-hidden">
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <p className="text-xs tracking-[0.18em] text-[#D8BE94] font-medium">
              Wedding & Festive Privilege
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-white">
              Save up to 21% on Bridal Chokers, Jhumkas & Parandas
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#D7D1C7] max-w-lg">
              Handcrafted in Lahore with luminous Kundan stonework, freshwater-style pearls, and antique matte gold polish. Enjoy complimentary delivery above {formatPKR(BRAND_CONFIG.freeShippingThreshold)} and an extra {BRAND_CONFIG.welcomePromoDiscountPercent}% off with code{' '}
              <strong className="text-white font-semibold">{BRAND_CONFIG.welcomePromoCode}</strong>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop', collection: 'sale' })}
                className="px-6 py-3.5 bg-[#FAF9F6] text-[#161514] hover:bg-[#EAE3D7] text-sm font-medium inline-flex items-center gap-2 transition-colors"
              >
                <span>Shop Festive Sale</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'shop', collection: 'accessories' })}
                className="px-6 py-3.5 border border-white/40 text-white hover:bg-white/10 text-sm font-medium transition-colors"
              >
                Explore Bridal Parandas
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[440px]">
            <SmartImage
              src={STORE_IMAGES.parandaMathaPatti}
              alt="Handcrafted crimson gold silk ghungroo paranda, kundan matha patti, and embroidered velvet jewellery pouch"
              objectPosition="50% 55%"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </div>
        </div>
      </section>

      {/* Section 8: Trending Products */}
      <section className="bg-white border-y border-[#ECE7DF]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">In High Demand</p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#161514]">
                Trending Across Pakistan
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', collection: 'all' })}
              className="text-sm font-medium text-[#161514] hover:text-[#9A7B4F] inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto"
            >
              <span>Shop All Pieces</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Customer Reviews & Testimonials */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Verified Impressions</p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#161514]">
              Worn & Loved Nationwide
            </h2>
          </div>
          <p className="text-sm text-[#5C564F] tabular-nums">
            4.9 / 5 average rating across Lahore, Karachi & Islamabad clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((review) => {
            const linkedProduct = PRODUCTS.find((p) => p.id === review.productId);
            return (
              <article
                key={review.id}
                className="bg-white border border-[#ECE7DF] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#9A7B4F]" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5" fill="currentColor" />
                    ))}
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-medium text-[#161514] leading-snug">
                    “{review.title}”
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E4943]">{review.comment}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F0ECE6] flex items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-semibold text-[#161514]">{review.author}</p>
                    <p className="text-[#5C564F]">
                      {review.city} · Verified Client
                    </p>
                  </div>
                  {linkedProduct && (
                    <button
                      type="button"
                      onClick={() => navigate({ page: 'product', slug: linkedProduct.slug })}
                      className="text-[#9A7B4F] hover:text-[#161514] font-medium text-right truncate max-w-[150px]"
                    >
                      View Piece
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 10: Frequently Asked Questions */}
      <section className="bg-white border-y border-[#ECE7DF]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center mb-10">
            <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Client Assistance</p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#161514]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#E6E0D6] border-y border-[#E6E0D6]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-[#161514]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5C564F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-[#5C564F]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 11: Newsletter Subscription */}
      <section className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="bg-[#F3F0EB] border border-[#E6E0D6] px-6 py-12 sm:px-12 lg:py-16 text-center max-w-4xl mx-auto">
          <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Private List</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#161514]">
            Receive Early Access to Limited Jewellery Drops
          </h2>
          <p className="mt-3 text-sm text-[#5C564F] max-w-md mx-auto">
            Join our private client list for early Eid & bridal previews, restock alerts, and {BRAND_CONFIG.welcomePromoDiscountPercent}% off your first order with code{' '}
            <strong className="text-[#161514]">{BRAND_CONFIG.welcomePromoCode}</strong>.
          </p>

          {subscribed ? (
            <div className="mt-7 inline-flex items-center gap-2 bg-white border border-[#E6E0D6] px-5 py-3 text-sm text-[#161514]">
              <Check className="w-4 h-4 text-[#165C3C]" />
              <span>
                You are on the list. Use code <strong>{BRAND_CONFIG.welcomePromoCode}</strong> at checkout.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-7 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 h-12 px-4 bg-white border border-[#D8D0C4] text-sm text-[#161514] placeholder:text-[#8E877F] focus:outline-none focus:border-[#161514]"
              />
              <button
                type="submit"
                className="h-12 px-7 bg-[#161514] hover:bg-[#2C2926] text-white text-sm font-medium tracking-wide transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
