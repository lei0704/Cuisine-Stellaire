import React, { useEffect, useState } from 'react';
import { ASSETS, CrestSeal, FloralCornerSwirl } from './OrnateArtwork';

interface OpeningGateProps {
  onComplete: () => void;
}

const FloralBushWing: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <div
    className={`relative h-full w-full overflow-hidden bg-[#1D2A1A] ${
      side === 'left'
        ? 'border-r-2 border-[#E5BC5E]/70 shadow-[inset_-28px_0_54px_rgba(12,24,10,0.45)]'
        : 'border-l-2 border-[#E5BC5E]/70 shadow-[inset_28px_0_54px_rgba(12,24,10,0.45)]'
    }`}
  >
    <img
      src={ASSETS.floralBushPanel}
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      className={`h-full w-full object-cover object-center ${side === 'right' ? '-scale-x-100' : ''}`}
    />
    {/* Subtle warm sunlight rim & gilded silk seam along the parting edge */}
    <div
      className={`pointer-events-none absolute inset-y-0 w-10 ${
        side === 'left'
          ? 'right-0 bg-gradient-to-l from-[#1C2A17]/50 via-[#F7E5A8]/18 to-transparent'
          : 'left-0 bg-gradient-to-r from-[#1C2A17]/50 via-[#F7E5A8]/18 to-transparent'
      }`}
    />
    <div
      className={`pointer-events-none absolute inset-y-0 w-[2px] ${
        side === 'left'
          ? 'right-0 bg-gradient-to-b from-[#F7E5A8]/75 via-[#D9AF52] to-[#F7E5A8]/75'
          : 'left-0 bg-gradient-to-b from-[#F7E5A8]/75 via-[#D9AF52] to-[#F7E5A8]/75'
      }`}
    />
  </div>
);

export const OpeningGate: React.FC<OpeningGateProps> = ({ onComplete }) => {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const startTimer = window.setTimeout(() => setOpening(true), 600);
    const finishTimer = window.setTimeout(() => onComplete(), 2550);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex overflow-hidden ${opening ? 'pointer-events-none animate-gate-fade' : ''}`}
      role="dialog"
      aria-label="Cuisine Stellaire opening floral entrance"
    >
      <div className="flex h-full w-full">
        <div className={`h-full w-1/2 ${opening ? 'animate-gate-left' : ''}`}>
          <FloralBushWing side="left" />
        </div>
        <div className={`h-full w-1/2 ${opening ? 'animate-gate-right' : ''}`}>
          <FloralBushWing side="right" />
        </div>
      </div>

      {/* Center Wax Seal & Lace-Framed Title Medallion */}
      <div
        className={`pointer-events-none fixed inset-0 flex flex-col items-center justify-center px-6 text-center ${
          opening ? 'animate-crest-fade' : ''
        }`}
      >
        <div className="lace-ruffle-modal relative overflow-hidden rounded-[26px] bg-[#FBF6EB]/96 px-10 py-8 shadow-2xl backdrop-blur-[2px] sm:px-14 sm:py-10">
          <FloralCornerSwirl position="tl" sizeClass="h-24 w-24 sm:h-28 sm:w-28" opacityClass="opacity-75" />
          <FloralCornerSwirl position="tr" sizeClass="h-24 w-24 sm:h-28 sm:w-28" opacityClass="opacity-75" />
          <FloralCornerSwirl position="bl" sizeClass="h-24 w-24 sm:h-28 sm:w-28" opacityClass="opacity-75" />
          <FloralCornerSwirl position="br" sizeClass="h-24 w-24 sm:h-28 sm:w-28" opacityClass="opacity-75" />
          <div className="relative z-10 flex flex-col items-center gap-2">
            <CrestSeal size="lg" />
            <p className="font-script mt-1 text-5xl leading-[1.05] text-[#4A0810] sm:text-6xl">
              Cuisine Stellaire
            </p>
            <p className="text-xs font-semibold tracking-[0.24em] text-[#A97A1F] uppercase">
              Timeless Gastronomy Since 1975
            </p>
          </div>
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={onComplete}
        className="pointer-events-auto gold-button fixed right-6 bottom-6 z-[60] rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition-transform hover:scale-[1.03] active:scale-[0.98]"
      >
        Skip Intro
      </button>
    </div>
  );
};
