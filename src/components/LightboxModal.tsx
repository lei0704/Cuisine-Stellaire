import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { FloralCornerSwirl } from './OrnateArtwork';

export interface LightboxItem {
  src: string;
  title: string;
  subtitle?: string;
  details?: string;
  roundPlate?: boolean;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#230508]/85 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="lace-ruffle-modal relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FBF6EB] p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <FloralCornerSwirl position="tl" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-65" />
        <FloralCornerSwirl position="tr" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-65" />
        <FloralCornerSwirl position="bl" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-65" />
        <FloralCornerSwirl position="br" sizeClass="h-24 w-24 sm:h-32 sm:w-32" opacityClass="opacity-65" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="absolute top-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#D9AF52] bg-[#FBF6EB] text-[#4A0810] shadow-sm transition-colors hover:bg-[#73121E] hover:text-[#FBF6EB]"
          >
            <X className="h-4 w-4" />
          </button>

          <div
            className={`mt-4 flex items-center justify-center overflow-hidden ${
              item.roundPlate
                ? 'h-64 w-64 rounded-full border-[3px] border-[#E5BC5E] bg-[#FBF6EB] shadow-[0_24px_38px_rgba(62,14,20,0.28)] sm:h-80 sm:w-80 md:h-[22rem] md:w-[22rem]'
                : 'max-h-[60vh] w-full rounded-2xl border-2 border-[#D9AF52]/75 bg-[#3B060B]/5 shadow-lg'
            }`}
          >
            <img
              src={item.src}
              alt={item.title}
              referrerPolicy="no-referrer"
              className={
                item.roundPlate
                  ? 'h-full w-full scale-[1.2] object-cover object-center'
                  : 'max-h-[60vh] w-full object-contain'
              }
            />
          </div>

          <h3
            id="lightbox-title"
            className="mt-6 font-display text-2xl font-semibold text-[#4A0810] sm:text-3xl [text-wrap:balance]"
          >
            {item.title}
          </h3>

          {item.subtitle && (
            <p className="mt-1 font-display text-sm italic text-[#73121E] sm:text-base">
              {item.subtitle}
            </p>
          )}

          {item.details && (
            <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#4F3528] sm:text-sm">
              {item.details}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
