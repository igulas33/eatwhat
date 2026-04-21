import React from "react";
import { motion } from "framer-motion";
import type { Mode } from "../lib/recommend";

export function Plate({
  opened,
  lidCycle,
  onAction,
  actionLabel,
  subtitle,
  mode,
}: {
  opened: boolean;
  lidCycle: number;
  onAction: () => void;
  actionLabel: string;
  subtitle?: string;
  mode: Mode;
}) {
  const isSlim = mode === "slim";
  return (
    <div className="relative mx-auto w-full max-w-[920px]">
      <div
        className={[
          "relative overflow-visible rounded-[32px] bg-gradient-to-b border shadow-soft px-5 sm:px-8 pt-7 pb-6",
          isSlim
            ? "from-emerald-50 to-white border-emerald-100"
            : "from-orange-50 to-white border-orange-100",
        ].join(" ")}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-bold text-slate-900">今日推荐 · 三菜一汤</div>
            <div className="mt-1 text-sm text-slate-600">{subtitle ?? "点击开始，打开餐盘看看今天吃什么"}</div>
          </div>
          <button
            type="button"
            onClick={onAction}
            className={[
              "shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-white transition shadow",
              isSlim
                ? "bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800"
                : "bg-orange-600 hover:bg-orange-700 active:bg-orange-800",
            ].join(" ")}
          >
            {actionLabel}
          </button>
        </div>

        <div className="relative mt-6 h-[260px] sm:h-[300px] flex items-center justify-center">
          {/* plate base */}
          <div
            className={[
              "absolute inset-x-6 sm:inset-x-10 bottom-6 h-[180px] sm:h-[210px] rounded-[999px] border",
              isSlim
                ? "bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.95),rgba(209,250,229,0.75)_60%,rgba(167,243,208,0.45)_100%)] border-emerald-100"
                : "bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.95),rgba(255,237,213,0.75)_60%,rgba(253,230,205,0.55)_100%)] border-orange-100",
            ].join(" ")}
          />
          <div
            className={[
              "absolute inset-x-10 sm:inset-x-16 bottom-12 h-[140px] sm:h-[165px] rounded-[999px] bg-white/90 border",
              isSlim ? "border-emerald-100" : "border-orange-100",
            ].join(" ")}
          />
          <div
            className={[
              "absolute inset-x-12 sm:inset-x-20 bottom-[62px] h-[110px] sm:h-[135px] rounded-[999px] border",
              isSlim ? "bg-emerald-50/70 border-emerald-100" : "bg-orange-50/70 border-orange-100",
            ].join(" ")}
          />

          {/* lid */}
          <motion.div
            key={lidCycle}
            className={[
              "absolute inset-x-8 sm:inset-x-14 bottom-[62px] h-[170px] sm:h-[200px] rounded-[999px] border shadow-md origin-bottom pointer-events-none",
              isSlim
                ? "bg-gradient-to-b from-emerald-200 to-emerald-50 border-emerald-200"
                : "bg-gradient-to-b from-orange-200 to-orange-50 border-orange-200",
            ].join(" ")}
            initial={{ rotateZ: 0, y: 0, x: 0, scaleX: 1, opacity: 1 }}
            animate={
              opened
                ? { rotateZ: -18, y: -130, x: -16, scaleX: 0.98, opacity: 0 }
                : { rotateZ: 0, y: 0, x: 0, scaleX: 1, opacity: 1 }
            }
            transition={{ type: "spring", stiffness: 140, damping: 16, opacity: { duration: 0.55, delay: 0.2 } }}
          >
            <div
              className={[
                "absolute left-1/2 top-6 -translate-x-1/2 h-10 w-10 rounded-full border shadow-sm",
                isSlim ? "bg-emerald-300 border-emerald-200" : "bg-orange-300 border-orange-200",
              ].join(" ")}
            />
            <div className="absolute inset-x-10 top-8 h-[1px] bg-white/40" />
          </motion.div>

          {!opened && (
            <div className="absolute bottom-14 text-sm text-slate-600">
              餐盘已盖好，按下按钮开盖
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

