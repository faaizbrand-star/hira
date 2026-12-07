import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Banknote,
  CheckCircle2,
  Lock,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { BRAND_CONFIG, formatPKR } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { PAKISTAN_CITIES } from '../data/content';
import { getProductById } from '../data/products';
import { Order, PaymentMethod } from '../types/store';
import { SmartImage } from '../components/SmartImage';

export function CheckoutPage() {
  const { cart, cartSubtotal, shippingFee, navigate, placeDemoOrder, showToast } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const paymentMethod: PaymentMethod = 'cod';
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const discountAmount = appliedPromo
    ? Math.round((cartSubtotal * BRAND_CONFIG.welcomePromoDiscountPercent) / 100)
    : 0;
  const grandTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === BRAND_CONFIG.welcomePromoCode) {
      setAppliedPromo(cleaned);
      showToast(`Promo code ${cleaned} applied (${BRAND_CONFIG.welcomePromoDiscountPercent}% off)`);
    } else {
      showToast(`Try welcome code ${BRAND_CONFIG.welcomePromoCode} for 10% off`);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim() || !phone.trim() || !email.trim() || !city.trim() || !address.trim()) {
      setFormError('Please complete all required Pakistani shipping details before placing your order.');
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid Pakistani mobile number (e.g., 0300-1234567).');
      return;
    }

    const itemSnapshots = cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
          unitPrice: product.price,
          image: product.images[0].src,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const created = placeDemoOrder({
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city,
        address: address.trim(),
        notes: notes.trim() || undefined,
      },
      paymentMethod,
      subtotal: cartSubtotal,
      shippingFee,
      discountAmount,
      promoCode: appliedPromo || undefined,
      total: grandTotal,
      items: itemSnapshots,
    });

    setConfirmedOrder(created);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Post-Checkout Order Receipt View
  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-12 lg:py-16">
        <div className="bg-white border border-[#E6E0D6] p-7 sm:p-10">
          <div className="flex items-center gap-3 text-[#165C3C]">
            <CheckCircle2 className="w-7 h-7 shrink-0" />
            <div>
              <p className="text-xs font-medium tracking-wide">Frontend Preview Order Recorded</p>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#161514]">
                Thank you, {confirmedOrder.customer.name}
              </h1>
            </div>
          </div>

          <div className="mt-5 p-4 bg-[#FAF9F6] border border-[#E6E0D6] text-xs leading-relaxed text-[#4E4943] flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#9A7B4F] shrink-0 mt-0.5" />
            <p>
              <strong>Preview Mode Notice:</strong> No real payment was charged and no live courier
              was booked because a production backend/payment gateway is not connected yet. Your
              order has been saved locally in this browser so you can test the full Order Tracking
              experience immediately.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#ECE7DF] text-sm">
            <div>
              <p className="text-xs text-[#5C564F]">Tracking Number</p>
              <p className="mt-1 font-semibold text-[#161514] tabular-nums">{confirmedOrder.id}</p>
            </div>
            <div>
              <p className="text-xs text-[#5C564F]">Payment Method</p>
              <p className="mt-1 font-medium text-[#161514]">
                Cash on Delivery (Pakistan Only)
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5C564F]">Shipping To</p>
              <p className="mt-1 text-[#161514]">
                {confirmedOrder.customer.address}, {confirmedOrder.customer.city}, Pakistan
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5C564F]">Contact Phone</p>
              <p className="mt-1 text-[#161514] tabular-nums">{confirmedOrder.customer.phone}</p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {confirmedOrder.items.map((item, idx) => (
              <div key={`${item.productId}-${idx}`} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-[#161514]">{item.name}</p>
                  <p className="text-xs text-[#5C564F]">
                    Qty {item.quantity} · Size {item.size} · {item.color}
                  </p>
                </div>
                <span className="font-medium text-[#161514] tabular-nums">
                  {formatPKR(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-[#ECE7DF] space-y-1.5 text-sm tabular-nums">
            <div className="flex justify-between text-[#5C564F]">
              <span>Subtotal</span>
              <span>{formatPKR(confirmedOrder.subtotal)}</span>
            </div>
            {confirmedOrder.discountAmount > 0 && (
              <div className="flex justify-between text-[#165C3C]">
                <span>Promo Discount ({confirmedOrder.promoCode})</span>
                <span>-{formatPKR(confirmedOrder.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#5C564F]">
              <span>Nationwide Delivery</span>
              <span>
                {confirmedOrder.shippingFee === 0 ? 'Free' : formatPKR(confirmedOrder.shippingFee)}
              </span>
            </div>
            <div className="pt-2 flex justify-between text-base font-semibold text-[#161514]">
              <span>Total Payable</span>
              <span>{formatPKR(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'track', orderId: confirmedOrder.id })}
              className="px-6 py-3 bg-[#161514] hover:bg-[#2C2926] text-white text-sm font-medium inline-flex items-center gap-2"
            >
              <span>Track This Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'shop', collection: 'all' })}
              className="px-6 py-3 border border-[#161514] text-[#161514] hover:bg-[#F3F0EB] text-sm font-medium"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Empty Bag Guard
  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-24 text-center">
        <div className="w-14 h-14 mx-auto bg-[#F3F0EB] flex items-center justify-center mb-4">
          <ShoppingBag className="w-6 h-6 text-[#5C564F]" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#161514]">Your shopping bag is empty</h1>
        <p className="mt-2 text-sm text-[#5C564F]">
          Add pieces to your bag to proceed with Cash on Delivery checkout across Pakistan.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'shop', collection: 'all' })}
          className="mt-6 px-7 py-3.5 bg-[#161514] text-white text-sm font-medium"
        >
          Browse Collections
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="mb-8">
        <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">
          Nationwide Pakistan Checkout
        </p>
        <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#161514]">
          Shipping & Payment Details
        </h1>
      </div>

      {/* Honest Frontend Preview Notice */}
      <div className="mb-8 p-4 bg-white border border-[#E6E0D6] flex items-start gap-3 text-xs sm:text-sm text-[#4E4943]">
        <AlertCircle className="w-4 h-4 text-[#9A7B4F] shrink-0 mt-0.5" />
        <p>
          <strong>Storefront Preview Mode:</strong> Orders submitted here are stored locally in your
          browser for checkout and tracking demonstration. Connect a backend order database and
          Pakistani courier service before taking live COD dispatches.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Checkout Form */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-8">
          {/* Customer Information */}
          <div className="bg-white border border-[#ECE7DF] p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-2xl font-medium text-[#161514]">
              01. Recipient & Delivery Address
            </h2>

            {formError && (
              <div className="p-3.5 bg-[#FDF4F5] border border-[#E9C4C9] text-xs text-[#7E1F2B] font-medium">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#161514] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Ayesha Siddiqui"
                  className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD6CB] text-sm text-[#161514] focus:outline-none focus:border-[#161514]"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#161514] mb-1.5">
                  Mobile Number (Pakistan) *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300-1234567"
                  className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD6CB] text-sm text-[#161514] focus:outline-none focus:border-[#161514]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkout-email" className="block text-xs font-medium text-[#161514] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD6CB] text-sm text-[#161514] focus:outline-none focus:border-[#161514]"
                />
              </div>

              <div>
                <label htmlFor="checkout-city" className="block text-xs font-medium text-[#161514] mb-1.5">
                  City (Pakistan) *
                </label>
                <select
                  id="checkout-city"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD6CB] text-sm text-[#161514] focus:outline-none focus:border-[#161514]"
                >
                  {PAKISTAN_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="checkout-address" className="block text-xs font-medium text-[#161514] mb-1.5">
                Complete Shipping Address *
              </label>
              <textarea
                id="checkout-address"
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Flat number, Street, Sector or Phase, Nearest Landmark"
                className="w-full p-3.5 bg-[#FAF9F6] border border-[#DDD6CB] text-sm text-[#161514] focus:outline-none focus:border-[#161514]"
              />
            </div>

            <div>
              <label htmlFor="checkout-notes" className="block text-xs font-medium text-[#161514] mb-1.5">
                Order Notes (Optional)
              </label>
              <input
                id="checkout-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Delivery time preference, gift note, or rider instructions"
                className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD6CB] text-sm text-[#161514] focus:outline-none focus:border-[#161514]"
              />
            </div>
          </div>

          {/* Payment Options: Cash on Delivery Only Across Pakistan */}
          <div className="bg-white border border-[#ECE7DF] p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-[#161514]">
              02. Payment Method
            </h2>

            <div className="p-4 border border-[#161514] bg-[#FAF9F6]">
              <div className="flex items-start gap-3">
                <Banknote className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-[#161514]">
                      Cash on Delivery (COD) — Pakistan Only
                    </span>
                    <span className="text-xs text-[#165C3C] font-medium">Selected</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C564F]">
                    We offer Cash on Delivery exclusively across Pakistan. Pay in Pakistani Rupees
                    (PKR) in cash directly to the courier when your HYRAH jewellery parcel arrives
                    at your doorstep.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 w-full h-13 px-6 bg-[#161514] hover:bg-[#2C2926] text-white text-sm font-medium tracking-wide inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Lock className="w-4 h-4" />
              <span>Place Cash on Delivery Order · {formatPKR(grandTotal)}</span>
            </button>
          </div>
        </form>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-[#ECE7DF] p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-medium text-[#161514]">Order Summary</h2>

          <ul className="mt-5 divide-y divide-[#F0ECE6] max-h-[340px] overflow-y-auto pr-1">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <li key={item.key} className="py-3.5 flex gap-3.5">
                  <div className="w-16 h-20 bg-[#F3F0EB] shrink-0 overflow-hidden">
                    <SmartImage
                      src={product.images[0].src}
                      alt={product.name}
                      objectPosition={product.images[0].objectPosition}
                      className={`w-full h-full object-cover ${product.images[0].scaleClass || ''}`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#161514] line-clamp-2">{product.name}</p>
                    <p className="mt-0.5 text-xs text-[#5C564F]">
                      Size {item.size} · {item.color} · Qty {item.quantity}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#161514] tabular-nums">
                      {formatPKR(product.price * item.quantity)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Promo Code */}
          <form onSubmit={handleApplyPromo} className="mt-5 pt-5 border-t border-[#ECE7DF] flex gap-2">
            <input
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder={`Promo code (${BRAND_CONFIG.welcomePromoCode})`}
              className="flex-1 h-10 px-3 bg-[#FAF9F6] border border-[#DDD6CB] text-xs sm:text-sm uppercase focus:outline-none focus:border-[#161514]"
            />
            <button
              type="submit"
              className="px-4 h-10 border border-[#161514] text-xs font-medium text-[#161514] hover:bg-[#161514] hover:text-white transition-colors"
            >
              Apply
            </button>
          </form>

          {/* Totals */}
          <div className="mt-5 pt-5 border-t border-[#ECE7DF] space-y-2.5 text-sm tabular-nums">
            <div className="flex justify-between text-[#5C564F]">
              <span>Subtotal</span>
              <span className="text-[#161514] font-medium">{formatPKR(cartSubtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#165C3C]">
                <span>Discount ({appliedPromo})</span>
                <span>-{formatPKR(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#5C564F]">
              <span>Delivery to {city}</span>
              <span className="text-[#161514] font-medium">
                {shippingFee === 0 ? 'Free' : formatPKR(shippingFee)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#E6E0D6] flex justify-between text-base font-semibold text-[#161514]">
              <span>Total (PKR)</span>
              <span>{formatPKR(grandTotal)}</span>
            </div>
          </div>

          <div className="mt-5 p-3.5 bg-[#FAF9F6] border border-[#ECE7DF] text-xs text-[#5C564F] flex items-start gap-2.5">
            <Truck className="w-4 h-4 text-[#9A7B4F] shrink-0 mt-0.5" />
            <span>
              Estimated dispatch from Lahore within 24 hours · Delivery in 2–4 working days to {city}.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
