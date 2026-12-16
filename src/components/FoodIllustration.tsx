import type { IllustrationKind } from '../types';

interface FoodIllustrationProps {
  kind: IllustrationKind;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function FoodIllustration({
  kind,
  size = 'md',
  className = '',
}: FoodIllustrationProps) {
  const circleSizes = {
    sm: 'w-11 h-11',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };

  const iconSizes = {
    sm: 26,
    md: 38,
    lg: 48,
  };

  const px = iconSizes[size];

  return (
    <div
      className={`rounded-full bg-[#FFFBF2]/92 flex items-center justify-center shadow-[0_1px_3px_rgba(51,43,43,0.06)] ${circleSizes[size]} ${className}`}
      aria-hidden="true"
    >
      {kind === 'soup' && (
        <svg width={px} height={px} viewBox="0 0 48 48" fill="none">
          {/* Steam wisps */}
          <path
            d="M18 11C18 9.2 19.6 8.5 19.6 6.8"
            stroke="#B77F83"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M24 10C24 8 25.8 7.3 25.8 5.5"
            stroke="#B77F83"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M30 11C30 9.2 31.6 8.5 31.6 6.8"
            stroke="#B77F83"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Broth surface */}
          <ellipse cx="24" cy="22" rx="14" ry="5" fill="#F2D794" />
          {/* Fish slices & garnish */}
          <ellipse cx="20" cy="21.5" rx="4.2" ry="2.1" fill="#FFFBF2" />
          <ellipse cx="28" cy="22.3" rx="3.8" ry="1.9" fill="#E3B3B6" />
          <circle cx="24" cy="20" r="1.4" fill="#84A67A" />
          <circle cx="26.5" cy="20.6" r="1.1" fill="#84A67A" />
          {/* Ceramic bowl */}
          <path
            d="M10 22C10 30.8 16.2 36.5 24 36.5C31.8 36.5 38 30.8 38 22H10Z"
            fill="#B77F83"
          />
          <path
            d="M13 24.5C14.5 29.8 18.8 33.2 24 33.2"
            stroke="#FFFBF2"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Base rim */}
          <rect x="18" y="36" width="12" height="2.6" rx="1.3" fill="#9A6468" />
        </svg>
      )}

