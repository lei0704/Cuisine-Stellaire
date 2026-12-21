import React from 'react';
import { DishItem } from '../types/catering';
import { assetUrl } from '../utils/assetUrl';

export const ASSETS = {
  heroBanquet: assetUrl('/src/assets/images/hero_realistic_palace_gate_1797767485002.jpg'),
  gatePanel: assetUrl('/src/assets/images/vintage_gate_panel_1797765819954.jpg'),
  floralBushPanel: assetUrl('/src/assets/images/floral_bush_panel_1797781924722.jpg'),
  heroChandelier: assetUrl('/src/assets/images/hero_crystal_chandelier_cutout.png'),
  floralCornerSwirl: assetUrl('/src/assets/images/vintage_floral_corner_swirl_cutout.png'),
  goldCrest: assetUrl('/src/assets/images/gold_baroque_crest_cutout.png'),
  goldTitleFrame: assetUrl('/src/assets/images/gold_title_frame_cutout.png'),
  // Foods & Drinks (53 distinct vintage editorial & seamless overhead plate photographs — 100% menu coverage)
  beefKareKare: assetUrl('/src/assets/images/food_beef_kare_kare_1797765821708.jpg'),
  plateBeefMorcon: assetUrl('/src/assets/images/plate_beef_morcon_1797767484047.jpg'),
  plateBeefKaldereta: assetUrl('/src/assets/images/plate_beef_kaldereta_1797767485119.jpg'),
  plateBeefBroccoli: assetUrl('/src/assets/images/plate_beef_broccoli_1797767484975.jpg'),
  roastBeef: assetUrl('/src/assets/images/food_roast_beef_gravy_1797766651844.jpg'),
  platePorkAdobo: assetUrl('/src/assets/images/plate_pork_adobo_1797767486436.jpg'),
  platePorkSinigang: assetUrl('/src/assets/images/plate_pork_sinigang_1797767485743.jpg'),
  platePorkchop: assetUrl('/src/assets/images/plate_porkchop_1797767836842.jpg'),
  plateKurobutaRoulade: assetUrl('/src/assets/images/plate_kurobuta_roulade_1797767839316.jpg'),
  porkSpareribs: assetUrl('/src/assets/images/food_pork_spareribs_1797766275499.jpg'),
  plateChickenAdobo: assetUrl('/src/assets/images/plate_chicken_adobo_1797767839653.jpg'),
  plateFriedChicken: assetUrl('/src/assets/images/plate_fried_chicken_1797767839199.jpg'),
  plateChickenBallotine: assetUrl('/src/assets/images/plate_chicken_ballotine_1797767840897.jpg'),
  chickenCordonBleu: assetUrl('/src/assets/images/food_chicken_cordon_bleu_1797766275504.jpg'),
  plateSeafoodBoil: assetUrl('/src/assets/images/plate_seafood_boil_1797767839869.jpg'),
  plateSweetSourFish: assetUrl('/src/assets/images/plate_sweet_sour_fish_1797768164420.jpg'),
  plateGrilledTunaBelly: assetUrl('/src/assets/images/plate_grilled_tuna_belly_1797768164162.jpg'),
  butteredShrimp: assetUrl('/src/assets/images/food_buttered_shrimp_1797765819709.jpg'),
  panSearedSalmon: assetUrl('/src/assets/images/food_pan_seared_salmon_1797766652228.jpg'),
  plateMixedVeggiesOyster: assetUrl('/src/assets/images/plate_mixed_veggies_oyster_1797768165626.jpg'),
  plateChopsuey: assetUrl('/src/assets/images/plate_chopsuey_1797768164433.jpg'),
  plateFreshLumpia: assetUrl('/src/assets/images/plate_fresh_lumpia_1797768163800.jpg'),
  plateRatatouilleTart: assetUrl('/src/assets/images/plate_ratatouille_tart_1797768166568.jpg'),
  gardenVegetables: assetUrl('/src/assets/images/food_garden_vegetables_1797766276174.jpg'),
  plateTunaCarbonara: assetUrl('/src/assets/images/plate_tuna_carbonara_1797768617992.jpg'),
  plateSpaghetti: assetUrl('/src/assets/images/plate_spaghetti_1797768616071.jpg'),
  bakedMac: assetUrl('/src/assets/images/food_baked_mac_pasta_1797766275564.jpg'),
  platePalabok: assetUrl('/src/assets/images/plate_palabok_1797768619056.jpg'),
  platePansit: assetUrl('/src/assets/images/plate_pansit_1797768618855.jpg'),
  platePesto: assetUrl('/src/assets/images/plate_pesto_1797768619968.jpg'),
  vintageSoup: assetUrl('/src/assets/images/food_vintage_soup_1797766276072.jpg'),
  plateMushroomSoup: assetUrl('/src/assets/images/plate_mushroom_soup_1797768620566.jpg'),
  plateSeafoodChowder: assetUrl('/src/assets/images/plate_seafood_chowder_1797769060872.jpg'),
  plateNidoSoup: assetUrl('/src/assets/images/plate_nido_soup_1797769061636.jpg'),
  plateEggdropSoup: assetUrl('/src/assets/images/plate_eggdrop_soup_1797769061995.jpg'),
  canapeBoard: assetUrl('/src/assets/images/food_canape_board_1797766278235.jpg'),
  plateSmokedSalmonTartlets: assetUrl('/src/assets/images/plate_smoked_salmon_tartlets_1797769064455.jpg'),
  plateProsciuttoFigBruschetta: assetUrl('/src/assets/images/plate_prosciutto_fig_bruschetta_1797769063073.jpg'),
  cremeBrulee: assetUrl('/src/assets/images/food_creme_brulee_1797765822641.jpg'),
  plateCoffeeJelly: assetUrl('/src/assets/images/plate_coffee_jelly_1797769063500.jpg'),
  mangoSago: assetUrl('/src/assets/images/food_mango_sago_dessert_1797766652043.jpg'),
  plateFruitSalad: assetUrl('/src/assets/images/plate_fruit_salad_1797770589263.jpg'),
  plateMangoGraham: assetUrl('/src/assets/images/plate_mango_graham_1797770591918.jpg'),
  plateIcedTea: assetUrl('/src/assets/images/plate_iced_tea_1797770590920.jpg'),
  raspberrySparkler: assetUrl('/src/assets/images/drink_raspberry_sparkler_1797765823099.jpg'),
  plateFruitSoda: assetUrl('/src/assets/images/plate_fruit_soda_1797770591229.jpg'),
  plateFruitJuice: assetUrl('/src/assets/images/plate_fruit_juice_1797770593904.jpg'),
  plateElderflowerYuzu: assetUrl('/src/assets/images/plate_elderflower_yuzu_1797770590968.jpg'),
  plateButterCorn: assetUrl('/src/assets/images/plate_butter_corn_1797770973665.jpg'),
  plateMashedPotato: assetUrl('/src/assets/images/plate_mashed_potato_1797770977554.jpg'),
  plateCarrotsPeas: assetUrl('/src/assets/images/plate_carrots_peas_1797770975493.jpg'),
  plateRoastedBabyPotatoes: assetUrl('/src/assets/images/plate_roasted_baby_potatoes_1797770977934.jpg'),
  plateHeirloomCarrots: assetUrl('/src/assets/images/plate_heirloom_carrots_1797770976332.jpg'),
  // Banquet setups & Gallery scenes
  eventBuffetSetup: assetUrl('/src/assets/images/review_event_buffet_setup_1797766366802.jpg'),
  eventTableSetting: assetUrl('/src/assets/images/review_event_table_setting_1797766366985.jpg'),
  eventCakeSalon: assetUrl('/src/assets/images/review_event_cake_salon_1797766366996.jpg'),
  // Client Review Portraits (6 unique photos)
  avatarVivienne: assetUrl('/src/assets/images/review_avatar_vivienne_1797766364737.jpg'),
  avatarArthurMarla: assetUrl('/src/assets/images/review_avatar_arthur_marla_1797766364107.jpg'),
  avatarJulian: assetUrl('/src/assets/images/review_avatar_julian_1797766365172.jpg'),
  avatarBeatriceNoel: assetUrl('/src/assets/images/review_avatar_beatrice_noel_1797766651412.jpg'),
  avatarClarissa: assetUrl('/src/assets/images/review_avatar_clarissa_1797766650452.jpg'),
  avatarTomasElena: assetUrl('/src/assets/images/review_avatar_tomas_elena_1797766653273.jpg'),
};

