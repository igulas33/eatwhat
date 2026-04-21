import type { Dish } from "../data/dishes";

export type Mode = "slim" | "indulge";
export type MealSlot = "dish1" | "dish2" | "dish3" | "soup";

export type Meal = {
  dish1: Dish;
  dish2: Dish;
  dish3: Dish;
  soup: Dish;
};

const LIGHT_PREFER = [
  "清蒸",
  "白灼",
  "清炖",
  "清炒",
  "凉拌",
  "蒸",
  "水煮鸡胸",
  "沙拉",
  "清淡",
  "清润",
];

const LIGHT_AVOID = ["油炸", "炸", "糖醋", "蜜汁", "红烧", "干锅", "火锅", "麻辣", "香锅", "烤", "可乐"];

const HEAVY_PREFER = ["红烧", "麻辣", "水煮鱼", "回锅", "干锅", "火锅", "香锅", "烤", "糖醋", "蜜汁", "炸", "油爆", "咖喱", "重口"];
const HEAVY_AVOID = ["清蒸", "白灼", "清炖", "凉拌", "沙拉", "清淡", "清润"];

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function scoreDishByMode(d: Dish, mode: Mode): number {
  const name = d.name;
  const prefer = mode === "slim" ? LIGHT_PREFER : HEAVY_PREFER;
  const avoid = mode === "slim" ? LIGHT_AVOID : HEAVY_AVOID;

  let score = 0;
  for (const k of prefer) if (name.includes(k)) score += 3;
  for (const k of avoid) if (name.includes(k)) score -= 4;

  if (mode === "slim") {
    if (name.includes("鸡胸") || name.includes("鸡") || name.includes("鱼") || name.includes("虾") || name.includes("牛")) score += 1;
    if (name.includes("甜") || name.includes("糖")) score -= 2;
  }
  return score;
}

function weightedPick<T>(arr: T[], weight: (x: T) => number, rand: () => number): T {
  const weights = arr.map((x) => Math.max(0.05, weight(x) + 1)); // 保底，避免全 0
  const total = weights.reduce((a, b) => a + b, 0);
  let r = rand() * total;
  for (let i = 0; i < arr.length; i++) {
    r -= weights[i];
    if (r <= 0) return arr[i];
  }
  return arr[arr.length - 1];
}

function pickDistinctFromPool(pool: Dish[], count: number, rand: () => number, mode: Mode): Dish[] {
  const picked: Dish[] = [];
  const used = new Set<number>();
  const maxTry = 4000;
  let tries = 0;
  while (picked.length < count && tries < maxTry) {
    tries++;
    const d = weightedPick(pool, (x) => scoreDishByMode(x, mode), rand);
    if (used.has(d.id)) continue;
    used.add(d.id);
    picked.push(d);
  }
  if (picked.length < count) {
    // 极端情况下兜底（顺序填充）
    for (const d of pool) {
      if (picked.length >= count) break;
      if (used.has(d.id)) continue;
      used.add(d.id);
      picked.push(d);
    }
  }
  return picked;
}

export function generateMeal(dishes: Dish[], mode: Mode, seed = Date.now()): Meal {
  const rand = mulberry32(seed);
  const mains = dishes.filter((d) => d.type !== "汤品");
  const soups = dishes.filter((d) => d.type === "汤品");
  const [dish1, dish2, dish3] = pickDistinctFromPool(mains, 3, rand, mode);
  const [soup] = pickDistinctFromPool(soups.length ? soups : dishes, 1, rand, mode);
  return { dish1, dish2, dish3, soup };
}

export function replaceOneSlot(args: {
  dishes: Dish[];
  mode: Mode;
  current: Meal;
  slot: MealSlot;
  seed?: number;
}): Meal {
  const { dishes, mode, current, slot } = args;
  const seed = args.seed ?? Date.now();
  const rand = mulberry32(seed);

  const usedIds = new Set<number>([current.dish1.id, current.dish2.id, current.dish3.id, current.soup.id]);
  const pool = dishes.filter((d) => (slot === "soup" ? d.type === "汤品" : d.type !== "汤品"));
  const fallbackPool = pool.length ? pool : dishes;

  let next: Dish | undefined;
  for (let i = 0; i < 2000; i++) {
    const candidate = weightedPick(fallbackPool, (x) => scoreDishByMode(x, mode), rand);
    if (!usedIds.has(candidate.id)) {
      next = candidate;
      break;
    }
  }
  next ??= weightedPick(fallbackPool, (x) => scoreDishByMode(x, mode), rand);

  return { ...current, [slot]: next } as Meal;
}

