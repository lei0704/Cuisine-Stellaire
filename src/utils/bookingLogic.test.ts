import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_DISHES } from '../data/menuData';
import {
  PACKAGES,
  calculateAverageReviewRating,
  calculatePriceBreakdown,
  countSelectionsByBucket,
  formatPeso,
  getCalendarDays,
  toggleDishSelection,
  trimSelectionsForPackage,
  validateCheckoutForm,
  validateTastingForm,
} from './bookingLogic';

const byId = (id: string) => {
  const found = MENU_DISHES.find((d) => d.id === id);
  assert.ok(found, `Expected dish ${id} to exist`);
  return found;
};

test('Package A, B, and C exact specs match requirements', () => {
  assert.equal(PACKAGES.A.pax, 100);
  assert.equal(PACKAGES.A.price, 99000);
  assert.equal(PACKAGES.A.limits.main, 3);
  assert.equal(PACKAGES.A.limits.pasta, 1);
  assert.equal(PACKAGES.A.limits.soup, 1);
  assert.equal(PACKAGES.A.limits.fingerFood, 0);
  assert.equal(PACKAGES.A.limits.dessert, 1);
  assert.equal(PACKAGES.A.limits.drink, 1);
  assert.equal(PACKAGES.A.limits.side, 1);

  assert.equal(PACKAGES.B.pax, 150);
  assert.equal(PACKAGES.B.price, 149000);
  assert.equal(PACKAGES.B.limits.main, 5);
  assert.equal(PACKAGES.B.limits.pasta, 2);
  assert.equal(PACKAGES.B.limits.soup, 1);
  assert.equal(PACKAGES.B.limits.fingerFood, 1);
  assert.equal(PACKAGES.B.limits.dessert, 2);
  assert.equal(PACKAGES.B.limits.drink, 1);
  assert.equal(PACKAGES.B.limits.side, 1);

  assert.equal(PACKAGES.C.pax, 200);
  assert.equal(PACKAGES.C.price, 199000);
  assert.equal(PACKAGES.C.limits.main, 7);
  assert.equal(PACKAGES.C.limits.pasta, 3);
  assert.equal(PACKAGES.C.limits.soup, 1);
  assert.equal(PACKAGES.C.limits.fingerFood, 1);
  assert.equal(PACKAGES.C.limits.dessert, 3);
  assert.equal(PACKAGES.C.limits.drink, 2);
  assert.equal(PACKAGES.C.limits.side, 2);
});

test('Combined main course limit enforces SINGLE total across Beef, Pork, Chicken, Seafood, and Vegetables', () => {
  let ids: string[] = [];

  // Package A allows 3 combined mains across all viand categories
  let res = toggleDishSelection(ids, byId('beef-kare-kare'), 'A');
  assert.equal(res.changed, true);
  ids = res.nextSelectedIds;

  res = toggleDishSelection(ids, byId('pork-adobo'), 'A');
  assert.equal(res.changed, true);
  ids = res.nextSelectedIds;

  res = toggleDishSelection(ids, byId('buttered-shrimp'), 'A');
  assert.equal(res.changed, true);
  ids = res.nextSelectedIds;

  // 4th main from Chicken MUST be blocked
  const blockedChicken = toggleDishSelection(ids, byId('chicken-cordon-bleu'), 'A');
  assert.equal(blockedChicken.changed, false);
  assert.match(blockedChicken.reason ?? '', /combined main course limit/i);
  assert.equal(countSelectionsByBucket(blockedChicken.nextSelectedIds).main, 3);

  // 4th main from Vegetables MUST also be blocked
  const blockedVeg = toggleDishSelection(ids, byId('chopsuey'), 'A');
  assert.equal(blockedVeg.changed, false);
  assert.equal(countSelectionsByBucket(blockedVeg.nextSelectedIds).main, 3);

  // Deselecting Pork opens 1 slot for Chicken
  res = toggleDishSelection(ids, byId('pork-adobo'), 'A');
  assert.equal(res.changed, true);
  ids = res.nextSelectedIds;
  assert.equal(countSelectionsByBucket(ids).main, 2);

  res = toggleDishSelection(ids, byId('chicken-cordon-bleu'), 'A');
  assert.equal(res.changed, true);
  ids = res.nextSelectedIds;
  assert.equal(countSelectionsByBucket(ids).main, 3);

  // Package A does NOT allow finger food
  const blockedFinger = toggleDishSelection(ids, byId('bread-dip-board'), 'A');
  assert.equal(blockedFinger.changed, false);
  assert.match(blockedFinger.reason ?? '', /does not include finger food/i);

  // Switching to Package B unlocks 5 combined mains + 1 finger food
  const bFinger = toggleDishSelection(ids, byId('bread-dip-board'), 'B');
  assert.equal(bFinger.changed, true);
  ids = bFinger.nextSelectedIds;

  ids = toggleDishSelection(ids, byId('chopsuey'), 'B').nextSelectedIds;
  ids = toggleDishSelection(ids, byId('beef-morcon'), 'B').nextSelectedIds;
  assert.equal(countSelectionsByBucket(ids).main, 5);
  assert.equal(toggleDishSelection(ids, byId('fried-chicken'), 'B').changed, false);
});

