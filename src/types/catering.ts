export type PackageId = 'A' | 'B' | 'C';

export type MainViandCategory = 'beef' | 'pork' | 'chicken' | 'seafood' | 'vegetables';

export type MenuTabId =
  | MainViandCategory
  | 'pasta'
  | 'dessert'
  | 'drinks'
  | 'sides'
  | 'appetizers';

export type SlotBucket =
  | 'main'
  | 'pasta'
  | 'soup'
  | 'fingerFood'
  | 'dessert'
  | 'drink'
  | 'side';

export interface DishItem {
  id: string;
  name: string;
  subtitle: string;
  category: MenuTabId;
  bucket: SlotBucket;
  ingredients: string[];
  accentColor: string;
  garnishColor: string;
  sauceColor: string;
  isSignature?: boolean;
  photoViews: [string, string, string];
  plateIcon: 'roast' | 'braise' | 'skewers' | 'seafood' | 'greens' | 'pasta' | 'dessert' | 'drink' | 'soup' | 'canape' | 'side';
}

export interface PackageSpec {
  id: PackageId;
  label: string;
  pax: number;
  price: number;
  featured?: boolean;
  tagline: string;
  limits: {
    main: number;
    pasta: number;
    soup: number;
    fingerFood: number;
    dessert: number;
    drink: number;
    side: number;
  };
  extraGuestRate: number;
  inclusions: string[];
}

export interface ColorShade {
  id: string;
  name: string;
  hex: string;
  textOnColor: 'light' | 'dark';
}

export interface ColorFamily {
  id: string;
  name: string;
  shades: ColorShade[];
}

export interface CenterpieceOption {
  id: string;
  name: string;
  description: string;
  fee: number;
  styleTag: string;
}

export interface BackdropAddon {
  id: string;
  label: string;
  fee: number;
}

export interface StylingConfig {
  guestCount: number;
  tiffanyChairs: boolean;
  motifColorId: string;
  centerpieceId: string;
  backdropAddonIds: string[];
  customBackdropText: string;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  email: string;
  eventDate: string;
  eventType: string;
  paymentMethod: 'Bank Transfer / Check' | 'Credit Card' | 'E-Wallet / GCash';
  allergies: string[];
  ingredientsToAvoid: string;
}

export interface TastingScheduleData {
  date: string;
  timeSlot: string;
  selectedDishIds: string[];
  guestCount: number;
}

export interface SavedBookingRecord {
  referenceCode: string;
  createdAt: string;
  packageId: PackageId;
  selectedDishIds: string[];
  styling: StylingConfig;
  checkout: CheckoutFormData;
  tasting: TastingScheduleData;
  totalAmount: number;
}

export interface PortfolioEvent {
  id: string;
  category: 'Weddings' | 'Galas' | 'Debuts' | 'Corporate';
  title: string;
  venue: string;
  guests: number;
  year: string;
  motif: string;
  summary: string;
  highlights: string[];
  accentHex: string;
}

export interface ClientReview {
  id: string;
  rating: number;
  headline: string;
  client: string;
  eventType: string;
  quote: string;
  accentHex: string;
  avatarUrl: string;
  reviewPhotoUrl: string;
  reviewPhotoAlt: string;
}

