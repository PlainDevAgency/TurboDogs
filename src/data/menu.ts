import {
  MainSausageItem,
  ReviewItem,
  SauceMenuItem,
  SeasoningMenuItem,
  SideMenuItem,
  ToppingMenuItem,
} from '../types/menu';

export const STORE_INFO = {
  name: 'Turbo Dogs',
  rating: 4.8,
  reviewCount: 13,
  priceRange: '₹1–400 per person',
  hoursStatus: 'Opens 4:30 PM daily',
  phone: '093535 80637',
  addressLine1: 'Shop No.2, Site.44, 11th Main NRI Layout',
  addressLine2: 'Kalkere, Bangalore 560016, Bengaluru, Karnataka 560034',
  plusCode: '2MHH+WF Bengaluru, Karnataka',
};

// STEP 1: PICK YOUR MAINS (Blue & Lime Menu Card)
export const MAIN_SAUSAGES: MainSausageItem[] = [
  {
    id: 'chicken-sausage',
    name: 'Chicken Sausage',
    price: 200,
    isFavorite: true,
    isVegan: false,
    dietary: 'non-veg',
    description: 'Char-grilled chicken sausage tucked inside our signature soft fluffy bun.',
    colorHex: '#D15B2E',
    wrapStyle: 'classic',
  },
  {
    id: 'chicken-bacon-wrapped',
    name: 'Chicken Bacon Wrapped Chicken Sausage',
    price: 260,
    isFavorite: false,
    isVegan: false,
    dietary: 'non-veg',
    description: 'Smoky chicken sausage wrapped crisp in savory chicken bacon strips.',
    colorHex: '#B63E23',
    wrapStyle: 'bacon',
  },
  {
    id: 'egg-wrapped-chicken',
    name: 'Egg Wrapped Chicken Sausage',
    price: 220,
    isFavorite: false,
    isVegan: false,
    dietary: 'non-veg',
    description: 'Juicy chicken sausage hugged inside a golden flat-top omelette wrap.',
    colorHex: '#C95A2B',
    wrapStyle: 'egg',
  },
  {
    id: 'vegan-sausage',
    name: 'Vegan Sausage',
    price: 220,
    isFavorite: true,
    isVegan: true,
    dietary: 'veg',
    description: '100% plant-based smoky sausage seared with herbs in a soft steamed bun.',
    colorHex: '#C45329',
    wrapStyle: 'vegan',
  },
];

// STEP 1: PICK YOUR SIDES (Blue & Lime Menu Card)
export const SIDE_ITEMS: SideMenuItem[] = [
  {
    id: 'side-chicken-nuggets',
    name: 'Chicken Nuggets',
    pieceCount: '6 ps',
    price: 220,
    isFavorite: false,
    isVegan: false,
    dietary: 'non-veg',
  },
  {
    id: 'side-chicken-popcorn',
    name: 'Chicken Popcorn',
    pieceCount: '8 ps',
    price: 220,
    isFavorite: true,
    isVegan: false,
    dietary: 'non-veg',
  },
  {
    id: 'side-cheesy-corn-triangle',
    name: 'Cheesy Corn Triangle',
    pieceCount: '6 ps',
    price: 130,
    isFavorite: false,
    isVegan: false,
    dietary: 'veg',
  },
  {
    id: 'side-cheesy-pizza-sticks',
    name: 'Cheesy Pizza Sticks',
    pieceCount: '6 ps',
    price: 170,
    isFavorite: false,
    isVegan: false,
    dietary: 'veg',
  },
  {
    id: 'side-vegan-meat-nuggets',
    name: 'Vegan Meat Nuggets',
    pieceCount: '3 ps',
    price: 170,
    isFavorite: true,
    isVegan: true,
    dietary: 'veg',
  },
  {
    id: 'side-potato-wedges',
    name: 'Potato Wedges',
    pieceCount: '8 ps',
    price: 170,
    isFavorite: false,
    isVegan: true,
    dietary: 'veg',
  },
  {
    id: 'side-potato-fingers',
    name: 'Potato Fingers',
    price: 120,
    isFavorite: false,
    isVegan: true,
    dietary: 'veg',
  },
  {
    id: 'side-nachos',
    name: 'Nachos',
    price: 120,
    isFavorite: true,
    isVegan: true,
    dietary: 'veg',
  },
];

// STEP 2: PICK YOUR SAUCES (ANY 2) (Hot Pink Menu Card)
export const INCLUDED_SAUCE_LIMIT = 2;

