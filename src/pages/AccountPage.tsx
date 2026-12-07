import { ArrowRight, Heart, Package, ShoppingBag, User } from 'lucide-react';
import { formatPKR } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { SAMPLE_TRACKING_ORDERS } from '../data/content';

export function AccountPage() {
  const { orders, wishlist, cartCount, navigate, setCartDrawerOpen } = useStore();
  const displayOrders = orders.length > 0 ? orders : SAMPLE_TRACKING_ORDERS;

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="border-b border-[#E6E0D6] pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Client Portal</p>
          <h1 className="mt-1.5 font-serif text-4xl font-medium text-[#161514]">
            Account & Orders
          </h1>
          <p className="mt-2 text-sm text-[#5C564F]">
            Guest session stored in your browser. Customer sign-in and synced order history can be enabled once a backend authentication service is connected.
          </p>
        </div>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          className="bg-white border border-[#ECE7DF] p-6 text-left hover:border-[#161514] transition-colors"
        >
          <ShoppingBag className="w-5 h-5 text-[#9A7B4F]" />
          <p className="mt-4 text-xs text-[#5C564F]">Shopping Bag</p>
          <p className="mt-1 font-serif text-2xl text-[#161514] tabular-nums">{cartCount} Items</p>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'wishlist' })}
          className="bg-white border border-[#ECE7DF] p-6 text-left hover:border-[#161514] transition-colors"
        >
          <Heart className="w-5 h-5 text-[#9A7B4F]" />
          <p className="mt-4 text-xs text-[#5C564F]">Saved Wishlist</p>
          <p className="mt-1 font-serif text-2xl text-[#161514] tabular-nums">{wishlist.length} Pieces</p>
        </button>

        <button
          type="button"
          onClick={() => navigate({ page: 'track' })}
          className="bg-white border border-[#ECE7DF] p-6 text-left hover:border-[#161514] transition-colors"
        >
          <Package className="w-5 h-5 text-[#9A7B4F]" />
          <p className="mt-4 text-xs text-[#5C564F]">Local Preview Orders</p>
          <p className="mt-1 font-serif text-2xl text-[#161514] tabular-nums">{orders.length} Placed</p>
        </button>
      </div>

      {/* Orders List */}
      <div className="bg-white border border-[#ECE7DF] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#ECE7DF]">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#9A7B4F]" />
            <h2 className="font-serif text-2xl font-medium text-[#161514]">
              {orders.length > 0 ? 'Your Recent Orders' : 'Sample Trackable Orders'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'track' })}
            className="text-xs font-medium text-[#161514] hover:text-[#9A7B4F]"
          >
            Open Order Tracker
          </button>
        </div>

        <div className="divide-y divide-[#F0ECE6]">
          {displayOrders.map((ord) => (
            <div
              key={ord.id}
              className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="text-sm font-semibold text-[#161514] tabular-nums">{ord.id}</p>
                <p className="mt-0.5 text-xs text-[#5C564F]">
                  {ord.createdAt} · {ord.customer.city}, Pakistan · {ord.items.length}{' '}
                  {ord.items.length === 1 ? 'item' : 'items'}
                </p>
              </div>
              <div className="flex items-center gap-5">
                <span className="text-sm font-semibold text-[#161514] tabular-nums">
                  {formatPKR(ord.total)}
                </span>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'track', orderId: ord.id })}
                  className="text-xs font-medium text-[#161514] hover:text-[#9A7B4F] inline-flex items-center gap-1"
                >
                  <span>Track</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
