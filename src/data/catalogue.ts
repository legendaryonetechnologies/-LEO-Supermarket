import type { CatalogueItem, Department, FaqItem, StoreAmenity } from '../config/siteConfig';

export const DEPARTMENTS: Department[] = [
  {
    id: 'produce',
    aisleCode: 'A1',
    name: 'Fresh Produce',
    shortName: 'Produce',
    summary:
      'Everyday vegetables, leafy greens, onions, potatoes, and seasonal fruits displayed at eye level in breathable crates.',
    examples: ['Country tomatoes', 'Fresh spinach & greens', 'Small onions (chinna vengayam)', 'Ripe bananas'],
    accentTone: 'mint',
    image: '/assets/dept-produce.jpg',
    imageAlt: 'Fresh tomatoes, spinach, onions, lemons, and bananas neatly arranged in wooden crates',
  },
  {
    id: 'pantry',
    aisleCode: 'A2',
    name: 'Pantry Essentials',
    shortName: 'Pantry',
    summary:
      'Daily kitchen foundations organised cleanly by weight—rice varieties, dals, flours, cold-pressed oils, and whole spices.',
    examples: ['Daily-use boiled rice', 'Toor & moong dal', 'Whole wheat atta', 'Cooking oils & spices'],
    accentTone: 'red',
    image: '/assets/dept-pantry.jpg',
    imageAlt: 'Minimal unbranded jars of rice, lentils, spices, and paper staple bags on cream shelves',
  },
  {
    id: 'dairy',
    aisleCode: 'A3',
    name: 'Dairy and Chilled',
    shortName: 'Dairy',
    summary:
      'Temperature-controlled bay carrying everyday milk, fresh curd, butter, paneer, batter packs, and farm eggs.',
    examples: ['Daily milk pouches & bottles', 'Fresh thick curd', 'Salted butter & ghee', 'Idli/dosa batter packs'],
    accentTone: 'mint',
    image: '/assets/dept-dairy.jpg',
    imageAlt: 'Spotless chilled dairy shelf with unbranded glass milk bottles, yogurt tubs, butter, and eggs',
  },
  {
    id: 'home-care',
    aisleCode: 'A4',
    name: 'Home Care',
    shortName: 'Home Care',
    summary:
      'Practical dishwash liquids, laundry detergents, floor cleaners, brushes, and kitchen paper rolls in family refill sizes.',
    examples: ['Dishwash gel & bars', 'Laundry liquid refills', 'Surface cleaner', 'Food-grade storage wraps'],
    accentTone: 'cream',
    image: '/assets/dept-care.jpg',
    imageAlt: 'Tidy supermarket shelf showing minimalist household care bottles, cotton towels, and soap bars',
  },
  {
    id: 'personal-care',
    aisleCode: 'A5',
    name: 'Personal Care',
    shortName: 'Personal Care',
    summary:
      'Gentle everyday hygiene essentials grouped clearly for adults and children—soaps, oral care, hair care, and tissues.',
    examples: ['Bathing soap packs', 'Toothpaste & soft brushes', 'Daily hair care bottles', 'Handwash refills'],
    accentTone: 'red',
    image: '/assets/dept-care.jpg',
    imageAlt: 'Minimalist unbranded personal care soaps and bottles lined neatly on a clean shelf',
  },
  {
    id: 'seasonal',
    aisleCode: 'A6',
    name: 'Seasonal Packs',
    shortName: 'Seasonal',
    summary:
      'Illustrative family combo bundles curated for monthly kitchen restocking, festival preparations, or school tiffin weeks.',
    examples: ['Monthly staple bundle', 'Morning breakfast kit', 'Cleaning refill pack', 'Festival kitchen basket'],
    accentTone: 'cream',
    image: '/assets/dept-pantry.jpg',
    imageAlt: 'Curated woven basket style seasonal grocery staples in generic packaging',
  },
];

