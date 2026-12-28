"use client";

import { useCallback, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ヘッダー下端にスクロール進捗を示す極細ライン
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-ai"
    />
  );
}

// 1行ずつ下からマスクを切って立ち上がる見出しアニメーション
export function HeroLineReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={cn("block", className)}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden py-[0.06em]">
      <motion.span
        className={cn("block will-change-transform", className)}
        initial={{ y: "105%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.72, ease: EASE_OUT_EXPO, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// ヒーロー内の要素を時間差で滑らかに表示
export function HeroFadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("will-change-transform", className)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}

// ヒーロー背景：ドットグリッド＋マウス追従の極淡シアンスポットライト
export function HeroStage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 65,
    y: 35,
    active: false,
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (prefersReduced || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setSpot({ x, y, active: true });
    },
    [prefersReduced]
  );

  const handleMouseLeave = useCallback(() => {
    setSpot((prev) => ({ ...prev, active: false }));
  }, []);

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("relative overflow-hidden border-b border-line", className)}
    >
      {/* 微細なドットグリッド背景 */}
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* マウス追従の極淡シアングロー */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: spot.active ? 1 : 0.45,
            background: `radial-gradient(640px circle at ${spot.x}% ${spot.y}%, rgba(0, 109, 150, 0.08), transparent 65%)`,
          }}
        />
      )}

      <div className="relative z-10">{children}</div>
    </section>
  );
}

// スクロール到達時に滑らかに浮かび上がるブロック
export function RevealBlock({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("will-change-transform", className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}

// ホバーで上端のシアンラインが伸び、軽く浮き上がるカード
export function InteractiveCard({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.li
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay }}
      className={cn(
        "group relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_18px_40px_-24px_rgba(15,20,25,0.28)]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-ai transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
      {children}
    </motion.li>
  );
}

// 進め方（01→04）：スクロールで接続ラインが描画され、各ステップが順次立ち上がる
export function ProcessSteps({
  steps,
}: {
  steps: readonly { readonly no: string; readonly title: string; readonly body: string }[];
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative">
      {/* PC表示で01→04をつなぐスクロール連動ライン */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 right-6 top-[1.65rem] hidden h-px bg-line lg:block"
      >
        <motion.div
          className="h-full origin-left bg-ai"
          initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.15 }}
        />
      </div>

      <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((p, i) => (
          <motion.li
            key={p.no}
            initial={prefersReduced ? false : { opacity: 0, y: 22 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO, delay: i * 0.1 }}
            className="card group relative bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-ai/50 hover:shadow-[0_14px_30px_-22px_rgba(0,109,150,0.45)]"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line-strong bg-paper font-mono text-[12px] font-semibold text-ai transition-colors duration-200 group-hover:border-ai group-hover:bg-ai group-hover:text-white">
                {p.no}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-ink">
                Step
              </span>
            </div>
            <h3 className="mt-3 text-[16px] font-bold text-ink">{p.title}</h3>
            <p className="mt-1.5 text-[14px] leading-[1.75] text-muted-ink">{p.body}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
