/**
 * Central site configuration for LEO Supermarket.
 * Replace placeholder values here when adapting this demo for a verified real-world store.
 */

export const siteConfig = {
  brandName: 'LEO Supermarket',
  shortName: 'LEO',
  businessVertical: 'Neighbourhood supermarket',
  tagline: 'Everything for the everyday, in one stop.',
  tamilAccent: 'தினசரி தேவைகள், ஒரே இடத்தில்.',
  demoNotice: 'Fictional business website demo by Legendary One.',
  logo: {
    src: '/assets/legendaryone-logo.png',
    alt: 'Legendary One emblem logo',
    creditUrl: 'https://www.legendaryone.in',
    creditName: 'Legendary One',
    creditLine: 'Designed by Legendary One — Where Innovation Meets Excellence.',
  },
  hero: {
    eyebrow: 'Neighbourhood Market · Website Demo #062',
    headline: 'Everything for the everyday, in one stop.',
    subheadline:
      'A calm, well-organised neighbourhood supermarket concept designed for families shopping for fresh produce, pantry staples, chilled dairy, and daily household care.',
    primaryCta: 'Explore departments',
    secondaryCta: 'Plan a visit',
    image: {
      src: '/assets/hero-store.jpg',
      alt: 'Bright neighbourhood supermarket interior with fresh produce crates and tidy stocked aisles',
    },
  },
  navLinks: [
    { label: 'Departments', href: '#departments' },
    { label: 'Weekly Picks', href: '#weekly-picks' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Shopping List', href: '#shopping-list' },
    { label: 'Enquiry', href: '#enquiry' },
    { label: 'Hours & FAQ', href: '#hours-faq' },
  ],
  placeholders: {
    address: '[Street Address Placeholder], [Neighbourhood / Town], Tamil Nadu [PIN]',
    phone: '[Owner Phone Placeholder — disabled in demo]',
    email: '[owner-email@example-domain.invalid]',
    hoursSummary: [
      { day: 'Monday – Saturday', time: '07:00 AM – 09:30 PM (Placeholder)' },
      { day: 'Sunday', time: '07:30 AM – 08:30 PM (Placeholder)' },
      { day: 'Festival Days', time: 'To be confirmed by store owner' },
    ],
    parkingNote: 'Illustrative note: specify two-wheeler / four-wheeler parking availability once verified.',
    enquiryNotice:
      'External phone, email, and WhatsApp actions are intentionally disabled in this static demo. Submitting the form generates a local preview only.',
  },
  privacyNote:
    'Privacy note: All interactions, shopping lists, and enquiry previews run strictly inside your browser. No personal data is transmitted, stored on a server, or shared with third parties.',
  seo: {
    productionInstructions:
      'Before public launch, remove noindex from index.html, add a verified canonical URL, and replace all placeholder address/hours/pricing values with owner-confirmed details.',
  },
} as const;

export type DepartmentId =
  | 'pantry'
  | 'produce'
  | 'dairy'
  | 'home-care'
  | 'personal-care'
  | 'seasonal';

export interface Department {
  id: DepartmentId;
  aisleCode: string;
  name: string;
  shortName: string;
  summary: string;
  examples: string[];
  accentTone: 'red' | 'mint' | 'cream';
  image: string;
  imageAlt: string;
}

export interface CatalogueItem {
  id: string;
  name: string;
  department: DepartmentId;
  unit: string;
  illustrativePriceInr: number;
  tag?: string;
  isWeeklyPick?: boolean;
  pickTileTone?: 'red' | 'mint' | 'cream';
  note: string;
}

export interface StoreAmenity {
  code: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
