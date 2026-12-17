import { useState } from 'react';
import type { IllustrationKind, PhotoCrop } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { FoodIllustration } from './FoodIllustration';

export const FOOD_PHOTOS = {
  soup: '/src/assets/images/food_fish_soup_1797389709599.jpg',
  noodles: '/src/assets/images/food_ramen_noodles_1797389711656.jpg',
  beefNoodles: '/src/assets/images/food_beef_noodles_1797497252650.jpg',
  prawnNoodles: '/src/assets/images/food_prawn_noodles_1797497255551.jpg',
  fishballNoodles: '/src/assets/images/food_fishball_noodles_1797497254609.jpg',
  chilliPanMee: '/src/assets/images/food_chilli_pan_mee_1797421870020.jpg',
  ramen: '/src/assets/images/food_japanese_ramen_1797419494859.jpg',
  rice: '/src/assets/images/food_claypot_chicken_rice_1797501211080.jpg',
  steamedMiniBowls: '/src/assets/images/food_steamed_mini_bowls_1797502527541.jpg',
  chickenRice: '/src/assets/images/food_chicken_rice_1797497255780.jpg',
  donburi: '/src/assets/images/food_japanese_donburi_1797498374412.jpg',
  friedRice: '/src/assets/images/food_wok_fried_rice_1797419492062.jpg',
  wokBox: '/src/assets/images/food_wokhey_box_1797419929050.jpg',
  hotpot: '/src/assets/images/food_hotpot_broth_1797389712632.jpg',
  grilled: '/src/assets/images/food_grilled_seafood_1797389711026.jpg',
  westernGrill: '/src/assets/images/food_western_grill_1797497255811.jpg',
  friedChicken: '/src/assets/images/food_fried_chicken_1797498374059.jpg',
  burger: '/src/assets/images/food_artisan_burger_1797419495240.jpg',
  seafood: '/src/assets/images/food_grilled_seafood_1797389711026.jpg',
  light: '/src/assets/images/food_light_vietnamese_1797389713165.jpg',
  cafeBrunch: '/src/assets/images/food_cafe_brunch_1797497253064.jpg',
  kayaToast: '/src/assets/images/food_kaya_toast_1797498373276.jpg',
  bakeryPastry: '/src/assets/images/food_bakery_pastry_1797498372464.jpg',
  dimsum: '/src/assets/images/food_dimsum_dumplings_1797416679109.jpg',
  roastDuck: '/src/assets/images/food_roast_duck_1797416679875.jpg',
  bakKutTeh: '/src/assets/images/food_bak_kut_teh_1797416680441.jpg',
  sushi: '/src/assets/images/food_sushi_platter_1797416678814.jpg',
  bibimbap: '/src/assets/images/food_korean_bibimbap_1797416681505.jpg',
  curry: '/src/assets/images/food_spiced_curry_1797416683122.jpg',
} as const;

export function getPhotoForKind(kind: IllustrationKind): string {
  return FOOD_PHOTOS[kind] ?? FOOD_PHOTOS.soup;
}

interface FoodPhotoProps {
  src?: string;
  kind: IllustrationKind;
  alt: string;
  crop?: PhotoCrop;
  className?: string;
  fallbackSize?: 'sm' | 'md' | 'lg';
  showReferenceNote?: boolean;
}

export function FoodPhoto({
  src,
  kind,
  alt,
  crop = 'center',
  className = '',
  fallbackSize = 'md',
  showReferenceNote,
}: FoodPhotoProps) {
  const { tr } = useLanguage();
  const [failed, setFailed] = useState(false);
  const resolvedSrc = src ?? '';
  const shouldShowNote = showReferenceNote ?? fallbackSize === 'lg';

  const objectPos =
    crop === 'left'
      ? 'object-left'
      : crop === 'right'
        ? 'object-right'
        : 'object-center';

  if (failed || !resolvedSrc) {
    return (
      <div
        className={`w-full h-full bg-[#F7E9B9] flex items-center justify-center ${className}`}
      >
        <FoodIllustration kind={kind} size={fallbackSize} />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#F7E9B9] ${className}`}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${objectPos} transition-opacity duration-200`}
      />
      {shouldShowNote && (
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-[#332B2B]/55 backdrop-blur-[2px] text-[10px] font-medium tracking-wide text-[#FFFBF2]/95">
          {tr('Photo for reference', '图片仅供参考')}
        </span>
      )}
    </div>
  );
}
