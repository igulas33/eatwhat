import React, { useEffect, useMemo, useRef, useState } from "react";
import { DISHES } from "./data/dishes";
import { DishCard } from "./components/DishCard";
import { Plate } from "./components/Plate";
import type { Meal, MealSlot, Mode } from "./lib/recommend";
import { generateMeal, replaceOneSlot } from "./lib/recommend";

function ModeToggle({
  value,
  onChange,
  caloriesSlim,
  caloriesIndulge,
}: {
  value: Mode;
  onChange: (m: Mode) => void;
  caloriesSlim?: number;
  caloriesIndulge?: number;
}) {
  const isSlim = value === "slim";
  const slimLabel = caloriesSlim == null ? "-- kcal" : `${caloriesSlim} kcal`;
  const indulgeLabel = caloriesIndulge == null ? "-- kcal" : `${caloriesIndulge} kcal`;
  return (
    <div className="flex items-center justify-center">
      <div
        className={[
          "inline-flex rounded-full bg-white/70 backdrop-blur border shadow-soft p-1",
          isSlim ? "border-emerald-100" : "border-orange-100",
        ].join(" ")}
      >
        <button
          type="button"
          onClick={() => onChange("slim")}
          className={[
            "rounded-full px-4 py-2 text-sm font-semibold transition inline-flex items-center gap-2",
            value === "slim"
              ? "bg-emerald-600 text-white shadow"
              : "text-slate-700 hover:bg-emerald-50",
          ].join(" ")}
        >
          <span>减脂餐</span>
          <span
            className={[
              "text-xs font-semibold rounded-full px-2 py-0.5 border",
              value === "slim"
                ? "border-white/30 bg-white/15 text-white"
                : "border-emerald-100 bg-emerald-50 text-emerald-700",
            ].join(" ")}
          >
            {slimLabel}
          </span>
        </button>
        <button
          type="button"
          onClick={() => onChange("indulge")}
          className={[
            "rounded-full px-4 py-2 text-sm font-semibold transition inline-flex items-center gap-2",
            value === "indulge"
              ? "bg-orange-600 text-white shadow"
              : "text-slate-700 hover:bg-orange-50",
          ].join(" ")}
        >
          <span>放纵餐</span>
          <span
            className={[
              "text-xs font-semibold rounded-full px-2 py-0.5 border",
              value === "indulge"
                ? "border-white/30 bg-white/15 text-white"
                : "border-orange-100 bg-orange-50 text-orange-700",
            ].join(" ")}
          >
            {indulgeLabel}
          </span>
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const heroTitle = "EatWhat";
  const heroSubTitle = "· 一键三菜一汤";
  const fullHeroText = `${heroTitle} ${heroSubTitle}`;
  const dishes = useMemo(() => DISHES, []);
  const [mode, setMode] = useState<Mode>("slim");
  const [lidOpened, setLidOpened] = useState(false);
  const [lidCycle, setLidCycle] = useState(0);
  const [meal, setMeal] = useState<Meal | null>(null);
  const [showMeal, setShowMeal] = useState(false);
  const [mealByMode, setMealByMode] = useState<Partial<Record<Mode, Meal>>>({});
  const [typedCount, setTypedCount] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= fullHeroText.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 90);
    return () => window.clearInterval(timer);
  }, [fullHeroText.length]);

  useEffect(() => {
    return () => {
      for (const t of timers.current) window.clearTimeout(t);
      timers.current = [];
    };
  }, []);

  const subtitle =
    mode === "slim"
      ? "偏清淡、低油、优先清蒸/白灼/凉拌等"
      : "重口味、高热量更友好：红烧/麻辣/火锅等";
  const isSlim = mode === "slim";
  const typedHeroText = fullHeroText.slice(0, typedCount);
  const typedTitle = typedHeroText.slice(0, heroTitle.length);
  const typedSubTitle = typedHeroText.slice(heroTitle.length).trimStart();

  function sumMealCalories(m?: Meal | null) {
    if (!m) return undefined;
    return m.dish1.calories + m.dish2.calories + m.dish3.calories + m.soup.calories;
  }

  const slimTotal = sumMealCalories(mealByMode.slim ?? null);
  const indulgeTotal = sumMealCalories(mealByMode.indulge ?? null);

  function startRecommend() {
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];

    const next = generateMeal(dishes, mode, Date.now());
    setMeal(next);
    setMealByMode((prev) => ({ ...prev, [mode]: next }));
    setShowMeal(false);

    // 先合盖再开盖，确保每次点击都有“打开餐盘盖子”的感觉
    setLidCycle((v) => v + 1);
    setLidOpened(false);
    timers.current.push(
      window.setTimeout(() => {
        setLidOpened(true);
      }, 180)
    );
    timers.current.push(
      window.setTimeout(() => {
        setShowMeal(true);
      }, 520)
    );
  }

  function refresh(slot: MealSlot) {
    if (!meal) return;
    const next = replaceOneSlot({ dishes, mode, current: meal, slot, seed: Date.now() });
    setMeal(next);
    setShowMeal(true);
  }

  return (
    <div className={["min-h-full", isSlim ? "bg-emerald-50/20" : "bg-orange-50/20"].join(" ")}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="flex flex-col items-center gap-5">
          <div className="text-center">
            <div
              className={[
                "inline-flex items-end gap-2 rounded-2xl bg-white/70 backdrop-blur px-5 py-3 border shadow-soft",
                isSlim ? "border-emerald-100" : "border-orange-100",
              ].join(" ")}
            >
              <span
                className={[
                  "text-3xl sm:text-4xl font-extrabold tracking-tight",
                  isSlim ? "text-emerald-700" : "text-orange-700",
                ].join(" ")}
              >
                {typedTitle}
              </span>
              <span className="text-lg sm:text-xl font-semibold text-slate-600">
                {typedSubTitle}
              </span>
              <span className="ml-1 text-xl text-slate-400 animate-pulse">|</span>
            </div>
          </div>

          <ModeToggle
            value={mode}
            caloriesSlim={slimTotal}
            caloriesIndulge={indulgeTotal}
            onChange={(m) => {
              setMode(m);
              // 切换模式后，保持当前展示；用户再次点击“开始推荐”会按新模式生成
            }}
          />

          <Plate
            opened={lidOpened}
            lidCycle={lidCycle}
            onAction={startRecommend}
            actionLabel={meal ? "再来一套" : "开始推荐"}
            subtitle={subtitle}
            mode={mode}
          />

          <div className="w-full max-w-[920px]">
            {showMeal && meal ? (
              <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
                <DishCard dish={meal.dish1} onRefresh={() => refresh("dish1")} mode={mode} />
                <DishCard dish={meal.dish2} onRefresh={() => refresh("dish2")} mode={mode} />
                <DishCard dish={meal.dish3} onRefresh={() => refresh("dish3")} mode={mode} />
                <DishCard dish={meal.soup} onRefresh={() => refresh("soup")} mode={mode} />
              </div>
            ) : (
              <div
                className={[
                  "mt-4 rounded-2xl border bg-white/60 backdrop-blur p-4 text-sm text-slate-600",
                  isSlim ? "border-emerald-100" : "border-orange-100",
                ].join(" ")}
              >
                小提示：不喜欢某一道？在菜品右侧点“换一换”即可只替换该位置，其它三道保持不变。
              </div>
            )}
          </div>

          <div className="pt-2 text-xs text-slate-500">
            已内置 {dishes.length} 道菜品 · 覆盖多菜系 · 支持移动端
          </div>
        </div>
      </div>
    </div>
  );
}

