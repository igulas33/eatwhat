import React from "react";
import type { Dish } from "../data/dishes";
import { RefreshIcon } from "./icons";
import type { Mode } from "../lib/recommend";

export function DishCard({
  dish,
  onRefresh,
  mode,
}: {
  dish: Dish;
  onRefresh: () => void;
  mode: Mode;
}) {
  const isSlim = mode === "slim";
  return (
    <div
      className={[
        "group relative rounded-2xl bg-white/80 backdrop-blur shadow-soft p-3 sm:p-4 border",
        isSlim ? "border-emerald-100" : "border-orange-100",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-base sm:text-lg font-semibold text-slate-900 truncate">{dish.name}</div>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
            <span
              className={[
                "rounded-full px-2 py-1 border",
                isSlim
                  ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                  : "bg-orange-50 text-orange-700 border-orange-100",
              ].join(" ")}
            >
              {dish.region}
            </span>
            <span className="rounded-full bg-slate-50 px-2 py-1 text-slate-700 border border-slate-100">
              {dish.type}
            </span>
            <span className="rounded-full bg-slate-50 px-2 py-1 text-slate-700 border border-slate-100">
              {dish.calories} kcal
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className={[
            "shrink-0 rounded-full p-2 text-slate-600 border border-transparent transition",
            isSlim
              ? "hover:text-emerald-700 hover:bg-emerald-50 hover:border-emerald-100"
              : "hover:text-orange-700 hover:bg-orange-50 hover:border-orange-100",
          ].join(" ")}
          aria-label={`更换：${dish.name}`}
          title="换一换"
        >
          <RefreshIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

