import React from "react";
import type { Dish } from "../data/dishes";

function hashToHue(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 360;
}

export function DishIllustration({ dish, size = 88 }: { dish: Dish; size?: number }) {
  const hue = hashToHue(`${dish.region}-${dish.name}`);
  const accent = dish.type === "汤品" ? 28 : dish.type === "素菜" ? 110 : 6;
  const bg = `hsl(${(hue + accent) % 360} 88% 84%)`;
  const fg = `hsl(${(hue + accent) % 360} 70% 40%)`;
  const rim = `hsl(${(hue + accent) % 360} 40% 92%)`;

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={dish.name}>
      <defs>
        <radialGradient id="plate" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor={rim} />
          <stop offset="55%" stopColor="white" />
          <stop offset="100%" stopColor="hsl(35 60% 92%)" />
        </radialGradient>
        <radialGradient id="food" cx="45%" cy="40%" r="70%">
          <stop offset="0%" stopColor={bg} />
          <stop offset="100%" stopColor="hsl(18 90% 92%)" />
        </radialGradient>
      </defs>

      <circle cx="60" cy="60" r="54" fill="url(#plate)" />
      <circle cx="60" cy="62" r="38" fill="url(#food)" />

      {dish.type === "汤品" ? (
        <>
          <path
            d="M35 67c8-10 42-10 50 0c-8 14-42 14-50 0Z"
            fill="rgba(255,255,255,0.55)"
          />
          <path d="M46 44c2-4 4-4 6 0c-2 4-4 4-6 0Z" fill={fg} opacity="0.55" />
          <path d="M68 42c2-4 4-4 6 0c-2 4-4 4-6 0Z" fill={fg} opacity="0.55" />
        </>
      ) : (
        <>
          <circle cx="48" cy="58" r="10" fill={fg} opacity="0.65" />
          <circle cx="70" cy="64" r="12" fill={fg} opacity="0.55" />
          <circle cx="60" cy="50" r="8" fill={fg} opacity="0.45" />
        </>
      )}

      <rect x="18" y="18" width="84" height="84" rx="18" fill="transparent" stroke="rgba(17,24,39,0.06)" />
    </svg>
  );
}