export interface DishPhotoMeta {
  url: string;
  isSeamlessPlate: boolean;
}

export function getDishPhotoMeta(dish: DishItem): DishPhotoMeta {
  switch (dish.id) {
    // Beef (5/5 unique)
    case 'beef-kare-kare':
      return { url: ASSETS.beefKareKare, isSeamlessPlate: false };
    case 'beef-morcon':
      return { url: ASSETS.plateBeefMorcon, isSeamlessPlate: true };
    case 'beef-kaldereta':
      return { url: ASSETS.plateBeefKaldereta, isSeamlessPlate: true };
    case 'beef-broccoli':
      return { url: ASSETS.plateBeefBroccoli, isSeamlessPlate: true };
    case 'roast-beef-gravy':
      return { url: ASSETS.roastBeef, isSeamlessPlate: false };
    // Pork (5/5 unique)
    case 'porkchop':
      return { url: ASSETS.platePorkchop, isSeamlessPlate: true };
    case 'pork-spareribs':
      return { url: ASSETS.porkSpareribs, isSeamlessPlate: false };
    case 'pork-adobo':
      return { url: ASSETS.platePorkAdobo, isSeamlessPlate: true };
    case 'pork-sinigang':
      return { url: ASSETS.platePorkSinigang, isSeamlessPlate: true };
    case 'kurobuta-belly-roulade':
      return { url: ASSETS.plateKurobutaRoulade, isSeamlessPlate: true };
    // Chicken (4/4 unique)
    case 'chicken-adobo':
      return { url: ASSETS.plateChickenAdobo, isSeamlessPlate: true };
    case 'chicken-cordon-bleu':
      return { url: ASSETS.chickenCordonBleu, isSeamlessPlate: false };
    case 'fried-chicken':
      return { url: ASSETS.plateFriedChicken, isSeamlessPlate: true };
    case 'chicken-ballotine-truffle':
      return { url: ASSETS.plateChickenBallotine, isSeamlessPlate: true };
    // Seafood (5/5 unique)
    case 'seafood-boil-mix':
      return { url: ASSETS.plateSeafoodBoil, isSeamlessPlate: true };
    case 'sweet-sour-fish-fillet':
      return { url: ASSETS.plateSweetSourFish, isSeamlessPlate: true };
    case 'grilled-tuna-belly':
      return { url: ASSETS.plateGrilledTunaBelly, isSeamlessPlate: true };
    case 'salmon-champagne-beurre':
      return { url: ASSETS.panSearedSalmon, isSeamlessPlate: false };
    case 'buttered-shrimp':
      return { url: ASSETS.butteredShrimp, isSeamlessPlate: false };
    // Vegetables (5/5 unique)
    case 'mixed-veggies-oyster':
      return { url: ASSETS.plateMixedVeggiesOyster, isSeamlessPlate: true };
    case 'chopsuey':
      return { url: ASSETS.plateChopsuey, isSeamlessPlate: true };
    case 'fresh-lumpia':
      return { url: ASSETS.plateFreshLumpia, isSeamlessPlate: true };
    case 'ratatouille-tart':
      return { url: ASSETS.plateRatatouilleTart, isSeamlessPlate: true };
    case 'asparagus-truffle-mushrooms':
      return { url: ASSETS.gardenVegetables, isSeamlessPlate: false };
    // Pasta (6/6 unique)
    case 'tuna-carbonara':
      return { url: ASSETS.plateTunaCarbonara, isSeamlessPlate: true };
    case 'spaghetti':
      return { url: ASSETS.plateSpaghetti, isSeamlessPlate: true };
    case 'baked-mac':
      return { url: ASSETS.bakedMac, isSeamlessPlate: false };
    case 'palabok':
      return { url: ASSETS.platePalabok, isSeamlessPlate: true };
    case 'pansit':
      return { url: ASSETS.platePansit, isSeamlessPlate: true };
    case 'pesto':
      return { url: ASSETS.platePesto, isSeamlessPlate: true };
    // Appetizers — Soup (5/5 unique) & Finger Food (3/3 unique)
    case 'crab-corn-soup':
      return { url: ASSETS.vintageSoup, isSeamlessPlate: false };
    case 'mushroom-soup':
      return { url: ASSETS.plateMushroomSoup, isSeamlessPlate: true };
    case 'seafood-chowder':
      return { url: ASSETS.plateSeafoodChowder, isSeamlessPlate: true };
    case 'nido-soup':
      return { url: ASSETS.plateNidoSoup, isSeamlessPlate: true };
    case 'eggdrop-soup':
      return { url: ASSETS.plateEggdropSoup, isSeamlessPlate: true };
    case 'bread-dip-board':
      return { url: ASSETS.canapeBoard, isSeamlessPlate: false };
    case 'smoked-salmon-tartlets':
      return { url: ASSETS.plateSmokedSalmonTartlets, isSeamlessPlate: true };
    case 'prosciutto-fig-bruschetta':
      return { url: ASSETS.plateProsciuttoFigBruschetta, isSeamlessPlate: true };
    // Dessert (5/5 unique)
    case 'creme-brulee':
      return { url: ASSETS.cremeBrulee, isSeamlessPlate: false };
    case 'coffee-jelly':
      return { url: ASSETS.plateCoffeeJelly, isSeamlessPlate: true };
    case 'mango-sago':
      return { url: ASSETS.mangoSago, isSeamlessPlate: false };
    case 'fruit-salad':
      return { url: ASSETS.plateFruitSalad, isSeamlessPlate: true };
    case 'mango-graham':
      return { url: ASSETS.plateMangoGraham, isSeamlessPlate: true };
    // Drinks (5/5 unique)
    case 'iced-tea':
      return { url: ASSETS.plateIcedTea, isSeamlessPlate: true };
    case 'raspberry-juice':
      return { url: ASSETS.raspberrySparkler, isSeamlessPlate: false };
    case 'fruit-soda':
      return { url: ASSETS.plateFruitSoda, isSeamlessPlate: true };
    case 'fruit-juice':
      return { url: ASSETS.plateFruitJuice, isSeamlessPlate: true };
    case 'elderflower-yuzu-sparkler':
      return { url: ASSETS.plateElderflowerYuzu, isSeamlessPlate: true };
    // Sides (5/5 unique)
    case 'corn':
      return { url: ASSETS.plateButterCorn, isSeamlessPlate: true };
    case 'mashed-potato':
      return { url: ASSETS.plateMashedPotato, isSeamlessPlate: true };
    case 'carrots-peas':
      return { url: ASSETS.plateCarrotsPeas, isSeamlessPlate: true };
    case 'garlic-herb-baby-potatoes':
      return { url: ASSETS.plateRoastedBabyPotatoes, isSeamlessPlate: true };
    case 'honey-thyme-heirloom-carrots':
      return { url: ASSETS.plateHeirloomCarrots, isSeamlessPlate: true };
    default:
      break;
  }

  switch (dish.category) {
    case 'beef':
      return { url: ASSETS.beefKareKare, isSeamlessPlate: false };
    case 'pork':
      return { url: ASSETS.porkSpareribs, isSeamlessPlate: false };
    case 'chicken':
      return { url: ASSETS.chickenCordonBleu, isSeamlessPlate: false };
    case 'seafood':
      return { url: ASSETS.butteredShrimp, isSeamlessPlate: false };
    case 'vegetables':
      return { url: ASSETS.gardenVegetables, isSeamlessPlate: false };
    case 'pasta':
      return { url: ASSETS.bakedMac, isSeamlessPlate: false };
    case 'appetizers':
      return {
        url: dish.bucket === 'fingerFood' ? ASSETS.canapeBoard : ASSETS.vintageSoup,
        isSeamlessPlate: false,
      };
    case 'dessert':
      return { url: ASSETS.cremeBrulee, isSeamlessPlate: false };
    case 'drinks':
      return { url: ASSETS.raspberrySparkler, isSeamlessPlate: false };
    case 'sides':
      return { url: ASSETS.gardenVegetables, isSeamlessPlate: false };
    default:
      return { url: ASSETS.beefKareKare, isSeamlessPlate: false };
  }
}

