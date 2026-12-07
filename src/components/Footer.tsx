import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useStore } from '../context/StoreContext';

export function Footer() {
  const { navigate } = useStore();

  return (
    <footer className="bg-[#161514] text-[#D8D2C8] border-t border-[#2A2825]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div>
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate({ page: 'home' });
              }}
              className="font-serif text-2xl font-semibold tracking-[0.22em] text-white"
            >
              {BRAND_CONFIG.name}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#B5AEA4]">
              Founded by <span className="text-white font-medium">{BRAND_CONFIG.ownerName}</span>. Handcrafted Pakistani women’s jewellery, Kundan bridal chokers, pearl jhumkas, antique gold bangles, and festive hair parandas — delivered exclusively across Pakistan.
            </p>
            <div className="mt-5 flex items-center gap-4 text-xs font-medium text-[#E4DDD2]">
              <a
                href={BRAND_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C8AA76] transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-[#4F4B46]">·</span>
              <a
                href={BRAND_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C8AA76] transition-colors"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-[#4F4B46]">·</span>
              <a
                href={BRAND_CONFIG.social.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C8AA76] transition-colors"
              >
                Pinterest
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-white">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Bridal & Wedding Sets', col: 'bridal' as const },
                { label: 'Earrings & Jhumkas', col: 'earrings' as const },
                { label: 'Bangles & Rings', col: 'bangles' as const },
                { label: 'Parandas & Clutches', col: 'accessories' as const },
                { label: 'New Arrivals', col: 'new-arrivals' as const },
                { label: 'Sale Collection', col: 'sale' as const },
              ].map((item) => (
                <li key={item.col}>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'shop', collection: item.col })}
                    className="text-[#B5AEA4] hover:text-white transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care & Policies */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-white">
              Client Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'track' })}
                  className="text-[#B5AEA4] hover:text-white transition-colors"
                >
                  Track Your Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'policy', section: 'shipping' })}
                  className="text-[#B5AEA4] hover:text-white transition-colors"
                >
                  Shipping & COD Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'policy', section: 'returns' })}
                  className="text-[#B5AEA4] hover:text-white transition-colors"
                >
                  Returns & Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'policy', section: 'privacy' })}
                  className="text-[#B5AEA4] hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'policy', section: 'terms' })}
                  className="text-[#B5AEA4] hover:text-white transition-colors"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact' })}
                  className="text-[#B5AEA4] hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-white">
              Lahore Atelier
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#B5AEA4]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8AA76] shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C8AA76] shrink-0" />
                <span>{BRAND_CONFIG.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C8AA76] shrink-0" />
                <span>{BRAND_CONFIG.contact.email}</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-[#8E877F]">{BRAND_CONFIG.contact.hours}</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#2A2825] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E877F]">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.fullName} by {BRAND_CONFIG.ownerName}. All rights reserved. Prices in Pakistani Rupees (PKR).
          </p>
          <p>Cash on Delivery Only · Delivering Across Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
