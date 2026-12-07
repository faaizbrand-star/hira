import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, formatPKR } from '../config/brand';
import { useStore } from '../context/StoreContext';

export function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    showToast('Message recorded in preview mode');
  };

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl mb-10">
        <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Client Care Desk</p>
        <h1 className="mt-1.5 font-serif text-4xl sm:text-5xl font-medium text-[#161514]">
          Contact Our Lahore Jewellery Studio
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5C564F]">
          Reach out for bridal jewellery styling, bangle size help, custom trousseau pairings, Cash on Delivery order assistance, or nationwide shipping inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#ECE7DF] p-6 space-y-5 text-sm">
            <div className="pb-4 border-b border-[#F0ECE6]">
              <p className="text-xs tracking-[0.14em] uppercase text-[#9A7B4F] font-medium">
                Founder & Owner
              </p>
              <p className="mt-1 font-serif text-2xl font-medium text-[#161514]">
                {BRAND_CONFIG.ownerName}
              </p>
              <p className="mt-1 text-xs text-[#5C564F]">
                Every collection at {BRAND_CONFIG.name} is personally curated by {BRAND_CONFIG.ownerName} for Pakistani brides and festive celebrations.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#161514]">Flagship Studio</p>
                <p className="mt-1 text-[#5C564F]">{BRAND_CONFIG.contact.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#161514]">Phone & WhatsApp</p>
                <p className="mt-1 text-[#5C564F]">{BRAND_CONFIG.contact.phoneDisplay}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#161514]">Email</p>
                <p className="mt-1 text-[#5C564F]">{BRAND_CONFIG.contact.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#161514]">Client Care Hours</p>
                <p className="mt-1 text-[#5C564F]">{BRAND_CONFIG.contact.hours}</p>
              </div>
            </div>

            <a
              href={`https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-[#165C3C] hover:bg-[#114A30] text-white text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message Us on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#ECE7DF] p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-9 h-9 text-[#165C3C] mx-auto" />
              <h2 className="font-serif text-3xl text-[#161514]">Message Received</h2>
              <p className="text-sm text-[#5C564F] max-w-md mx-auto">
                Thank you, {name}. In production, this inquiry routes to your configured email/CRM
                backend. For immediate assistance, connect via WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                }}
                className="mt-4 px-5 py-2.5 border border-[#161514] text-xs font-medium text-[#161514]"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-medium text-[#161514]">Send an Inquiry</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#161514] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD6CB] text-sm focus:outline-none focus:border-[#161514]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-[#161514] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD6CB] text-sm focus:outline-none focus:border-[#161514]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#161514] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#FAF9F6] border border-[#DDD6CB] text-sm focus:outline-none focus:border-[#161514]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#161514] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your sizing question, order number, or styling inquiry..."
                  className="w-full p-3.5 bg-[#FAF9F6] border border-[#DDD6CB] text-sm focus:outline-none focus:border-[#161514]"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3.5 bg-[#161514] hover:bg-[#2C2926] text-white text-sm font-medium"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

interface PolicyPageProps {
  section: 'shipping' | 'returns' | 'privacy' | 'terms';
}

const POLICY_TABS: { id: PolicyPageProps['section']; label: string }[] = [
  { id: 'shipping', label: 'Shipping & COD' },
  { id: 'returns', label: 'Returns & Exchanges' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms of Service' },
];

export function PolicyPage({ section }: PolicyPageProps) {
  const { navigate } = useStore();

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-6 py-12 lg:py-16">
      <p className="text-xs tracking-[0.16em] text-[#9A7B4F] font-medium">Store Policies</p>
      <h1 className="mt-1.5 font-serif text-4xl font-medium text-[#161514]">
        {POLICY_TABS.find((t) => t.id === section)?.label}
      </h1>

      <div className="mt-6 flex flex-wrap gap-2 border-b border-[#E6E0D6] pb-5">
        {POLICY_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => navigate({ page: 'policy', section: tab.id })}
            className={`px-4 py-2 text-xs font-medium border transition-colors ${
              tab.id === section
                ? 'bg-[#161514] text-white border-[#161514]'
                : 'bg-white text-[#3D3935] border-[#DDD6CB] hover:border-[#161514]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-8 bg-white border border-[#ECE7DF] p-6 sm:p-8 text-sm leading-relaxed text-[#4E4943] space-y-4">
        {section === 'shipping' && (
          <>
            <p>
              <strong>Free Delivery Across Pakistan:</strong> Orders totaling{' '}
              {formatPKR(BRAND_CONFIG.freeShippingThreshold)} or more qualify for complimentary
              nationwide courier delivery. Orders under that threshold carry a flat{' '}
              {formatPKR(BRAND_CONFIG.standardShippingFee)} shipping fee.
            </p>
            <p>
              <strong>Cash on Delivery Only (Pakistan Exclusively):</strong> We currently ship
              exclusively within Pakistan and accept Cash on Delivery (COD) only across Lahore,
              Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, and over 120
              Pakistani cities.
            </p>
            <p>
              <strong>Dispatch & Transit Times:</strong> Every jewellery piece undergoes hand
              inspection for stone setting and clasp security before cushioned velvet-box packing at
              our Lahore studio. Standard transit takes 1–2 working days within Lahore and 2–4
              working days nationwide.
            </p>
          </>
        )}

        {section === 'returns' && (
          <>
            <p>
              <strong>7-Day Exchange Policy:</strong> Unused necklaces, bangles, bridal parandas,
              and clutches with intact seal tags and original keepsake boxes may be exchanged for
              another bangle size or store credit within 7 days of delivery.
            </p>
            <p>
              <strong>Hygiene & Damaged Parcels:</strong> For hygiene reasons, pierced earrings
              cannot be exchanged once unsealed. However, if any item arrives damaged in transit,
              contact our WhatsApp desk within 48 hours with a photo for a complimentary doorstep
              replacement.
            </p>
          </>
        )}

        {section === 'privacy' && (
          <>
            <p>
              {BRAND_CONFIG.fullName} collects customer shipping details solely to fulfill orders,
              coordinate Pakistani courier delivery, and provide client support.
            </p>
            <p>
              In this frontend preview environment, cart items, wishlist selections, and sample
              orders are saved strictly inside your own browser’s local storage and are not
              transmitted to external payment processors.
            </p>
          </>
        )}

        {section === 'terms' && (
          <>
            <p>
              All prices listed on {BRAND_CONFIG.fullName} are denominated in Pakistani Rupees
              (PKR). Handcrafted Kundan stonework, meenakari enameling, and hand-beaded jhumkas may
              exhibit delicate artisan variations that reflect authentic handcraftsmanship.
            </p>
            <p>
              Promotional codes such as {BRAND_CONFIG.welcomePromoCode} apply at checkout subject to
              seasonal availability.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