export const CrestSeal: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({
  size = 'md',
  className = '',
}) => {
  const heightClass =
    size === 'sm'
      ? 'h-[4.1rem]'
      : size === 'lg'
        ? 'h-[7.2rem]'
        : 'h-[5.4rem]';

  return (
    <div
      className={`relative inline-flex aspect-[712/982] shrink-0 items-center justify-center ${heightClass} ${className}`}
      aria-hidden="true"
    >
      <img
        src={ASSETS.goldCrest}
        alt=""
        referrerPolicy="no-referrer"
        className="pointer-events-none h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(44,20,6,0.42)]"
      />

      {/* Crisp typography fitted cleanly inside the ivory oval center (y: 29%..82%, center y: 55.7%) */}
      <svg
        viewBox="0 0 712 982"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <text
          x={size === 'sm' ? 344 : 346}
          y={size === 'sm' ? 592 : 522}
          textAnchor="middle"
          fill="#4A2E0E"
          stroke="#2F1B06"
          strokeWidth="1.2"
          style={{
            fontFamily: '"Great Vibes", Georgia, serif',
            fontSize: size === 'sm' ? '210px' : '168px',
          }}
        >
          CS
        </text>

        {size !== 'sm' && (
          <>
            <line
              x1="244"
              y1="564"
              x2="468"
              y2="564"
              stroke="#B8872B"
              strokeWidth="3.5"
              strokeOpacity="0.85"
            />
            <circle cx="356" cy="564" r="6" fill="#9E6E1E" />
            <text
              x="356"
              y="618"
              textAnchor="middle"
              fill="#4E3111"
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: '31px',
                fontWeight: 700,
                letterSpacing: '0.12em',
              }}
            >
              CUISINE
            </text>
            <text
              x="356"
              y="660"
              textAnchor="middle"
              fill="#4E3111"
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: '29px',
                fontWeight: 700,
                letterSpacing: '0.11em',
              }}
            >
              STELLAIRE
            </text>
            <text
              x="356"
              y="704"
              textAnchor="middle"
              fill="#865E1B"
              style={{
                fontFamily: '"Playfair Display", Georgia, serif',
                fontSize: '23px',
                fontWeight: 700,
                letterSpacing: '0.15em',
              }}
            >
              EST. 1975
            </text>
          </>
        )}
      </svg>
    </div>
  );
};

