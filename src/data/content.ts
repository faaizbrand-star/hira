import { CollectionFilter, Order, Review } from '../types/store';
import { STORE_IMAGES } from './products';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  ctaLabel: string;
  secondaryCtaLabel: string;
  targetCollection: CollectionFilter;
  secondaryCollection: CollectionFilter;
  image: string;
  objectPosition: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'bridal-heirlooms',
    eyebrow: 'Bridal & Festive Atelier · 2026',
    headline: 'Handcrafted Kundan & Pearl Heirlooms',
    subheadline:
      'Timeless Pakistani choker sets, chandbalis, and luminous bridal collars crafted by master Lahore artisans — delivered nationwide with Cash on Delivery.',
    ctaLabel: 'Shop Bridal Sets',
    secondaryCtaLabel: 'Explore New Arrivals',
    targetCollection: 'bridal',
    secondaryCollection: 'new-arrivals',
    image: STORE_IMAGES.heroBridal,
    objectPosition: '68% 30%',
  },
  {
    id: 'statement-earrings',
    eyebrow: 'Artisan Earrings & Jhumkas',
    headline: 'Sculpted for Every Festive Evening',
    subheadline:
      'Lightweight hand-beaded jhumkas, maroon enamel chandbalis, and delicate kundan studs designed for effortless comfort from Mehndi to Eid.',
    ctaLabel: 'Shop Earrings',
    secondaryCtaLabel: 'View Best Sellers',
    targetCollection: 'earrings',
    secondaryCollection: 'best-sellers',
    image: STORE_IMAGES.heroEarrings,
    objectPosition: '68% 48%',
  },
  {
    id: 'parandas-accessories',
    eyebrow: 'Traditional Hair & Wedding Accessories',
    headline: 'Bridal Parandas, Matha Pattis & Clutches',
    subheadline:
      'Complete your festive look with hand-embroidered ghungroo parandas, flexible kundan headpieces, and velvet zardozi evening clutches.',
    ctaLabel: 'Shop Accessories',
    secondaryCtaLabel: 'Shop Sale Collection',
    targetCollection: 'accessories',
    secondaryCollection: 'sale',
    image: STORE_IMAGES.parandaMathaPatti,
    objectPosition: '50% 55%',
  },
];

export interface FeaturedCollectionCard {
  id: CollectionFilter;
  title: string;
  subtitle: string;
  itemCountLabel: string;
  image: string;
  objectPosition: string;
  scaleClass?: string;
}

