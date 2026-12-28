"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Step = {
  kind: "input" | "ai" | "human" | "output";
  label: string;
  status: string;
  title: string;
  detail: string;
  chips?: string[];
};

// 表示例：週次レポートを題材にした、入力→AIの処理→人の確認→出力の流れ
const STEPS: Step[] = [
  {
    kind: "input",
    label: "入力",
    status: "データ取得中",
    title: "いつものツールから数字を集める",
    detail: "許可した範囲のデータだけを読み取ります",
    chips: ["広告管理画面", "アクセス解析", "スプレッドシート"],
  },
  {
    kind: "ai",
    label: "AIが処理",
    status: "下書き生成中",
    title: "集計して、先週と比べ、下書きをつくる",
    detail: "気になる変化には理由の候補を添えます",
  },
  {
    kind: "human",
    label: "人が確認",
    status: "承認待ち",
    title: "担当者が内容を見て、進めるか判断",
    detail: "送信・設定変更・支払いは確認後に行う設計",
  },
  {
    kind: "output",
    label: "出力",
    status: "報告・保存完了",
    title: "チャットへ報告し、決まった場所へ保存",
    detail: "誰が何を確認したかが残ります",
  },
];

const KIND_STYLE: Record<
  Step["kind"],
  { dot: string; activeRing: string; label: string; badge: string }
> = {
  input: {
    dot: "border-line-strong bg-surface",
    activeRing: "border-ink bg-ink",
    label: "text-muted-ink",
    badge: "bg-paper text-ink-soft border-line",
  },
  ai: {
    dot: "border-ai bg-surface",
    activeRing: "border-ai bg-ai",
    label: "text-ai",
    badge: "bg-ai-soft text-ai border-ai/25",
  },
  human: {
    dot: "border-human bg-surface",
    activeRing: "border-human bg-human",
    label: "text-human",
    badge: "bg-human-soft text-human border-human/25",
  },
  output: {
    dot: "border-ink bg-surface",
    activeRing: "border-ink bg-ink",
    label: "text-ink",
    badge: "bg-ink text-white border-ink",
  },
};

export function FlowDiagram({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // 一定間隔でステップを順に稼働表示（クリックやホバー時は一時停止して確認しやすくする）
  useEffect(() => {
    if (prefersReduced || paused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STEPS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [prefersReduced, paused]);

  const activeStep = STEPS[activeIndex];
  const progressRatio = (activeIndex + 1) / STEPS.length;

  return (
    <motion.figure
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn(
        "card overflow-hidden shadow-[0_24px_60px_-40px_rgba(15,20,25,0.45)] transition-shadow duration-300 hover:shadow-[0_28px_70px_-36px_rgba(0,109,150,0.32)]",
        className
      )}
    >
      {/* ヘッダー：ライブ稼働ステータス */}
      <div className="flex items-center justify-between gap-3 border-b border-line bg-[#fafaf7] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            {!prefersReduced && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ai opacity-65" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ai" />
          </span>
          <span className="font-mono text-[12px] font-medium tracking-[0.08em] text-muted-ink">
            WORKFLOW / 週次レポート
          </span>
        </div>
        <span className="rounded-sm border border-line bg-surface px-2 py-0.5 text-[11px] font-medium text-muted-ink">
          表示例・{activeStep.status}
        </span>
      </div>

      {/* ステップ進捗バー */}
      <div className="h-[2px] w-full bg-line/60" aria-hidden="true">
        <motion.div
          className="h-full bg-ai"
          animate={{ width: `${progressRatio * 100}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <ol className="relative px-4 py-5 sm:px-5">
        {STEPS.map((step, i) => {
          const style = KIND_STYLE[step.kind];
          const isActive = i === activeIndex;
          const isPassed = i < activeIndex;
          const last = i === STEPS.length - 1;

          return (
            <li key={step.label} className="relative pb-2 last:pb-0">
              {/* 縦の接続ラインとパルス */}
              {!last && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[1.18rem] top-7 bottom-0 w-px bg-line-strong/80"
                >
                  <motion.span
                    className="block w-full origin-top bg-ai"
                    animate={{ scaleY: isPassed || isActive ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    style={{ height: "100%" }}
                  />
                </span>
              )}

              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-current={isActive ? "step" : undefined}
                className={cn(
                  "relative grid w-full grid-cols-[1.5rem_1fr] gap-x-3.5 rounded-md px-2 py-2.5 text-left transition-colors duration-200",
                  isActive ? "bg-paper/90" : "hover:bg-paper/50"
                )}
              >
                <span className="relative mt-1 flex h-4 w-4 items-center justify-center">
                  {isActive && !prefersReduced && (
                    <motion.span
                      layoutId="flow-active-halo"
                      aria-hidden="true"
                      className="absolute -inset-1 rounded-full bg-ai/20"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative h-3.5 w-3.5 rounded-full border-2 transition-colors duration-300",
                      isActive ? style.activeRing : style.dot
                    )}
                  />
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p
                      className={cn(
                        "font-mono text-[12px] font-semibold tracking-[0.06em]",
                        style.label
                      )}
                    >
                      {String(i + 1).padStart(2, "0")} {step.label}
                    </p>
                    {isActive && (
                      <motion.span
                        initial={prefersReduced ? false : { opacity: 0, x: -4 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25 }}
                        className={cn(
                          "rounded-sm border px-1.5 py-0.5 text-[11px] font-semibold leading-none",
                          style.badge
                        )}
                      >
                        {step.status}
                      </motion.span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[15px] font-semibold leading-[1.6] text-ink">
                    {step.title}
                  </p>
                  <p className="text-[13px] leading-[1.7] text-muted-ink">{step.detail}</p>
                  {step.chips && (
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {step.chips.map((chip) => (
                        <li
                          key={chip}
                          className={cn(
                            "rounded-sm border px-2 py-0.5 text-[12px] transition-colors duration-200",
                            isActive
                              ? "border-ai/30 bg-surface text-ink"
                              : "border-line bg-paper text-ink-soft"
                          )}
                        >
                          {chip}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      <figcaption className="border-t border-line px-5 py-3 text-[12px] leading-[1.7] text-muted-ink">
        各ステップをクリックして流れを確認できます。対象業務や確認の流れは、ご相談内容に合わせて設計します。
      </figcaption>
    </motion.figure>
  );
}