export const VintageDivider: React.FC<{ label?: string; light?: boolean; className?: string }> = ({
  label,
  light = false,
  className = '',
}) => {
  const lineColor = light ? 'bg-[#F7E5A8]/65' : 'bg-gradient-to-r from-transparent via-[#D9AF52] to-transparent';
  const diamondStroke = light ? '#F7E5A8' : '#C6932E';
  const textColor = light ? 'text-[#F7E5A8]' : 'text-[#73121E]';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-[1.5px] flex-1 max-w-[160px] ${lineColor}`} />
      <svg width="24" height="12" viewBox="0 0 24 12" className="shrink-0">
        <path d="M1 6 H8 M16 6 H23" stroke={diamondStroke} strokeWidth="1.1" opacity="0.85" />
        <polygon points="12,1.2 15.8,6 12,10.8 8.2,6" fill={diamondStroke} fillOpacity="0.18" stroke={diamondStroke} strokeWidth="1.2" />
        <circle cx="12" cy="6" r="1.4" fill={diamondStroke} />
      </svg>
      {label && (
        <span className={`font-display text-base italic tracking-wide whitespace-nowrap ${textColor}`}>
          {label}
        </span>
      )}
      {label && (
        <svg width="24" height="12" viewBox="0 0 24 12" className="shrink-0">
          <path d="M1 6 H8 M16 6 H23" stroke={diamondStroke} strokeWidth="1.1" opacity="0.85" />
          <polygon points="12,1.2 15.8,6 12,10.8 8.2,6" fill={diamondStroke} fillOpacity="0.18" stroke={diamondStroke} strokeWidth="1.2" />
          <circle cx="12" cy="6" r="1.4" fill={diamondStroke} />
        </svg>
      )}
      <span className={`h-[1.5px] flex-1 max-w-[160px] ${lineColor}`} />
    </div>
  );
};

export const CornerFlourish: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#C9A25B',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    className={`pointer-events-none h-11 w-11 ${className}`}
    aria-hidden="true"
  >
    <path d="M5 58 V18 C5 9 9 5 18 5 H58" stroke={color} strokeWidth="1.4" strokeOpacity="0.92" />
    <path d="M10 46 V20 C10 13 13 10 20 10 H46" stroke={color} strokeWidth="0.9" strokeOpacity="0.72" />
    <path
      d="M7 22 C13 22 15 17 15 14 C15 11 19 10 22 12 C18 7 12 7 9 11 C7 14 7 18 7 22 Z"
      fill={color}
      fillOpacity="0.25"
      stroke={color}
      strokeWidth="0.9"
    />
    <path
      d="M22 7 C22 13 17 15 14 15 C11 15 10 19 12 22 C7 18 7 12 11 9 C14 7 18 7 22 7 Z"
      fill={color}
      fillOpacity="0.25"
      stroke={color}
      strokeWidth="0.9"
    />
    <path
      d="M15 36 C12 31 16 26 20 27 C23 28 24 31 22 33 C20 35 18 34 18 32"
      stroke={color}
      strokeWidth="1"
      strokeLinecap="round"
      strokeOpacity="0.78"
    />
    <path
      d="M36 15 C31 12 26 16 27 20 C28 23 31 24 33 22 C35 20 34 18 32 18"
      stroke={color}
      strokeWidth="1"
      strokeLinecap="round"
      strokeOpacity="0.78"
    />
    <path
      d="M6 12 C12 12 14 6 20 6 M12 6 C12 12 6 14 6 20"
      stroke={color}
      strokeWidth="1.05"
      strokeOpacity="0.85"
    />
    <circle cx="14" cy="14" r="2.2" fill={color} fillOpacity="0.9" />
    <circle cx="52" cy="5" r="1.5" fill={color} fillOpacity="0.85" />
    <circle cx="5" cy="52" r="1.5" fill={color} fillOpacity="0.85" />
  </svg>
);

export const FloralCornerSwirl: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
  sizeClass?: string;
  opacityClass?: string;
}> = ({ position, className = '', sizeClass = 'h-40 w-40 sm:h-52 sm:w-52', opacityClass = 'opacity-85' }) => {
  const posClasses = {
    tl: 'top-0 left-0',
    tr: 'top-0 right-0 -scale-x-100',
    bl: 'bottom-0 left-0 -scale-y-100',
    br: 'bottom-0 right-0 -scale-x-100 -scale-y-100',
  }[position];

  return (
    <img
      src={ASSETS.floralCornerSwirl}
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      className={`pointer-events-none select-none absolute z-[1] object-contain ${posClasses} ${sizeClass} ${opacityClass} ${className}`}
    />
  );
};

export const LaceSectionDecor: React.FC<{
  floralSize?: string;
  floralOpacity?: string;
  showDamaskWash?: boolean;
}> = ({
  floralSize = 'h-44 w-44 sm:h-56 sm:w-56 lg:h-64 lg:w-64',
  floralOpacity = 'opacity-80',
  showDamaskWash = false,
}) => (
  <>
    {showDamaskWash && (
      <div
        className="lace-damask-wash pointer-events-none absolute inset-x-0 top-0 h-80 opacity-45"
        aria-hidden="true"
      />
    )}
    {/* Repeating vertical filigree & eyelet lace rails along left and right borders */}
    <div
      className="lace-side-rail-left pointer-events-none absolute inset-y-0 left-0 z-[1] w-7 opacity-90"
      aria-hidden="true"
    />
    <div
      className="lace-side-rail-right pointer-events-none absolute inset-y-0 right-0 z-[1] w-7 opacity-90"
      aria-hidden="true"
    />
    {/* Vintage botanical rose & gold acanthus swirl corner flourishes */}
    <FloralCornerSwirl position="tl" sizeClass={floralSize} opacityClass={floralOpacity} />
    <FloralCornerSwirl position="tr" sizeClass={floralSize} opacityClass={floralOpacity} />
    <FloralCornerSwirl position="bl" sizeClass={floralSize} opacityClass={floralOpacity} />
    <FloralCornerSwirl position="br" sizeClass={floralSize} opacityClass={floralOpacity} />
  </>
);

export const LaceDividerBand: React.FC<{
  label?: string;
  className?: string;
}> = ({ label, className = '' }) => (
  <div className={`relative flex w-full items-center justify-center ${className}`} aria-hidden={!label}>
    <div className="lace-band-divider w-full" aria-hidden="true" />
    {label && (
      <span className="gilded-frame absolute rounded-full bg-[#FBF6EB] px-6 py-1.5 font-display text-base font-medium italic tracking-wide text-[#4A0810] shadow-sm whitespace-nowrap sm:px-8 sm:text-lg">
        {label}
      </span>
    )}
  </div>
);

export const BurgundyDrapeCorner: React.FC<{
  side: 'left' | 'right';
  className?: string;
}> = ({ side, className = '' }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none select-none absolute top-0 z-[2] h-72 w-56 sm:h-80 sm:w-72 ${
      side === 'left' ? 'left-0 drape-feather-left' : 'right-0 drape-feather-right'
    } ${className}`}
  >
    <svg
      viewBox="0 0 260 290"
      fill="none"
      className={`h-full w-full ${side === 'right' ? '-scale-x-100' : ''}`}
    >
      <defs>
        <linearGradient id={`velvet-soft-${side}`} x1="0%" y1="0%" x2="90%" y2="85%">
          <stop offset="0%" stopColor="#4A0810" stopOpacity="0.92" />
          <stop offset="30%" stopColor="#7C1524" stopOpacity="0.78" />
          <stop offset="62%" stopColor="#5E0C17" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#8E2A38" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`velvet-upper-${side}`} x1="0%" y1="0%" x2="100%" y2="60%">
          <stop offset="0%" stopColor="#3B050B" stopOpacity="0.88" />
          <stop offset="48%" stopColor="#7B1321" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#7B1321" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`goldTrim-soft-${side}`} x1="0%" y1="0%" x2="100%" y2="90%">
          <stop offset="0%" stopColor="#F9E6A4" stopOpacity="0.78" />
          <stop offset="52%" stopColor="#D9AF52" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#D9AF52" stopOpacity="0" />
        </linearGradient>
        <filter id={`drape-blur-${side}`} x="-10%" y="-10%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      {/* Soft misty crimson shadow bloom for seamless background dissolve */}
      <path
        d="M0 0 H248 C186 58 142 128 106 184 C74 234 38 264 0 282 Z"
        fill="#73121E"
        fillOpacity="0.18"
        filter={`url(#drape-blur-${side})`}
      />
      {/* Main soft billowing velvet body */}
      <path
        d="M0 0 H232 C178 44 134 94 102 152 C74 204 44 242 0 272 Z"
        fill={`url(#velvet-soft-${side})`}
      />
      {/* Secondary upper swag layer */}
      <path
        d="M0 0 H190 C138 36 102 68 62 114 C36 144 16 172 0 198 Z"
        fill={`url(#velvet-upper-${side})`}
      />
      {/* Sculpted organic fabric fold shadows */}
      <path
        d="M28 0 C22 72 28 134 14 218 M72 0 C54 64 52 116 34 186 M122 0 C96 48 80 92 60 148 M174 0 C142 36 116 66 94 104"
        stroke="#2B0307"
        strokeWidth="6"
        strokeOpacity="0.26"
        strokeLinecap="round"
      />
      <path
        d="M46 0 C38 62 40 116 26 192 M96 0 C76 54 68 102 50 160 M148 0 C122 40 104 72 84 114"
        stroke="#C24C5C"
        strokeWidth="2.8"
        strokeOpacity="0.24"
        strokeLinecap="round"
      />
      {/* Soft satin champagne-gold scalloped inner trim fading naturally */}
      <path
        d="M226 0 C172 44 130 94 98 150 C70 200 42 238 0 266"
        stroke={`url(#goldTrim-soft-${side})`}
        strokeWidth="2.2"
        fill="none"
      />
      {/* Delicate gold tieback cord & subtle tassel */}
      <path
        d="M0 144 Q48 156 94 138"
        stroke={`url(#goldTrim-soft-${side})`}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="94" cy="138" r="4.5" fill="#E6BD5A" fillOpacity="0.72" stroke="#8C6014" strokeWidth="0.75" strokeOpacity="0.65" />
      <path d="M94 142 V164" stroke="#E5BC5E" strokeWidth="1.6" strokeOpacity="0.65" />
      <path d="M90 164 H98 L100 180 H88 Z" fill="#E5BC5E" fillOpacity="0.65" />
    </svg>
  </div>
);