export const FEATURED_COLLECTIONS: FeaturedCollectionCard[] = [
  {
    id: 'bridal',
    title: 'Bridal & Wedding',
    subtitle: 'Kundan chokers, pearl collars & matha pattis',
    itemCountLabel: '3 Pieces',
    image: STORE_IMAGES.necklaceSet,
    objectPosition: '50% 42%',
  },
  {
    id: 'earrings',
    title: 'Earrings & Jhumkas',
    subtitle: 'Hand-beaded chandbalis, jhumkas & studs',
    itemCountLabel: '4 Pieces',
    image: STORE_IMAGES.jhumkaEmerald,
    objectPosition: '50% 48%',
  },
  {
    id: 'bangles',
    title: 'Bangles & Rings',
    subtitle: 'Meenakari karas, pearl stacks & cocktail rings',
    itemCountLabel: '3 Pieces',
    image: STORE_IMAGES.banglesKara,
    objectPosition: '50% 45%',
  },
  {
    id: 'accessories',
    title: 'Parandas & Clutches',
    subtitle: 'Ghungroo hair tassels & velvet zardozi clutches',
    itemCountLabel: '2 Pieces',
    image: STORE_IMAGES.parandaMathaPatti,
    objectPosition: '45% 58%',
  },
  {
    id: 'sale',
    title: 'Festive Sale Edit',
    subtitle: 'Limited seasonal savings up to 21% off',
    itemCountLabel: '11 Pieces',
    image: STORE_IMAGES.heroEarrings,
    objectPosition: '74% 50%',
    scaleClass: 'scale-[1.22]',
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'zyr-n-01',
    productName: 'Mehar Kundan & Meenakari Choker Set',
    author: 'Ayesha Siddiqui',
    city: 'Lahore',
    rating: 5,
    date: 'November 18, 2026',
    verified: true,
    title: 'Looks like real heirloom gold and sits comfortably all evening',
    comment:
      'Wore the Mehar choker set for my sister’s Nikkah in DHA Lahore. The meenakari detailing and pearl finish look genuinely royal in photography, and Cash on Delivery arrived in 48 hours inside a gorgeous velvet box.',
  },
  {
    id: 'rev-2',
    productId: 'zyr-e-01',
    productName: 'Zumurrud Emerald & Pearl Chandbali Jhumkas',
    author: 'Maham Farooq',
    city: 'Karachi',
    rating: 5,
    date: 'November 25, 2026',
    verified: true,
    title: 'Statement size yet surprisingly lightweight on the ears',
    comment:
      'I usually avoid big jhumkas because they pull on my earlobes, but these stayed comfortable for over six hours at a Clifton wedding dinner. Zero loose beads and the emerald tone is rich and luminous.',
  },
  {
    id: 'rev-3',
    productId: 'zyr-a-01',
    productName: 'Gulnar Crimson Zardozi & Ghungroo Paranda',
    author: 'Mariam Mansoor',
    city: 'Islamabad',
    rating: 5,
    date: 'November 30, 2026',
    verified: true,
    title: 'The most complimented piece at our Mehndi night',
    comment:
      'The gold dabka embroidery and soft chiming ghungroos on this paranda are unmatched. Braided smoothly into my hair without slipping and arrived neatly boxed in F-7 Islamabad within two days.',
  },
  {
    id: 'rev-4',
    productId: 'zyr-b-01',
    productName: 'Noor Antique Kundan & Pearl 8-Piece Bangle Set',
    author: 'Zainab Kamran',
    city: 'Rawalpindi',
    rating: 5,
    date: 'December 2, 2026',
    verified: true,
    title: 'Screw-clasp karas make sizing effortless',
    comment:
      'Ordered size 2.6 and the hinged outer karas made putting the stack on so easy. The antique gold polish has a refined matte tone rather than loud brassy shine.',
  },
  {
    id: 'rev-5',
    productId: 'zyr-n-02',
    productName: 'Shahi Pearl Cascade Bridal Collar & Chandbalis',
    author: 'Sana Tariq',
    city: 'Faisalabad',
    rating: 5,
    date: 'December 4, 2026',
    verified: true,
    title: 'Bridal trousseau quality at an honest price',
    comment:
      'Paired this with my ivory Walima look and everyone asked which boutique jeweller made it. Every pearl strand was securely knotted and customer care confirmed my address on WhatsApp before dispatch.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-delivery',
    question: 'Do you offer free delivery and Cash on Delivery across Pakistan?',
    answer:
      'Yes. We offer complimentary nationwide delivery across Pakistan on all jewellery and accessory orders above Rs. 3,000. Orders under Rs. 3,000 carry a flat Rs. 200 courier fee, and Cash on Delivery (COD) is available nationwide.',
  },
  {
    id: 'faq-tarnish',
    question: 'How should I care for antique gold and Kundan jewellery so it lasts?',
    answer:
      'Every piece is finished with a protective anti-tarnish lacquer. To keep your jewellery luminous for years, wear it after applying perfume or hairspray, avoid water contact, and store it flat inside the velvet-lined box or zip pouch provided.',
  },
  {
    id: 'faq-weight',
    question: 'Are your statement jhumkas and bridal sets heavy to wear?',
    answer:
      'Comfort is central to our craft. Our statement jhumkas use lightweight hollow gold-plated domes paired with wide ear support backings, and our bridal collars are articulated with soft velvet-backed doris for hours of comfortable wear.',
  },
  {
    id: 'faq-bangle-size',
    question: 'How do I choose the right Pakistani bangle size (2.2, 2.4, 2.6, 2.8)?',
    answer:
      'Open the Pakistani Bangle & Ring Size Guide on any product page to measure the inner diameter of an existing bangle in inches or millimeters. Many of our karas also feature screw-hinge clasps and adjustable rings for flexible sizing.',
  },
  {
    id: 'faq-exchange',
    question: 'What is your return and exchange policy for jewellery?',
    answer:
      'For hygiene reasons, earrings cannot be exchanged once worn, while unused bangles, necklaces, clutches, and parandas with intact seal tags can be exchanged within 7 days. Any item arriving damaged in transit is replaced free of charge within 48 hours.',
  },
  {
    id: 'faq-payment',
    question: 'Do you deliver outside Pakistan, and what payment method is accepted?',
    answer:
      'We currently deliver exclusively within Pakistan, and all orders are fulfilled via Cash on Delivery (COD) only. Simply pay in Pakistani Rupees (PKR) in cash when your parcel arrives at your doorstep.',
  },
];

