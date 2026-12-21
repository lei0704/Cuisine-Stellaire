import React, { useEffect, useMemo, useState } from 'react';
import { Printer } from 'lucide-react';
import { AboutPortfolioSection } from './components/AboutPortfolioSection';
import { BookingModal } from './components/BookingModal';
import { ContactFooter } from './components/ContactFooter';
import { FaqSection } from './components/FaqSection';
import { GalleryReviewsSection } from './components/GalleryReviewsSection';
import { HeroSection } from './components/HeroSection';
import { LightboxItem, LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { OpeningGate } from './components/OpeningGate';
import { getDishPhotoMeta } from './components/OrnateArtwork';
import { PackagesMenuSection } from './components/PackagesMenuSection';
import { QuoteBrochureModal } from './components/QuoteBrochureModal';
import { SetupStylingSection } from './components/SetupStylingSection';
import { DishItem, PackageId, SavedBookingRecord, StylingConfig } from './types/catering';
import {
  PACKAGES,
  calculatePriceBreakdown,
  countSelectionsByBucket,
  formatPeso,
  loadSavedBookings,
  saveBookingRecord,
  toggleDishSelection,
  trimSelectionsForPackage,
} from './utils/bookingLogic';

function shouldSkipIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [showGate, setShowGate] = useState<boolean>(() => !shouldSkipIntroOnLoad());
  const [selectedPackageId, setSelectedPackageId] = useState<PackageId>('B');
  const [selectedDishIds, setSelectedDishIds] = useState<string[]>([]);
  const [limitNotice, setLimitNotice] = useState<string | null>(null);
  const [styling, setStyling] = useState<StylingConfig>({
    guestCount: PACKAGES.B.pax,
    tiffanyChairs: false,
    motifColorId: 'crimson-gold',
    centerpieceId: 'royal-candelabra',
    backdropAddonIds: ['gilded-arch', 'floral-garland'],
    customBackdropText: '',
  });
  const [bookingOpen, setBookingOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [showQuickBar, setShowQuickBar] = useState(false);
  const [savedBookings, setSavedBookings] = useState<SavedBookingRecord[]>(() =>
    typeof window === 'undefined' ? [] : loadSavedBookings()
  );

  const activePackage = PACKAGES[selectedPackageId];
  const counts = useMemo(() => countSelectionsByBucket(selectedDishIds), [selectedDishIds]);
  const price = useMemo(
    () => calculatePriceBreakdown(selectedPackageId, styling),
    [selectedPackageId, styling]
  );

  useEffect(() => {
    const onScroll = () => {
      setShowQuickBar(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectPackage = (pkgId: PackageId) => {
    setSelectedPackageId(pkgId);
    setSelectedDishIds((prev) => trimSelectionsForPackage(prev, pkgId));
    setStyling((prev) => ({ ...prev, guestCount: PACKAGES[pkgId].pax }));
    setLimitNotice(null);
  };

  const handleToggleDish = (dish: DishItem) => {
    const result = toggleDishSelection(selectedDishIds, dish, selectedPackageId);
    if (!result.changed && result.reason) {
      setLimitNotice(result.reason);
      return;
    }
    setSelectedDishIds(result.nextSelectedIds);
    setLimitNotice(null);
  };

  const handleInspectDish = (dish: DishItem) => {
    const { url } = getDishPhotoMeta(dish);
    const categoryLabel =
      dish.bucket === 'soup'
        ? 'Soup Appetizer'
        : dish.bucket === 'fingerFood'
          ? 'Canapé & Finger Food'
          : dish.bucket === 'main'
            ? `Main Course · ${dish.category.charAt(0).toUpperCase()}${dish.category.slice(1)}`
            : dish.category.charAt(0).toUpperCase() + dish.category.slice(1);
    setLightboxItem({
      src: url,
      title: dish.name,
      subtitle: `${categoryLabel}${dish.isSignature ? ' · House Signature' : ''} — ${dish.subtitle}`,
      details: `Main ingredients: ${dish.ingredients.join(', ')}`,
      roundPlate: true,
    });
  };

  const handleClearMenu = () => {
    setSelectedDishIds([]);
    setLimitNotice(null);
  };

  const handleSaveBooking = (record: SavedBookingRecord) => {
    const next = saveBookingRecord(record);
    setSavedBookings(next);
  };

  const scrollToPackages = () => {
    const el = document.getElementById('packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FBF6EB] text-[#3B261C]">
      {showGate && <OpeningGate onComplete={() => setShowGate(false)} />}

      <Navbar
        onOpenBooking={() => setBookingOpen(true)}
        bookingCount={savedBookings.length}
      />

      <main className="continuous-parchment-canvas">
        <HeroSection
          onExplorePackages={scrollToPackages}
          onBookTasting={() => setBookingOpen(true)}
          onReplayGate={() => setShowGate(true)}
        />

        <AboutPortfolioSection />

        <PackagesMenuSection
          selectedPackageId={selectedPackageId}
          selectedDishIds={selectedDishIds}
          totalAmount={price.totalAmount}
          limitNotice={limitNotice}
          onSelectPackage={handleSelectPackage}
          onToggleDish={handleToggleDish}
          onClearMenu={handleClearMenu}
          onProceedToBooking={() => setBookingOpen(true)}
          onInspectDish={handleInspectDish}
          onOpenQuote={() => setQuoteOpen(true)}
        />

        <SetupStylingSection
          packageId={selectedPackageId}
          styling={styling}
          onChangeStyling={setStyling}
        />

        <GalleryReviewsSection
          onInspectGallery={(item) => setLightboxItem(item)}
        />

        <FaqSection />
      </main>

      <ContactFooter onOpenBooking={() => setBookingOpen(true)} />

      {/* Floating Quick-Estimate Bar (appears after scrolling past Hero) */}
      {showQuickBar && !bookingOpen && !quoteOpen && !lightboxItem && (
        <aside
          aria-label="Quick banquet estimate bar"
          className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[#C9A25B]/80 bg-[#FBF6EB]/95 shadow-[0_-8px_24px_rgba(62,24,10,0.18)] backdrop-blur-sm"
        >
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs sm:text-sm">
              <span className="font-display font-semibold text-[#4A0810]">
                {activePackage.label} · {styling.guestCount} Pax
              </span>
              <span className="hidden text-[#A97A1F] sm:inline" aria-hidden="true">•</span>
              <span className="text-xs text-[#6E5445] tabular-nums">
                Mains {counts.main}/{activePackage.limits.main}
              </span>
              <span className="text-[#A97A1F]" aria-hidden="true">•</span>
              <span className="font-display font-semibold text-[#73121E] tabular-nums">
                {formatPeso(price.totalAmount)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuoteOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A25B] bg-[#FBF6EB] px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#4A0810] uppercase whitespace-nowrap transition-colors hover:bg-[#F4EAD3]"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Quote
              </button>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="crimson-button rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                Book a Tasting
              </button>
            </div>
          </div>
        </aside>
      )}

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />

      <QuoteBrochureModal
        open={quoteOpen}
        packageId={selectedPackageId}
        selectedDishIds={selectedDishIds}
        styling={styling}
        onClose={() => setQuoteOpen(false)}
      />

      <BookingModal
        open={bookingOpen}
        packageId={selectedPackageId}
        selectedDishIds={selectedDishIds}
        styling={styling}
        savedBookings={savedBookings}
        onClose={() => setBookingOpen(false)}
        onSaveBooking={handleSaveBooking}
        onOpenQuote={() => setQuoteOpen(true)}
      />
    </div>
  );
}