export const CATALOGUE_ITEMS: CatalogueItem[] = [
  // Pantry
  {
    id: 'pan-rice-5',
    name: 'Everyday Ponni Rice (Generic)',
    department: 'pantry',
    unit: '5 kg bag',
    illustrativePriceInr: 340,
    tag: 'Demo Value',
    isWeeklyPick: true,
    pickTileTone: 'red',
    note: 'Illustrative household staple pack size.',
  },
  {
    id: 'pan-toor-1',
    name: 'Split Toor Dal',
    department: 'pantry',
    unit: '1 kg pack',
    illustrativePriceInr: 165,
    note: 'Unbranded kitchen jar/pouch example.',
  },
  {
    id: 'pan-atta-5',
    name: 'Whole Wheat Atta',
    department: 'pantry',
    unit: '5 kg pack',
    illustrativePriceInr: 255,
    note: 'Daily chapati flour illustrative entry.',
  },
  {
    id: 'pan-oil-1',
    name: 'Refined Sunflower Oil',
    department: 'pantry',
    unit: '1 L pouch',
    illustrativePriceInr: 142,
    tag: 'Demo Pick',
    isWeeklyPick: true,
    pickTileTone: 'cream',
    note: 'Generic cooking oil illustrative example.',
  },
  {
    id: 'pan-sugar-1',
    name: 'Fine Crystal Sugar',
    department: 'pantry',
    unit: '1 kg pack',
    illustrativePriceInr: 48,
    note: 'Everyday tea & pantry sugar pack.',
  },
  {
    id: 'pan-tea-250',
    name: 'Assorted Leaf Tea',
    department: 'pantry',
    unit: '250 g pouch',
    illustrativePriceInr: 120,
    note: 'Daily household beverage demo item.',
  },

  // Produce
  {
    id: 'pro-tomato-1',
    name: 'Fresh Country Tomatoes',
    department: 'produce',
    unit: '1 kg',
    illustrativePriceInr: 38,
    tag: 'Fresh Demo',
    isWeeklyPick: true,
    pickTileTone: 'mint',
    note: 'Illustrative daily produce rate; varies by season.',
  },
  {
    id: 'pro-onion-1',
    name: 'Big Red Onions',
    department: 'produce',
    unit: '1 kg',
    illustrativePriceInr: 42,
    note: 'Loose weighing counter example.',
  },
  {
    id: 'pro-potato-1',
    name: 'Everyday Potatoes',
    department: 'produce',
    unit: '1 kg',
    illustrativePriceInr: 36,
    note: 'Washed everyday cooking potatoes.',
  },
  {
    id: 'pro-greens-1',
    name: 'Fresh Spinach Bunch',
    department: 'produce',
    unit: '1 bunch',
    illustrativePriceInr: 22,
    note: 'Morning produce display demo entry.',
  },
  {
    id: 'pro-banana-6',
    name: 'Ripe Robusta Bananas',
    department: 'produce',
    unit: '6 pcs',
    illustrativePriceInr: 45,
    note: 'Illustrative fruit basket example.',
  },
  {
    id: 'pro-lemon-4',
    name: 'Fresh Yellow Lemons',
    department: 'produce',
    unit: '4 pcs',
    illustrativePriceInr: 20,
    note: 'Kitchen staple produce item.',
  },

  // Dairy & Chilled
  {
    id: 'dai-milk-1',
    name: 'Toned Fresh Milk',
    department: 'dairy',
    unit: '1 L bottle',
    illustrativePriceInr: 58,
    tag: 'Chilled Pick',
    isWeeklyPick: true,
    pickTileTone: 'mint',
    note: 'Illustrative chilled bay milk pack.',
  },
  {
    id: 'dai-curd-400',
    name: 'Thick Plain Curd',
    department: 'dairy',
    unit: '400 g tub',
    illustrativePriceInr: 40,
    note: 'Refrigerated family dairy example.',
  },
  {
    id: 'dai-batter-1',
    name: 'Idli & Dosa Batter',
    department: 'dairy',
    unit: '1 kg pouch',
    illustrativePriceInr: 72,
    note: 'Ready-to-cook chilled demo entry.',
  },
  {
    id: 'dai-eggs-6',
    name: 'Farm Eggs Carton',
    department: 'dairy',
    unit: '6 pcs',
    illustrativePriceInr: 46,
    note: 'Illustrative neutral carton pack.',
  },
  {
    id: 'dai-butter-100',
    name: 'Table Butter Block',
    department: 'dairy',
    unit: '100 g pack',
    illustrativePriceInr: 56,
    note: 'Parchment-wrapped chilled dairy demo item.',
  },

  // Home Care
  {
    id: 'hom-dish-500',
    name: 'Lemon Dishwash Liquid',
    department: 'home-care',
    unit: '500 ml bottle',
    illustrativePriceInr: 105,
    note: 'Generic kitchen cleaning refill example.',
  },
  {
    id: 'hom-laundry-1',
    name: 'Laundry Wash Liquid',
    department: 'home-care',
    unit: '1 L pouch',
    illustrativePriceInr: 190,
    tag: 'Refill Tile',
    isWeeklyPick: true,
    pickTileTone: 'cream',
    note: 'Illustrative family refill pack.',
  },
  {
    id: 'hom-floor-1',
    name: 'Citrus Floor Cleaner',
    department: 'home-care',
    unit: '1 L bottle',
    illustrativePriceInr: 125,
    note: 'Household aisle demo example.',
  },
  {
    id: 'hom-towel-2',
    name: 'Kitchen Roll Towels',
    department: 'home-care',
    unit: '2-roll pack',
    illustrativePriceInr: 95,
    note: 'Everyday paper towel entry.',
  },

  // Personal Care
  {
    id: 'per-soap-4',
    name: 'Mild Bathing Soap Pack',
    department: 'personal-care',
    unit: '4 × 100 g',
    illustrativePriceInr: 148,
    note: 'Illustrative family multipack.',
  },
  {
    id: 'per-paste-150',
    name: 'Mint Toothpaste',
    department: 'personal-care',
    unit: '150 g tube',
    illustrativePriceInr: 92,
    note: 'Everyday oral care demo entry.',
  },
  {
    id: 'per-handwash-750',
    name: 'Gentle Handwash Refill',
    department: 'personal-care',
    unit: '750 ml pouch',
    illustrativePriceInr: 110,
    note: 'Generic pump refill example.',
  },

  // Seasonal Packs
  {
    id: 'sea-family-pack',
    name: 'Monthly Kitchen Starter Pack',
    department: 'seasonal',
    unit: 'Curated demo bundle',
    illustrativePriceInr: 890,
    tag: 'Bundle Demo',
    isWeeklyPick: true,
    pickTileTone: 'red',
    note: 'Illustrative bundle concept: rice, dal, oil, sugar & tea.',
  },
  {
    id: 'sea-breakfast-kit',
    name: 'Weekday Breakfast Basket',
    department: 'seasonal',
    unit: 'Curated demo bundle',
    illustrativePriceInr: 320,
    note: 'Illustrative pack idea for quick family mornings.',
  },
  {
    id: 'sea-home-refill',
    name: 'Home Care Refill Combo',
    department: 'seasonal',
    unit: '3-item demo set',
    illustrativePriceInr: 395,
    note: 'Dishwash, laundry, and floor cleaner demo combo.',
  },
];

