/**
 * Central Brand Configuration
 * Update these values to rebrand the store instantly across all pages.
 */
export const BRAND_CONFIG = {
  name: 'HYRAH',
  fullName: 'HYRAH Jewels',
  ownerName: 'Hira',
  tagline: "Handcrafted Pakistani Jewellery & Women's Festive Accessories",
  currencyCode: 'PKR',
  currencySymbol: 'Rs.',
  country: 'Pakistan',
  freeShippingThreshold: 3000,
  standardShippingFee: 200,
  codAvailable: true,
  paymentPolicy: 'Cash on Delivery Only — Across Pakistan',
  welcomePromoCode: 'HYRAH10',
  welcomePromoDiscountPercent: 10,
  contact: {
    phoneDisplay: '+92 300 4128900',
    whatsappNumber: '923004128900',
    email: 'care@hyrahjewels.pk',
    address: 'Plot 18-C, MM Alam Road, Gulberg III, Lahore, Pakistan',
    hours: 'Monday – Saturday, 10:00 AM – 8:00 PM PKT',
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    pinterest: 'https://pinterest.com',
    tiktok: 'https://tiktok.com',
  },
} as const;

export function formatPKR(amount: number): string {
  return `${BRAND_CONFIG.currencySymbol} ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function getDiscountPercent(price: number, compareAtPrice?: number): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
