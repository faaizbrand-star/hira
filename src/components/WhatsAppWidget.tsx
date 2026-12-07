import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const message = encodeURIComponent(
    `Assalam-o-Alaikum ${BRAND_CONFIG.name} team, I would like sizing or order assistance.`
  );
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${message}`;

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-72 bg-white border border-[#E6E0D6] shadow-xl p-4 text-left">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-serif text-lg font-medium text-[#161514]">
                WhatsApp Stylist Desk
              </p>
              <p className="text-xs text-[#5C564F] mt-0.5">{BRAND_CONFIG.contact.hours}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp concierge"
              className="p-1 text-[#5C564F] hover:text-[#161514]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#4E4943]">
            Need help selecting a size, checking delivery timelines across Pakistan, or confirming Cash on Delivery? Chat directly with our Lahore client desk.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 w-full py-2.5 px-4 bg-[#165C3C] hover:bg-[#114A30] text-white text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Start WhatsApp Chat</span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="WhatsApp client support"
        className="w-12 h-12 bg-[#165C3C] hover:bg-[#114A30] text-white shadow-lg inline-flex items-center justify-center transition-transform hover:scale-105"
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </button>
    </div>
  );
}