export const DishPlateIllustration: React.FC<{
  dish: DishItem;
  slideIndex: number;
}> = ({ dish, slideIndex }) => {
  const safeIdx = ((slideIndex % 3) + 3) % 3;
  const { url: src } = getDishPhotoMeta(dish);

  const frameTransforms = [
    'scale-100 object-center',
    'scale-[1.18] object-[50%_62%]',
    'scale-[1.28] object-[36%_44%]',
  ][safeIdx];

  return (
    <div
      key={`${dish.id}-${safeIdx}`}
      className="relative h-full w-full overflow-hidden bg-[#FBF6EB] animate-slide-swap"
    >
      <img
        src={src}
        alt={`${dish.name} — ${dish.photoViews[safeIdx]}`}
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08] ${frameTransforms}`}
      />
    </div>
  );
};

export const BanquetSceneIllustration: React.FC<{
  kind: 'hero' | 'about' | 'buffet' | 'seating' | 'auxiliary';
  srcOverride?: string;
  altText?: string;
  accentHex?: string;
  className?: string;
}> = ({ kind, srcOverride, altText = '', accentHex = '#73121E', className = '' }) => {
  const sceneMap = {
    hero: { src: ASSETS.heroBanquet, pos: 'object-center' },
    about: { src: ASSETS.eventTableSetting, pos: 'object-center' },
    buffet: { src: ASSETS.eventBuffetSetup, pos: 'object-center' },
    seating: { src: ASSETS.eventTableSetting, pos: 'object-[50%_58%]' },
    auxiliary: { src: ASSETS.eventCakeSalon, pos: 'object-center' },
  }[kind];

  const finalSrc = srcOverride ?? sceneMap.src;

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#3B060B] ${className}`}>
      <img
        src={finalSrc}
        alt={altText}
        aria-hidden={altText ? undefined : true}
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover ${srcOverride ? 'object-center' : sceneMap.pos} transition-transform duration-500 ease-out group-hover:scale-[1.06]`}
      />
      <div
        className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-15"
        style={{ backgroundColor: accentHex }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F060A]/30 via-transparent to-transparent" />
    </div>
  );
};