export const PAKISTAN_CITIES: string[] = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Abbottabad',
  'Sargodha',
  'Sukkur',
  'Gujrat',
  'Sahiwal',
  'Mardan',
  'Rahim Yar Khan',
  'Mirpur (AJK)',
  'Muzaffarabad',
  'Wah Cantt',
  'Sheikhupura',
  'Jhelum',
  'Larkana',
  'Kasur',
  'Okara',
  'Chiniot',
];

export const SAMPLE_TRACKING_ORDERS: Order[] = [
  {
    id: 'HYR-2026-1042',
    createdAt: 'December 4, 2026 · 11:20 AM PKT',
    status: 'dispatched',
    courierName: 'TCS Express Logistics (Demo Tracking)',
    estimatedDelivery: 'December 8, 2026',
    customer: {
      name: 'Ayesha Siddiqui',
      phone: '0300-4128901',
      email: 'ayesha.sample@example.pk',
      city: 'Karachi',
      address: 'House 44-B, Street 6, DHA Phase 6, Karachi',
      notes: 'Please call 15 minutes before arrival.',
    },
    paymentMethod: 'cod',
    subtotal: 12800,
    shippingFee: 0,
    discountAmount: 0,
    total: 12800,
    items: [
      {
        productId: 'zyr-n-01',
        name: 'Mehar Kundan & Meenakari Choker Set',
        size: 'Adjustable Dori',
        color: 'Ruby & Emerald Gold',
        quantity: 1,
        unitPrice: 12800,
        image: STORE_IMAGES.necklaceSet,
      },
    ],
    isDemoPreviewOrder: true,
  },
  {
    id: 'HYR-2026-1089',
    createdAt: 'December 1, 2026 · 4:05 PM PKT',
    status: 'delivered',
    courierName: 'Leopards Courier Overnight (Demo Tracking)',
    estimatedDelivery: 'Delivered December 3, 2026',
    customer: {
      name: 'Mariam Mansoor',
      phone: '0321-8894510',
      email: 'mariam.sample@example.pk',
      city: 'Islamabad',
      address: 'House 12, Street 19, Sector F-7/2, Islamabad',
    },
    paymentMethod: 'cod',
    subtotal: 6300,
    shippingFee: 0,
    discountAmount: 630,
    promoCode: 'HYRAH10',
    total: 5670,
    items: [
      {
        productId: 'zyr-e-01',
        name: 'Zumurrud Emerald & Pearl Chandbali Jhumkas',
        size: 'Standard Push-Back',
        color: 'Emerald & Gold',
        quantity: 1,
        unitPrice: 3450,
        image: STORE_IMAGES.jhumkaEmerald,
      },
      {
        productId: 'zyr-a-01',
        name: 'Gulnar Crimson Zardozi & Ghungroo Paranda',
        size: 'Full Braid Length (24")',
        color: 'Bridal Crimson',
        quantity: 1,
        unitPrice: 2850,
        image: STORE_IMAGES.parandaMathaPatti,
      },
    ],
    isDemoPreviewOrder: true,
  },
];
