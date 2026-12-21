import React from 'react';
import { RotateCcw } from 'lucide-react';
import { ASSETS } from './OrnateArtwork';

interface HeroSectionProps {
  onExplorePackages: () => void;
  onBookTasting: () => void;
  onReplayGate: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExplorePackages,
  onBookTasting,
  onReplayGate,
}) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-transparent"
      aria-label="Cuisine Stellaire Welcome"
    >
      {/* Full-bleed photorealistic ornate palace gate & candlelit banquet hall */}
      <div className="relative mx-auto flex min-h-[650px] max-w-[1600px] flex-col items-center justify-end overflow-hidden px-4 pt-48 pb-10 sm:min-h-[750px] sm:pt-56 sm:pb-14">
        <img
          src={ASSETS.heroBanquet}
          alt="Photorealistic golden wrought-iron double gates swung open to a candlelit crimson-and-gold banquet hall"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Soft warm atmospheric vignette strictly for contrast behind chandelier & buttons */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 58% at 50% 62%, rgba(36,14,8,0.44) 0%, rgba(36,14,8,0.16) 56%, rgba(251,246,235,0) 84%)',
          }}
        />

        {/* Grand Crystal & Champagne-Gold Chandelier hanging directly above the baroque plaque */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 z-[8] -translate-x-1/2 flex flex-col items-center"
          aria-hidden="true"
        >
          <div
            className="animate-chandelier-glow absolute top-14 h-52 w-60 rounded-full sm:top-16 sm:h-64 sm:w-72"
            style={{
              background:
                'radial-gradient(circle, rgba(255,234,166,0.52) 0%, rgba(236,193,93,0.18) 48%, transparent 74%)',
            }}
          />
          <img
            src={ASSETS.heroChandelier}
            alt=""
            referrerPolicy="no-referrer"
            className="relative h-60 w-auto max-w-[270px] object-contain drop-shadow-[0_12px_26px_rgba(32,12,8,0.38)] sm:h-72 sm:max-w-[330px]"
          />
        </div>

        {/* Photorealistic Sculpted 3D Antique-Gold Baroque Title Frame */}
        <div className="relative z-10 flex w-full max-w-[600px] flex-col items-center text-center sm:max-w-[680px]">
          <div className="relative aspect-[1296/712] w-full">
            <img
              src={ASSETS.goldTitleFrame}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none h-full w-full object-contain drop-shadow-[0_26px_46px_rgba(22,8,4,0.72)]"
            />

            {/* Crisp Cuisine Stellaire title & subtitle centered inside the frame's ivory panel (y: 28%..77%) */}
            <div className="absolute top-[28%] right-[11%] bottom-[23%] left-[11%] z-10 flex flex-col items-center justify-center px-2">
              <h1 className="font-script text-[clamp(2.35rem,6.3vw,4.95rem)] leading-[1.04] text-[#4A2E11] drop-shadow-[0_1px_0_rgba(255,250,235,0.9)] whitespace-nowrap">
                Cuisine Stellaire
              </h1>
              <p className="mt-0.5 font-display text-[clamp(0.72rem,1.55vw,1.05rem)] font-medium tracking-[0.06em] text-[#5B4024]">
                Timeless Gastronomy Since 1975
              </p>
            </div>
          </div>

          {/* Twin Ornate Buttons Floating Over Candlelit Carpet */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onExplorePackages}
              className="gold-button min-w-[188px] rounded-xl border-[1.5px] border-[#FCE9A8] px-7 py-3 text-sm font-semibold tracking-wide text-[#381F0C] shadow-[0_10px_24px_rgba(28,12,4,0.45)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Explore Packages
            </button>
            <button
              type="button"
              onClick={onBookTasting}
              className="bronze-button min-w-[188px] rounded-xl px-7 py-3 text-sm font-medium tracking-wide transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Book a Tasting
            </button>
          </div>

          <button
            type="button"
            onClick={onReplayGate}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E5BC5E]/65 bg-[#3D2211]/80 px-4 py-1.5 text-[11px] font-medium text-[#F7E5A8] shadow-md backdrop-blur-[2px] transition-colors hover:bg-[#3D2211] hover:text-[#FFF8DC]"
          >
            <RotateCcw className="h-3 w-3" />
            Replay Intro
          </button>
        </div>
      </div>

      {/* Gentle feathered gradient seam dissolving hero floor seamlessly into continuous parchment canvas */}
      <div
        className="pointer-events-none h-10 w-full"
        style={{
          background: 'linear-gradient(180deg, rgba(64,38,18,0.12) 0%, #FBF6EB 100%)',
        }}
        aria-hidden="true"
      />
    </section>
  );
};
