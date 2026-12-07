import { useEffect, useState } from 'react';
import { Check, Package, Search, Truck } from 'lucide-react';
import { formatPKR } from '../config/brand';
import { useStore } from '../context/StoreContext';
import { SAMPLE_TRACKING_ORDERS } from '../data/content';
import { Order, OrderStatusStep } from '../types/store';

interface OrderTrackingPageProps {
  initialOrderId?: string;
}

const STEPS: { key: OrderStatusStep; label: string; caption: string }[] = [
  { key: 'placed', label: 'Order Placed', caption: 'Received by atelier' },
  { key: 'confirmed', label: 'Confirmed', caption: 'Size & address verified' },
  { key: 'packed', label: 'Quality Checked', caption: 'Inspected & velvet boxed' },
  { key: 'dispatched', label: 'Dispatched', caption: 'In transit across Pakistan' },
  { key: 'delivered', label: 'Delivered', caption: 'Received at doorstep' },
];

export function OrderTrackingPage({ initialOrderId = '' }: OrderTrackingPageProps) {
  const { orders, findOrderById } = useStore();
  const [inputId, setInputId] = useState(initialOrderId || SAMPLE_TRACKING_ORDERS[0].id);
  const [activeOrder, setActiveOrder] = useState<Order | null>(() =>
    findOrderById(initialOrderId || SAMPLE_TRACKING_ORDERS[0].id) || null
  );
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (initialOrderId) {
      setInputId(initialOrderId);
      const found = findOrderById(initialOrderId);
      setActiveOrder(found || null);
      setNotFound(!found);
    }
  }, [initialOrderId, orders]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const found = findOrderById(inputId);
    if (found) {
      setActiveOrder(found);
      setNotFound(false);
    } else {
      setActiveOrder(null);
      setNotFound(true);
    }
  };

  const quickOrders = [...orders, ...SAMPLE_TRACKING_ORDERS].slice(0, 4);
  const currentStepIndex = activeOrder
    ? STEPS.findIndex((s) => s.key === activeOrder.status)
    : -1;

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-6 py-12 lg:py-16">
      <div className="text-center max-w-xl mx-auto">
        <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Nationwide Courier Status</p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-[#161514]">Track Your Order</h1>
        <p className="mt-2.5 text-sm text-[#5C564F]">
          Enter your HYRAH tracking number to review dispatch milestones and delivery details across Pakistan.
        </p>
      </div>

      <form onSubmit={handleLookup} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#78716A] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={inputId}
            onChange={(e) => setInputId(e.target.value)}
            placeholder="e.g., HYR-2026-1042"
            className="w-full h-12 pl-10 pr-4 bg-white border border-[#D8D0C4] text-sm uppercase focus:outline-none focus:border-[#161514]"
          />
        </div>
        <button
          type="submit"
          className="h-12 px-7 bg-[#161514] hover:bg-[#2C2926] text-white text-sm font-medium whitespace-nowrap"
        >
          Track Order
        </button>
      </form>

      {/* Quick Select Recent / Sample Orders */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#5C564F]">
        <span>Try tracking:</span>
        {quickOrders.map((ord) => (
          <button
            key={ord.id}
            type="button"
            onClick={() => {
              setInputId(ord.id);
              setActiveOrder(ord);
              setNotFound(false);
            }}
            className="px-2.5 py-1 bg-white border border-[#DDD6CB] hover:border-[#161514] text-[#161514] tabular-nums transition-colors"
          >
            {ord.id}
          </button>
        ))}
      </div>

      {notFound && (
        <div className="mt-10 bg-white border border-[#E6E0D6] p-8 text-center">
          <Package className="w-7 h-7 text-[#9A7B4F] mx-auto" />
          <h2 className="mt-3 font-serif text-2xl text-[#161514]">Tracking ID Not Found</h2>
          <p className="mt-1.5 text-sm text-[#5C564F]">
            We could not locate “{inputId}”. Please verify the ID or select one of the sample orders above.
          </p>
        </div>
      )}

      {activeOrder && (
        <div className="mt-10 bg-white border border-[#E6E0D6] p-6 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#ECE7DF]">
            <div>
              <p className="text-xs text-[#5C564F]">Tracking Number</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#161514] tabular-nums">
                {activeOrder.id}
              </h2>
              <p className="mt-1 text-xs text-[#5C564F]">{activeOrder.createdAt}</p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs text-[#5C564F] inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#9A7B4F]" />
                <span>{activeOrder.courierName}</span>
              </p>
              <p className="mt-1 text-sm font-medium text-[#161514]">
                {activeOrder.estimatedDelivery}
              </p>
            </div>
          </div>

          {/* 5-Stage Progression */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {STEPS.map((step, idx) => {
              const completed = idx <= currentStepIndex;
              return (
                <div key={step.key} className="flex sm:flex-col items-start sm:items-center sm:text-center gap-3 sm:gap-2">
                  <div
                    className={`w-8 h-8 flex items-center justify-center border shrink-0 text-xs font-semibold ${
                      completed
                        ? 'bg-[#161514] border-[#161514] text-white'
                        : 'bg-[#FAF9F6] border-[#DDD6CB] text-[#8E877F]'
                    }`}
                  >
                    {completed ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>
                  <div>
                    <p
                      className={`text-xs font-semibold ${
                        completed ? 'text-[#161514]' : 'text-[#8E877F]'
                      }`}
                    >
                      {step.label}
                    </p>
                    <p className="text-[11px] text-[#5C564F]">{step.caption}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Meta & Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#ECE7DF] text-sm">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C564F]">
                Delivery Destination
              </p>
              <p className="font-medium text-[#161514]">{activeOrder.customer.name}</p>
              <p className="text-[#4E4943]">{activeOrder.customer.address}</p>
              <p className="text-[#4E4943]">
                {activeOrder.customer.city}, Pakistan · {activeOrder.customer.phone}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C564F]">
                Items & Settlement
              </p>
              {activeOrder.items.map((item, i) => (
                <div key={`${item.productId}-${i}`} className="flex justify-between gap-2 text-xs sm:text-sm">
                  <span className="text-[#161514]">
                    {item.quantity}× {item.name} ({item.size})
                  </span>
                  <span className="font-medium tabular-nums shrink-0">
                    {formatPKR(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="pt-2 border-t border-[#F0ECE6] flex justify-between font-semibold text-[#161514] tabular-nums">
                <span>Total (Cash on Delivery)</span>
                <span>{formatPKR(activeOrder.total)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
