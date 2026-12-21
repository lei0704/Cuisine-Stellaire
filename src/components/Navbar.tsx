import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CrestSeal, CornerFlourish } from './OrnateArtwork';

interface NavbarProps {
  onOpenBooking: () => void;
  bookingCount: number;
}

const LEFT_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#packages', label: 'Packages' },
];

const RIGHT_LINKS = [
  { href: '#setup', label: 'Setup' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, bookingCount }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FAF4E8]/97 shadow-[0_6px_22px_-14px_rgba(62,24,10,0.45)] backdrop-blur-sm">
      {/* Delicate scalloped ivory crochet lace strip along top edge */}
      <div className="lace-band-divider h-5 w-full bg-[#EFE4CC]/85 opacity-95" aria-hidden="true" />

      <div className="relative mx-auto flex max-w-[1320px] items-center justify-between gap-4 border-y border-[#C9A25B]/55 px-4 py-2 sm:px-8 lg:px-12">
        <CornerFlourish className="pointer-events-none absolute top-0 left-0 hidden h-7 w-7 opacity-65 sm:block" color="#C9A25B" />
        <CornerFlourish className="pointer-events-none absolute top-0 right-0 hidden h-7 w-7 rotate-90 opacity-65 sm:block" color="#C9A25B" />

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D9AF52]/55 text-[#4A2E14] lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Left Desktop Nav */}
        <nav className="hidden flex-1 items-center justify-end gap-7 pr-8 lg:flex" aria-label="Primary left navigation">
          {LEFT_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.12em] text-[#4B3624] uppercase whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors hover:border-[#C9A25B] hover:text-[#73121E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Center Overlapping Photorealistic Baroque Gold CS Crest */}
        <a
          href="#home"
          className="relative z-20 -my-6 flex items-center justify-center whitespace-nowrap shrink-0 transition-transform hover:scale-[1.04]"
          aria-label="Cuisine Stellaire Home"
        >
          <CrestSeal size="md" className="h-[5.8rem] sm:h-[6.6rem]" />
        </a>

        {/* Right Desktop Nav + Primary Action */}
        <div className="hidden flex-1 items-center justify-start gap-7 pl-8 lg:flex">
          <nav className="flex items-center gap-7" aria-label="Primary right navigation">
            {RIGHT_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium tracking-[0.12em] text-[#4B3624] uppercase whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors hover:border-[#C9A25B] hover:text-[#73121E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenBooking}
            className="gold-button ml-auto rounded-full px-5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            {bookingCount > 0 ? `Book a Tasting (${bookingCount})` : 'Book a Tasting'}
          </button>
        </div>

        {/* Compact Mobile CTA */}
        <button
          type="button"
          onClick={onOpenBooking}
          className="gold-button rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 lg:hidden"
        >
          Book
        </button>
      </div>

      {/* Delicate scalloped ivory crochet lace overhang at bottom of header */}
      <div
        className="vintage-lace-strip pointer-events-none absolute inset-x-0 -bottom-3.5 z-10 h-4 opacity-95"
        aria-hidden="true"
      />

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <nav
          className="relative z-30 border-b border-[#D9AF52]/50 bg-[#FBF6EB] px-6 py-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {[...LEFT_LINKS, ...RIGHT_LINKS].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#3B261C] border-b border-[#D9AF52]/25 hover:text-[#73121E]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="crimson-button mt-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide"
            >
              Book a Tasting
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
