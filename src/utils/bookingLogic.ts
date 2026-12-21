import { MENU_DISHES } from '../data/menuData';
import { BACKDROP_ADDONS, CENTERPIECE_OPTIONS } from '../data/stylingData';
import {
  CheckoutFormData,
  DishItem,
  PackageId,
  PackageSpec,
  SavedBookingRecord,
  SlotBucket,
  StylingConfig,
  TastingScheduleData,
} from '../types/catering';

export const PACKAGES: Record<PackageId, PackageSpec> = {
  A: {
    id: 'A',
    label: 'Package A',
    pax: 100,
    price: 99000,
    tagline: 'Intimate Classic Banquet',
    limits: {
      main: 3,
      pasta: 1,
      soup: 1,
      fingerFood: 0,
      dessert: 1,
      drink: 1,
      side: 1,
    },
    extraGuestRate: 950,
    inclusions: [
      '3 Main Courses (all viands combined)',
      'Unlimited Steamed White Rice',
      '1 Pasta Selection',
      '1 Appetizer (Soup)',
      '1 Fine Dessert',
      '1 Drink & 1 Side Dish',
    ],
  },
  B: {
    id: 'B',
    label: 'Package B',
    pax: 150,
    price: 149000,
    featured: true,
    tagline: 'Most Requested Grand Celebration',
    limits: {
      main: 5,
      pasta: 2,
      soup: 1,
      fingerFood: 1,
      dessert: 2,
      drink: 1,
      side: 1,
    },
    extraGuestRate: 950,
    inclusions: [
      '5 Main Courses (all viands combined)',
      'Unlimited Steamed White Rice',
      '2 Pasta Selections',
      '1 Soup & 1 Finger Food (Canapé)',
      '2 Fine Desserts',
      '1 Drink & 1 Side Dish',
    ],
  },
  C: {
    id: 'C',
    label: 'Package C',
    pax: 200,
    price: 199000,
    tagline: 'Imperial Royal Banquet',
    limits: {
      main: 7,
      pasta: 3,
      soup: 1,
      fingerFood: 1,
      dessert: 3,
      drink: 2,
      side: 2,
    },
    extraGuestRate: 950,
    inclusions: [
      '7 Main Courses (all viands combined)',
      'Unlimited Steamed White Rice',
      '3 Pasta Selections',
      '1 Soup & 1 Finger Food (Canapé)',
      '3 Fine Desserts',
      '2 Drinks & 2 Side Dishes',
    ],
  },
};

export const PACKAGE_LIST: PackageSpec[] = [PACKAGES.A, PACKAGES.B, PACKAGES.C];

export const TIFFANY_CHAIR_FEE_PER_GUEST = 85;
export const STORAGE_KEY = 'cuisine_stellaire_bookings_v1';

export function formatPeso(amount: number): string {
  return `₱${Math.round(amount).toLocaleString('en-PH')}`;
}

export function getDishById(id: string, dishes: DishItem[] = MENU_DISHES): DishItem | undefined {
  return dishes.find((d) => d.id === id);
}

export interface BucketCounts {
  main: number;
  pasta: number;
  soup: number;
  fingerFood: number;
  dessert: number;
  drink: number;
  side: number;
}

export function countSelectionsByBucket(
  selectedIds: string[],
  dishes: DishItem[] = MENU_DISHES
): BucketCounts {
  const counts: BucketCounts = {
    main: 0,
    pasta: 0,
    soup: 0,
    fingerFood: 0,
    dessert: 0,
    drink: 0,
    side: 0,
  };
  const seen = new Set<string>();
  for (const id of selectedIds) {
    if (seen.has(id)) continue;
    seen.add(id);
    const dish = dishes.find((d) => d.id === id);
    if (dish) {
      counts[dish.bucket] += 1;
    }
  }
  return counts;
}

export function getBucketDisplayName(bucket: SlotBucket): string {
  switch (bucket) {
    case 'main':
      return 'main course';
    case 'pasta':
      return 'pasta';
    case 'soup':
      return 'soup';
    case 'fingerFood':
      return 'finger food';
    case 'dessert':
      return 'dessert';
    case 'drink':
      return 'drink';
    case 'side':
      return 'side dish';
  }
}

export interface ToggleResult {
  nextSelectedIds: string[];
  changed: boolean;
  reason?: string;
}

/**
 * Toggles a dish selection while strictly enforcing the active package limits.
 * Crucially, Beef, Pork, Chicken, Seafood, and Vegetables ALL share the single
 * combined `limits.main` quota (3 for A, 5 for B, 7 for C).
 */
