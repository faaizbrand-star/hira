import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { BRAND_CONFIG, formatPKR } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { SmartImage } from './SmartImage';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    amountToFreeShipping,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    navigate,
  } = useStore();

  if (!cartDrawerOpen) return null;

  const freeShippingProgress = Math.min(
    100,
    Math.round((cartSubtotal / BRAND_CONFIG.freeShippingThreshold) * 100)
  );
  const grandTotal = cartSubtotal + shippingFee;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        onClick={() => setCartDrawerOpen(false)}
      />

      <aside className="relative w-full max-w-[430px] bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 h-16 border-b border-[#E6E0D6] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#161514]" />
            <h2 className="font-serif text-xl font-medium text-[#161514]">
              Shopping Bag
            </h2>
            <span className="text-xs text-[#5C564F] tabular-nums">({cartCount})</span>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close shopping bag"
            className="w-10 h-10 -mr-2 inline-flex items-center justify-center text-[#161514] hover:text-[#9A7B4F]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {cart.length > 0 && (
          <div className="px-6 py-3.5 bg-[#FAF9F6] border-b border-[#E6E0D6]">
            <div className="flex items-center gap-2 text-xs text-[#161514]">
              <Truck className="w-4 h-4 text-[#9A7B4F] shrink-0" />
              {amountToFreeShipping === 0 ? (
                <span>You have unlocked complimentary delivery across Pakistan.</span>
              ) : (
                <span>
                  Add <strong className="tabular-nums">{formatPKR(amountToFreeShipping)}</strong> more for free nationwide delivery.
                </span>
              )}
            </div>
            <div className="mt-2 h-1 w-full bg-[#E6E0D6] overflow-hidden">
              <div
                className="h-full bg-[#161514] transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 bg-[#F3F0EB] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#5C564F]" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl text-[#161514]">Your bag is empty</h3>
              <p className="mt-2 text-sm text-[#5C564F] max-w-[260px]">
                Explore our handcrafted Kundan sets, pearl jhumkas, festive bangles, and bridal parandas.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate({ page: 'shop', collection: 'all' });
                }}
                className="mt-6 px-6 py-3 bg-[#161514] text-white text-sm font-medium hover:bg-[#2E2B28] transition-colors"
              >
                Explore Collections
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#ECE7DF]">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const img = product.images[0];

                return (
                  <li key={item.key} className="py-4 flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setCartDrawerOpen(false);
                        navigate({ page: 'product', slug: product.slug });
                      }}
                      className="w-20 h-26 bg-[#F3F0EB] shrink-0 overflow-hidden"
                    >
                      <SmartImage
                        src={img.src}
                        alt={product.name}
                        objectPosition={img.objectPosition}
                        className={`w-full h-full object-cover ${img.scaleClass || ''}`}
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setCartDrawerOpen(false);
                            navigate({ page: 'product', slug: product.slug });
                          }}
                          className="text-left text-sm font-medium text-[#161514] hover:text-[#9A7B4F] line-clamp-2"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#78716A] hover:text-[#7E1F2B] p-1 -mr-1 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-1 text-xs text-[#5C564F]">
                        <span>Size: {item.size}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{item.color}</span>
                      </div>

                      <div className="mt-auto pt-3 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-[#DDD6CB]">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 inline-flex items-center justify-center text-[#161514] hover:bg-[#F3F0EB]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 inline-flex items-center justify-center text-[#161514] hover:bg-[#F3F0EB]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#161514] tabular-nums">
                          {formatPKR(product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Summary */}
        {cart.length > 0 && (
          <div className="border-t border-[#E6E0D6] p-6 bg-[#FAF9F6] space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#5C564F]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#161514] font-medium">{formatPKR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#5C564F]">
                <span>Nationwide Delivery</span>
                <span className="tabular-nums text-[#161514] font-medium">
                  {shippingFee === 0 ? 'Free' : formatPKR(shippingFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E6E0D6] flex justify-between text-base font-semibold text-[#161514]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatPKR(grandTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setCartDrawerOpen(false);
                navigate({ page: 'checkout' });
              }}
              className="w-full py-3.5 px-6 bg-[#161514] hover:bg-[#2C2926] text-white text-sm font-medium tracking-wide inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[11.5px] text-center text-[#5C564F]">
              Cash on Delivery available across Pakistan · Promo codes apply at checkout
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