export const SAUCE_ITEMS: SauceMenuItem[] = [
  { id: 'ketchup', name: 'Ketchup', isVegan: true, colorHex: '#DC2626' },
  { id: 'mustard', name: 'Mustard', isVegan: true, colorHex: '#EAB308' },
  { id: 'garlic-mayo', name: 'Garlic Mayo', isFavorite: true, isVegan: false, colorHex: '#FEF3C7' },
  { id: 'harissa', name: 'Harissa', isVegan: true, colorHex: '#B91C1C' },
  { id: 'southwest', name: 'Southwest', isVegan: false, colorHex: '#EA580C' },
  { id: 'bbq', name: 'BBQ', isVegan: true, colorHex: '#7C2D12' },
  { id: 'cheese', name: 'Cheese', isVegan: false, colorHex: '#FACC15' },
  { id: 'cheese-jalapeno', name: 'Cheese & Jalapeño', isFavorite: true, isVegan: false, colorHex: '#84CC16' },
  { id: 'thousand-island', name: 'Thousand Island Dressing', isVegan: false, colorHex: '#FB7185' },
  { id: 'peri-peri-mayo', name: 'Peri-Peri Mayo', isVegan: false, colorHex: '#F97316' },
  { id: 'honey-mustard', name: 'Honey Mustard', isVegan: false, colorHex: '#F59E0B' },
  { id: 'pizza-sauce', name: 'Pizza Sauce', isVegan: true, colorHex: '#EF4444' },
];

// STEP 3: PICK YOUR TOPPINGS & SEASONING (Electric Lime Menu Card)
export const TOPPING_ITEMS: ToppingMenuItem[] = [
  {
    id: 'chopped-onions',
    name: 'Chopped Onions',
    price: 20,
    isVegan: true,
    dietary: 'veg',
    colorHex: '#E2E8F0',
  },
  {
    id: 'fried-onion',
    name: 'Fried Onion',
    price: 15,
    isFavorite: true,
    isVegan: true,
    dietary: 'veg',
    colorHex: '#B45309',
  },
  {
    id: 'chopped-jalapeno',
    name: 'Chopped Jalapeño',
    price: 20,
    isVegan: true,
    dietary: 'veg',
    colorHex: '#16A34A',
  },
  {
    id: 'scrambled-egg',
    name: 'Scrambled Egg',
    price: 25,
    isVegan: false,
    dietary: 'non-veg',
    colorHex: '#FDE047',
  },
  {
    id: 'boiled-egg',
    name: 'Boiled Egg',
    price: 20,
    isVegan: false,
    dietary: 'non-veg',
    colorHex: '#FEF9C3',
  },
  {
    id: 'roasted-garlic',
    name: 'Roasted Garlic',
    price: 20,
    isFavorite: true,
    isVegan: true,
    dietary: 'veg',
    colorHex: '#FDE68A',
  },
  {
    id: 'chopped-gherkins',
    name: 'Chopped Gherkins',
    price: 25,
    isVegan: true,
    dietary: 'veg',
    colorHex: '#15803D',
  },
];

export const SEASONING_ITEMS: SeasoningMenuItem[] = [
  {
    id: 'jamaican-jerk',
    name: 'Jamaican Jerk',
    price: 25,
    isVegan: true,
    colorHex: '#EA580C',
  },
  {
    id: 'cajun',
    name: 'Cajun',
    price: 25,
    isVegan: true,
    colorHex: '#DC2626',
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-nandhika',
    author: 'Nandhika',
    meta: '9 reviews · 6 days ago',
    rating: 5,
    quote:
      'Crazy hot dogs here, hellah crazy dude here that owns the place, the dogs are as cool as him, anyway luved the dogsssss yummm and affordable.',
    highlightTag: 'Yumm & Affordable',
  },
  {
    id: 'rev-subhika',
    author: 'Subhika Sri',
    meta: '8 reviews · 4 photos · 6 days ago',
    rating: 5,
    quote:
      'The hotdogs with bacon was bombbbb. I just loved the sauces on it, you get to choose your own sauces there!!! It is a must try.',
    highlightTag: 'Bacon & Custom Sauces',
  },
  {
    id: 'rev-bharath',
    author: 'Bharath Raj M',
    meta: '3 reviews · 6 days ago',
    rating: 5,
    quote:
      'Really good, tangy tasting hotdogs in which you can choose your toppings and sauces. The buns are fluffy and soft.',
    highlightTag: 'Fluffy Buns & Toppings',
  },
];

export const RATING_DISTRIBUTION = [
  { stars: 5, count: 11 },
  { stars: 4, count: 1 },
  { stars: 3, count: 1 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
];
