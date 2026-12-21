import React, { useState } from 'react';
import { Check, Mail, Phone } from 'lucide-react';
import { CornerFlourish, CrestSeal } from './OrnateArtwork';

interface ContactFooterProps {
  onOpenBooking: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenBooking }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'sent'>('idle');

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) {
      setStatus('error');
      return;
    }
    setStatus('sent');
    setEmail('');
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#4A0810] text-[#FBF6EB]"
      aria-label="Contact Cuisine Stellaire Catering Services"
    >
      {/* Rich scalloped deep crimson & champagne-gold lace ruffle trim */}
      <div className="vintage-lace-burgundy-rich relative z-10 h-8 w-full" aria-hidden="true" />
      {/* Center Crest Bridge proudly overlaying the lace ruffle */}
      <div className="relative z-20 -mt-9 flex justify-center">
        <CrestSeal size="lg" />
      </div>
      <div className="relative -mt-7 overflow-hidden border-t border-[#D9AF52]/65">
        <CornerFlourish className="absolute bottom-2 left-2 h-10 w-10 -rotate-90 opacity-55" color="#E5BC5E" />
        <CornerFlourish className="absolute right-2 bottom-2 h-10 w-10 rotate-180 opacity-55" color="#E5BC5E" />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 pt-12 pb-10 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Contact Information */}
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F7E5A8]">
                Contact Information
              </h2>
              <p className="mt-3 text-sm font-medium text-[#FBF6EB]">
                Cuisine Stellaire Catering Services
              </p>
              <a
                href="mailto:cuisinestellaire@gmail.com"
                className="mt-2 flex items-center gap-2 text-sm text-[#F0E4CF] hover:text-[#F7E5A8]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#D9AF52]" />
                cuisinestellaire@gmail.com
              </a>
              <a
                href="tel:09876543210"
                className="mt-2 flex items-center gap-2 text-sm text-[#F0E4CF] tabular-nums hover:text-[#F7E5A8]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#D9AF52]" />
                0987 - 654 - 3210
              </a>
              <p className="mt-2 text-xs text-[#DFC8A0]">
                Heritage Pavilion, Manila, Philippines
              </p>
            </div>

            {/* Services Links */}
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F7E5A8]">
                Our Services
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#F0E4CF]">
                <li>
                  <a href="#packages" className="hover:text-[#F7E5A8]">
                    Packages A, B &amp; C
                  </a>
                </li>
                <li>
                  <a href="#setup" className="hover:text-[#F7E5A8]">
                    Dining Setup &amp; Event Styling
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#F7E5A8]">
                    Heritage &amp; Past Events Portfolio
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="text-left hover:text-[#F7E5A8]"
                  >
                    Book a Private Food Tasting
                  </button>
                </li>
              </ul>
            </div>

            {/* Brand Centerpiece */}
            <div className="lg:text-center">
              <p className="font-script text-4xl leading-tight text-[#FBF6EB] sm:text-[2.6rem]">
                Cuisine Stellaire
              </p>
              <p className="mt-1 text-xs tracking-[0.2em] text-[#F7E5A8] uppercase">
                Catering Services
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#E3D1B4]">
                Est. 1975 · Timeless Gastronomy &amp; High-Class Banquets for Weddings, Galas,
                Debuts, and Family Milestones.
              </p>
              <div className="mt-4 flex items-center gap-3 lg:justify-center">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Cuisine Stellaire on Facebook"
                  title="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D9AF52] bg-[#3A070D] text-[#F7E5A8] transition-colors hover:bg-[#D9AF52] hover:text-[#3A070D]"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-current" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14A22.7 22.7 0 0 0 14.32 4c-2.45 0-4.12 1.49-4.12 4.24v2.36H7.44v3.2h2.76V22h3.3z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Cuisine Stellaire on Instagram"
                  title="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D9AF52] bg-[#3A070D] text-[#F7E5A8] transition-colors hover:bg-[#D9AF52] hover:text-[#3A070D]"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Proposal Email Request */}
            <div>
              <h2 className="font-display text-lg font-semibold text-[#F7E5A8]">
                Request a Proposal
              </h2>
              <p className="mt-2 text-xs text-[#DFC8A0]">
                Receive our seasonal banquet brochure and tasting availability.
              </p>
              <form onSubmit={handleInquiry} noValidate className="mt-3 space-y-2">
                <label htmlFor="footer-inquiry-email" className="sr-only">
                  Email address for bespoke catering proposal
                </label>
                <input
                  id="footer-inquiry-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  className="w-full rounded-lg border border-[#D9AF52]/70 bg-[#FBF6EB] px-3.5 py-2.5 text-sm text-[#3B261C] placeholder:text-[#8B7565]"
                />
                <button
                  type="submit"
                  className="gold-button w-full rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wider uppercase"
                >
                  Inquire
                </button>
              </form>
              {status === 'error' && (
                <p className="mt-2 text-xs text-[#F5B4B8]">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'sent' && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#F7E5A8]">
                  <Check className="h-3.5 w-3.5" />
                  Inquiry noted. Our concierge will respond shortly.
                </p>
              )}
            </div>
          </div>

          <div className="mt-10 border-t border-[#D9AF52]/30 pt-5 pb-12 text-center text-xs text-[#DFC8A0]">
            © {new Date().getFullYear()} Cuisine Stellaire Catering Services · All Rights Reserved
          </div>
        </div>
      </div>
    </footer>
  );
};
