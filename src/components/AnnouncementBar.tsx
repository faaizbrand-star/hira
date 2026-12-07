import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BRAND_CONFIG, formatPKR } from '../config/brand';

const MESSAGES = [
  `Free Delivery Across Pakistan on orders above ${formatPKR(BRAND_CONFIG.freeShippingThreshold)} · Cash on Delivery Available`,
  `Cash on Delivery Nationwide · Use code ${BRAND_CONFIG.welcomePromoCode} for ${BRAND_CONFIG.welcomePromoDiscountPercent}% off your first order`,
];

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  if (dismissed) return null;

  return (
    <div className="bg-[#161514] text-[#FAF9F6] text-xs tracking-wide">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 min-h-9 py-2 flex items-center justify-between gap-4">
        <div className="hidden sm:block w-5 shrink-0" aria-hidden="true" />
        <p className="text-center flex-1 leading-snug text-[#F5F2EC]">
          {MESSAGES[index]}
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="text-[#C7BFB4] hover:text-white transition-colors p-1 -mr-1 shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