      {kind === 'noodles' && (
        <svg width={px} height={px} viewBox="0 0 48 48" fill="none">
          {/* Chopsticks */}
          <path
            d="M24 9L38 14.5"
            stroke="#7A5C58"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M23 13L38 17"
            stroke="#7A5C58"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Lifted noodles */}
          <path
            d="M26 13.5V22M29 14.5V22M32 15.5V22"
            stroke="#E9C46A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Broth & egg */}
          <ellipse cx="23" cy="23" rx="13.5" ry="4.5" fill="#F2D794" />
          <ellipse cx="18.5" cy="22" rx="3.4" ry="2.2" fill="#FFFBF2" />
          <circle cx="18.5" cy="22" r="1.3" fill="#DF9A57" />
          <circle cx="26" cy="22.5" r="1.4" fill="#84A67A" />
          {/* Bowl */}
          <path
            d="M9.5 23C9.5 31.4 15.5 37 23 37C30.5 37 36.5 31.4 36.5 23H9.5Z"
            fill="#C78F93"
          />
          <rect x="17.5" y="36.5" width="11" height="2.5" rx="1.25" fill="#9E6A6E" />
        </svg>
      )}

      {kind === 'rice' && (
        <svg width={px} height={px} viewBox="0 0 48 48" fill="none">
          {/* Fluffy rice mound */}
          <path
            d="M12 24C12 16.8 17.4 12.5 24 12.5C30.6 12.5 36 16.8 36 24H12Z"
            fill="#FFFDF8"
            stroke="#E5DCCB"
            strokeWidth="1.2"
          />
          {/* Herbs / garnish */}
          <circle cx="21" cy="17.5" r="1.5" fill="#84A67A" />
          <circle cx="25.5" cy="16.5" r="1.2" fill="#B77F83" />
          <circle cx="28" cy="19.5" r="1.3" fill="#84A67A" />
          <ellipse cx="23.5" cy="20" rx="2.6" ry="1.4" fill="#E8C07D" />
          {/* Bowl */}
          <path
            d="M10 24C10 31.8 16.3 37 24 37C31.7 37 38 31.8 38 24H10Z"
            fill="#B77F83"
          />
          <rect x="18" y="36.5" width="12" height="2.5" rx="1.25" fill="#9A6468" />
        </svg>
      )}

      {kind === 'hotpot' && (
        <svg width={px} height={px} viewBox="0 0 48 48" fill="none">
          {/* Steam */}
          <path
            d="M19 12C19 10 20.5 9.2 20.5 7.5"
            stroke="#B77F83"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M28 12C28 10 29.5 9.2 29.5 7.5"
            stroke="#B77F83"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Handles */}
          <path
            d="M8.5 23.5H12M36 23.5H39.5"
            stroke="#8B686B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Twin broth */}
          <ellipse cx="24" cy="22.5" rx="12.5" ry="4.5" fill="#F2D794" />
          <path
            d="M24 18C27 19.5 22 23 24 27"
            stroke="#B77F83"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="19" cy="22" r="1.7" fill="#D27B7F" />
          <circle cx="29" cy="22.5" r="1.5" fill="#84A67A" />
          {/* Pot body */}
          <path
            d="M11.5 22.5H36.5V30C36.5 33.8 31 36.8 24 36.8C17 36.8 11.5 33.8 11.5 30V22.5Z"
            fill="#B77F83"
          />
          <path
            d="M17 39.2H31"
            stroke="#D9A86C"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}

      {kind === 'grilled' && (
        <svg width={px} height={px} viewBox="0 0 48 48" fill="none">
          {/* Skillet plate */}
          <ellipse cx="24" cy="26.5" rx="15" ry="9.5" fill="#5D5151" />
          <ellipse cx="24" cy="25.5" rx="12.5" ry="7.4" fill="#F4EAD7" />
          {/* Seared fillet */}
          <rect
            x="16.5"
            y="20.5"
            width="14.5"
            height="9"
            rx="4.2"
            fill="#C78A72"
          />
          {/* Grill marks */}
          <path
            d="M20 21.8L22.5 28.2M24 21.5L26.5 28.2M28 22.2L29.5 27.5"
            stroke="#7A4C3E"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Herb garnish */}
          <circle cx="31.5" cy="28" r="2.2" fill="#84A67A" />
          <circle cx="16" cy="28.5" r="1.8" fill="#E3B3B6" />
        </svg>
      )}

      {kind === 'seafood' && (
        <svg width={px} height={px} viewBox="0 0 48 48" fill="none">
          {/* Dish plate */}
          <circle cx="24" cy="25" r="13.5" fill="#E6EEF4" />
          <circle cx="24" cy="25" r="10.5" fill="#FFFBF2" />
          {/* Stylized fish / prawn arc */}
          <path
            d="M17 25.5C17 20.8 21.5 18 26.5 19.2C30.2 20.1 31.8 23.2 31.5 25.8C31.1 28.6 28.2 30.8 24.5 30.8C20.4 30.8 17 28.8 17 25.5Z"
            fill="#E09A8E"
          />
          {/* Citrus wedge */}
          <path
            d="M25 26L30.5 22.5C31.5 24.2 31.3 27 29.6 28.6L25 26Z"
            fill="#F2D27A"
          />
          <circle cx="21" cy="24.2" r="1.3" fill="#FFFBF2" />
          <circle cx="19" cy="29" r="1.6" fill="#84A67A" />
        </svg>
      )}

      {kind === 'light' && (
        <svg width={px} height={px} viewBox="0 0 48 48" fill="none">
          {/* Bowl / plate */}
          <circle cx="24" cy="25" r="13.5" fill="#F2E4CE" />
          <circle cx="24" cy="25" r="10.5" fill="#FFFBF2" />
          {/* Fresh greens & toppings */}
          <circle cx="20.5" cy="23.5" r="4.2" fill="#9BB892" />
          <circle cx="27.5" cy="24.5" r="4" fill="#84A67A" />
          <circle cx="24" cy="27.5" r="3.5" fill="#F2D27A" />
          <circle cx="23.5" cy="21.5" r="2.2" fill="#D78E92" />
          <circle cx="27" cy="28" r="1.5" fill="#B77F83" />
        </svg>
      )}
    </div>
  );
}

export function SurpriseSteamEmblem({ spinning = false }: { spinning?: boolean }) {
  return (
    <div
      className={`w-16 h-16 rounded-full bg-[#FFFBF2] flex items-center justify-center shadow-[0_2px_8px_rgba(51,43,43,0.06)] transition-transform duration-300 ${
        spinning ? 'scale-95 rotate-12' : 'scale-100 rotate-0'
      }`}
      aria-hidden="true"
    >
      <div className="w-11 h-11 rounded-full bg-[#D9A760]/90 flex items-center justify-center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M4.5 9.5C6.5 7.5 8.5 7.5 10.5 9.5C12.5 11.5 14.5 11.5 16.5 9.5C17.8 8.2 18.8 8 19.5 8.5"
            stroke="#FFFBF2"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M4.5 13.8C6.5 11.8 8.5 11.8 10.5 13.8C12.5 15.8 14.5 15.8 16.5 13.8C17.8 12.5 18.8 12.3 19.5 12.8"
            stroke="#FFFBF2"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M6.5 17.5C8 16.2 9.5 16.2 11 17.5C12.5 18.8 14 18.8 15.5 17.5"
            stroke="#FFFBF2"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
