import React, { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { DishItem } from '../types/catering';
import { DishPlateIllustration } from './OrnateArtwork';

interface FoodCardProps {
  dish: DishItem;
  isSelected: boolean;
  disabledReason?: string | null;
  onToggle: (dish: DishItem) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  dish,
  isSelected,
  disabledReason,
  onToggle,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + 2) % 3);
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + 1) % 3);
  };

  const categoryLabel =
    dish.bucket === 'soup'
      ? 'Soup Appetizer'
      : dish.bucket === 'fingerFood'
        ? 'Finger Food / Canapé'
        : dish.bucket === 'main'
          ? `Main Course · ${dish.category.charAt(0).toUpperCase()}${dish.category.slice(1)}`
          : dish.category.charAt(0).toUpperCase() + dish.category.slice(1);

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl bg-[#FBF6EB] p-4 transition-all duration-300 ${
        isSelected
          ? 'border-2 border-[#73121E] shadow-[0_16px_34px_-14px_rgba(115,18,30,0.45),0_0_0_1px_#E5BC5E]'
          : 'gilded-frame hover:-translate-y-1'
      }`}
    >
      {/* Photo Carousel with Left / Right Arrows */}
      <div className="relative overflow-hidden rounded-xl border border-[#D9AF52] bg-[#F4EAD3] shadow-inner">
        <div className="aspect-[4/3] w-full">
          <DishPlateIllustration dish={dish} slideIndex={slideIdx} />
        </div>

        <button
          type="button"
          onClick={prevSlide}
          aria-label={`Previous photo of ${dish.name}`}
          className="absolute top-1/2 left-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5BC5E] bg-[#FBF6EB]/94 text-[#4A0810] shadow-md transition-all hover:scale-105 hover:bg-[#73121E] hover:text-[#FBF6EB]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label={`Next photo of ${dish.name}`}
          className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5BC5E] bg-[#FBF6EB]/94 text-[#4A0810] shadow-md transition-all hover:scale-105 hover:bg-[#73121E] hover:text-[#FBF6EB]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="absolute top-2.5 right-2.5 rounded-full border border-[#E5BC5E]/70 bg-[#4A0810]/88 px-2.5 py-0.5 text-[11px] font-medium text-[#FBF6EB] tabular-nums shadow-sm">
          {slideIdx + 1} / 3
        </div>
      </div>

      {/* Dish Metadata & Main Ingredients */}
      <div className="mt-3.5 flex flex-1 flex-col">
        <p className="text-xs font-semibold text-[#A97A1F]">
          {categoryLabel}
          {dish.isSignature ? ' · House Signature' : ''}
        </p>

        <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-[#4A0810]">
          {dish.name}
        </h3>

        <p className="mt-0.5 text-xs italic text-[#6E5445]">{dish.subtitle}</p>

        <p className="mt-2.5 flex-1 border-t border-[#D9AF52]/40 pt-2.5 text-xs leading-relaxed text-[#4F3528]">
          <span className="font-semibold text-[#73121E]">Main ingredients: </span>
          {dish.ingredients.join(', ')}
        </p>

        {/* Action Button */}
        <button
          type="button"
          onClick={() => onToggle(dish)}
          aria-pressed={isSelected}
          aria-label={isSelected ? `Remove ${dish.name} from menu` : `Select ${dish.name}`}
          className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold tracking-wide transition-all ${
            isSelected
              ? 'crimson-button'
              : disabledReason
                ? 'border border-[#D9AF52]/55 bg-[#EFE6D4] text-[#7D6857] hover:border-[#73121E]/60'
                : 'gold-button'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Selected in Menu
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              Add to Menu
            </>
          )}
        </button>
      </div>
    </article>
  );
};