export function toggleDishSelection(
  selectedIds: string[],
  dish: DishItem,
  packageId: PackageId,
  dishes: DishItem[] = MENU_DISHES
): ToggleResult {
  if (selectedIds.includes(dish.id)) {
    return {
      nextSelectedIds: selectedIds.filter((id) => id !== dish.id),
      changed: true,
    };
  }

  const pkg = PACKAGES[packageId];
  const limit = pkg.limits[dish.bucket];

  if (limit === 0) {
    return {
      nextSelectedIds: selectedIds,
      changed: false,
      reason: `${pkg.label} does not include ${getBucketDisplayName(dish.bucket)} selections. Upgrade to Package B or C to add canapés.`,
    };
  }

  const counts = countSelectionsByBucket(selectedIds, dishes);
  if (counts[dish.bucket] >= limit) {
    const label =
      dish.bucket === 'main'
        ? `combined main course limit (${limit}/${limit} across Beef, Pork, Chicken, Seafood & Vegetables)`
        : `${getBucketDisplayName(dish.bucket)} limit (${limit}/${limit})`;
    return {
      nextSelectedIds: selectedIds,
      changed: false,
      reason: `${pkg.label} ${label} reached. Remove one selection to pick ${dish.name}.`,
    };
  }

  return {
    nextSelectedIds: [...selectedIds, dish.id],
    changed: true,
  };
}

/**
 * When switching packages (e.g., from Package C down to A), trim any selections
 * that exceed the new package's limits while preserving the user's earliest choices.
 */
export function trimSelectionsForPackage(
  selectedIds: string[],
  packageId: PackageId,
  dishes: DishItem[] = MENU_DISHES
): string[] {
  const pkg = PACKAGES[packageId];
  const kept: string[] = [];
  const counts: BucketCounts = {
    main: 0,
    pasta: 0,
    soup: 0,
    fingerFood: 0,
    dessert: 0,
    drink: 0,
    side: 0,
  };
  const seen = new Set<string>();

  for (const id of selectedIds) {
    if (seen.has(id)) continue;
    const dish = dishes.find((d) => d.id === id);
    if (!dish) continue;
    seen.add(id);
    if (counts[dish.bucket] < pkg.limits[dish.bucket]) {
      counts[dish.bucket] += 1;
      kept.push(id);
    }
  }
  return kept;
}

export interface PriceBreakdown {
  basePackagePrice: number;
  basePax: number;
  guestCount: number;
  extraGuests: number;
  extraGuestFee: number;
  tiffanyChairsFee: number;
  centerpieceFee: number;
  backdropFee: number;
  totalAmount: number;
}

export function calculatePriceBreakdown(
  packageId: PackageId,
  styling: StylingConfig
): PriceBreakdown {
  const pkg = PACKAGES[packageId];
  const extraGuests = Math.max(0, styling.guestCount - pkg.pax);
  const extraGuestFee = extraGuests * pkg.extraGuestRate;
  const tiffanyChairsFee = styling.tiffanyChairs
    ? styling.guestCount * TIFFANY_CHAIR_FEE_PER_GUEST
    : 0;
  const centerpiece = CENTERPIECE_OPTIONS.find((c) => c.id === styling.centerpieceId);
  const centerpieceFee = centerpiece ? centerpiece.fee : 0;
  const backdropFee = styling.backdropAddonIds.reduce((sum, id) => {
    const found = BACKDROP_ADDONS.find((b) => b.id === id);
    return sum + (found ? found.fee : 0);
  }, 0);

  return {
    basePackagePrice: pkg.price,
    basePax: pkg.pax,
    guestCount: styling.guestCount,
    extraGuests,
    extraGuestFee,
    tiffanyChairsFee,
    centerpieceFee,
    backdropFee,
    totalAmount: pkg.price + extraGuestFee + tiffanyChairsFee + centerpieceFee + backdropFee,
  };
}

export function validateCheckoutForm(form: CheckoutFormData): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.fullName.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  const phoneDigits = form.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7) {
    errors.phone = 'Please enter a valid contact number.';
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.eventDate) {
    errors.eventDate = 'Please select your preferred event date.';
  }
  if (!form.eventType) {
    errors.eventType = 'Please choose an event type.';
  }
  if (!form.paymentMethod) {
    errors.paymentMethod = 'Please choose a payment method.';
  }
  return errors;
}

export function validateTastingForm(tasting: TastingScheduleData): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!tasting.date) {
    errors.date = 'Please select a tasting date on the calendar.';
  }
  if (!tasting.timeSlot) {
    errors.timeSlot = 'Please pick a tasting time slot.';
  }
  if (tasting.selectedDishIds.length === 0) {
    errors.selectedDishIds = 'Select at least 1 dish to sample (up to 4).';
  }
  if (tasting.selectedDishIds.length > 4) {
    errors.selectedDishIds = 'You may sample up to 4 dishes per tasting.';
  }
  if (tasting.guestCount < 1 || tasting.guestCount > 4) {
    errors.guestCount = 'Tasting party must be between 1 and 4 guests.';
  }
  return errors;
}

export function generateBookingReference(packageId: PackageId, timestamp: number = Date.now()): string {
  const suffix = String(timestamp).slice(-5);
  return `CS-1975-${packageId}${suffix}`;
}

export function getCalendarDays(year: number, monthIndex: number): (number | null)[] {
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  return cells;
}

export function formatIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function loadSavedBookings(): SavedBookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookingRecord(record: SavedBookingRecord): SavedBookingRecord[] {
  const existing = loadSavedBookings();
  const next = [record, ...existing].slice(0, 10);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  return next;
}

export function calculateAverageReviewRating(ratings: number[]): number {
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((acc, r) => acc + r, 0);
  return Math.round((sum / ratings.length) * 10) / 10;
}