test('trimSelectionsForPackage trims excess items when downgrading from C to A', () => {
  const cIds = [
    'beef-kare-kare',
    'beef-morcon',
    'pork-spareribs',
    'chicken-cordon-bleu',
    'buttered-shrimp',
    'salmon-champagne-beurre',
    'ratatouille-tart',
    'bread-dip-board',
    'crab-corn-soup',
    'tuna-carbonara',
    'baked-mac',
    'pesto',
  ];
  const trimmed = trimSelectionsForPackage(cIds, 'A');
  const counts = countSelectionsByBucket(trimmed);
  assert.equal(counts.main, 3);
  assert.equal(counts.soup, 1);
  assert.equal(counts.fingerFood, 0);
  assert.equal(counts.pasta, 1);
});

test('calculatePriceBreakdown computes base, extra guests, Tiffany chairs, centerpiece, and backdrop fees', () => {
  const breakdown = calculatePriceBreakdown('B', {
    guestCount: 160,
    tiffanyChairs: true,
    motifColorId: 'crimson-gold',
    centerpieceId: 'vintage-props',
    backdropAddonIds: ['gilded-arch', 'chandelier-lighting'],
    customBackdropText: 'Golden Union',
  });
  assert.equal(breakdown.basePackagePrice, 149000);
  assert.equal(breakdown.extraGuests, 10);
  assert.equal(breakdown.extraGuestFee, 9500);
  assert.equal(breakdown.tiffanyChairsFee, 160 * 85);
  assert.equal(breakdown.centerpieceFee, 3500);
  assert.equal(breakdown.backdropFee, 4500);
  assert.equal(breakdown.totalAmount, 149000 + 9500 + 13600 + 3500 + 4500);
  assert.equal(formatPeso(99000), '₱99,000');
});

test('validateCheckoutForm and validateTastingForm catch invalid inputs and pass valid inputs', () => {
  const bad = validateCheckoutForm({
    fullName: '',
    phone: '123',
    email: 'invalid',
    eventDate: '',
    eventType: '',
    paymentMethod: 'Credit Card',
    allergies: [],
    ingredientsToAvoid: '',
  });
  assert.ok(bad.fullName);
  assert.ok(bad.phone);
  assert.ok(bad.email);
  assert.ok(bad.eventDate);
  assert.ok(bad.eventType);

  const ok = validateCheckoutForm({
    fullName: 'Victoria Montgomery',
    phone: '0987 - 654 - 3210',
    email: 'victoria@example.com',
    eventDate: '2026-12-28',
    eventType: 'Wedding Reception',
    paymentMethod: 'Bank Transfer / Check',
    allergies: ['Shellfish / Crustaceans'],
    ingredientsToAvoid: 'Exclude shrimp and crab',
  });
  assert.equal(Object.keys(ok).length, 0);

  const badTasting = validateTastingForm({
    date: '',
    timeSlot: '',
    selectedDishIds: [],
    guestCount: 5,
  });
  assert.ok(badTasting.date);
  assert.ok(badTasting.timeSlot);
  assert.ok(badTasting.selectedDishIds);
  assert.ok(badTasting.guestCount);

  const okTasting = validateTastingForm({
    date: '2026-12-22',
    timeSlot: '2:30 PM (Afternoon)',
    selectedDishIds: ['beef-kare-kare', 'creme-brulee'],
    guestCount: 4,
  });
  assert.equal(Object.keys(okTasting).length, 0);
});

test('calendar helper and average review rating work cleanly', () => {
  const days = getCalendarDays(2026, 11); // December 2026 starts on Tuesday (2)
  assert.equal(days[0], null);
  assert.equal(days[1], null);
  assert.equal(days[2], 1);
  assert.equal(days.filter((d) => d !== null).length, 31);
  assert.equal(calculateAverageReviewRating([5.0, 4.9, 5.0, 4.8, 4.9, 5.0]), 4.9);
});

test('every required menu category contains the requested count of dishes', () => {
  assert.equal(MENU_DISHES.filter((d) => d.category === 'beef').length, 5);
  assert.equal(MENU_DISHES.filter((d) => d.category === 'pork').length, 5);
  assert.equal(MENU_DISHES.filter((d) => d.category === 'chicken').length, 4);
  assert.equal(MENU_DISHES.filter((d) => d.category === 'seafood').length, 5);
  assert.equal(MENU_DISHES.filter((d) => d.category === 'vegetables').length, 5);
  assert.equal(MENU_DISHES.filter((d) => d.category === 'pasta').length, 6);
  assert.equal(MENU_DISHES.filter((d) => d.category === 'dessert').length, 5);
  assert.equal(MENU_DISHES.filter((d) => d.category === 'drinks').length, 5);
  assert.equal(MENU_DISHES.filter((d) => d.category === 'sides').length, 5);
  assert.equal(MENU_DISHES.filter((d) => d.bucket === 'soup').length, 5);
  assert.equal(MENU_DISHES.filter((d) => d.bucket === 'fingerFood').length, 3);
});