export const STORE_AMENITIES: StoreAmenity[] = [
  {
    code: '01',
    title: 'Wide, stroller-friendly aisles',
    description:
      'Designed conceptually with clear walking lanes so families with trolleys or elders can browse comfortably.',
  },
  {
    code: '02',
    title: 'Clear A1–A6 aisle signage',
    description:
      'High-contrast department boards planned to help shoppers locate staples quickly without wandering.',
  },
  {
    code: '03',
    title: 'Produce weighing station',
    description:
      'Dedicated open counter area for checking loose vegetables and fruits before heading to checkout.',
  },
  {
    code: '04',
    title: 'Chilled dairy bay',
    description:
      'Separate temperature-controlled display section keeping milk, curd, batter, and butter neatly organised.',
  },
  {
    code: '05',
    title: 'Bulk & monthly list desk',
    description:
      'A calm space to share recurring household grocery lists or enquire about seasonal family packs in advance.',
  },
  {
    code: '06',
    title: 'Quick-basket exit flow',
    description:
      'Planned express lane for neighbours stopping in for two or three everyday essentials.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-demo',
    question: 'Is this a real online supermarket where I can place an order?',
    answer:
      'No. This is a fictional business website demo created by Legendary One to showcase a neighbourhood supermarket landing page. All product names, prices, and packs are illustrative examples—there is no shopping cart checkout, payment, or live inventory sync.',
  },
  {
    id: 'faq-list',
    question: 'How does the local Shopping-List Builder work?',
    answer:
      'You can search, filter by department, and add illustrative items to a temporary list stored strictly in your browser session. You can adjust quantities, view an approximate demo estimate, copy the list to your clipboard, or send it into the local Visit / Bulk Enquiry preview below.',
  },
  {
    id: 'faq-enquiry',
    question: 'What happens when I submit the Visit or Bulk Enquiry form?',
    answer:
      'Nothing is sent over the internet. Submitting generates a clean local preview summary right on the page so you can verify what a real enquiry message would contain—such as your name, preferred contact method, department interest, and optional shopping list.',
  },
  {
    id: 'faq-prices',
    question: 'Are the displayed prices and weekly picks accurate for a real store?',
    answer:
      'All Rupee amounts shown here are fictional demo figures meant only to demonstrate layout, bundle formatting, and list estimation. A real store owner must replace these with verified daily rates, pack weights, and stock details before publishing.',
  },
  {
    id: 'faq-owner',
    question: 'How can a store owner customise this website later?',
    answer:
      'All brand text, logo paths, placeholder hours, department descriptions, and catalogue items live in typed configuration files inside src/config/ and src/data/. Once ready for production, a developer can also connect the enquiry form to an authorised email or messaging service and enable search indexing.',
  },
];
