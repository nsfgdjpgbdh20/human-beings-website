"use client";

import { useCallback, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { HeroNetworkCanvas } from "@/components/hero-network-canvas";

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
        initial={{ y: "110%", opacity: 0, rotate: 1.2 }}
        animate={{ y: "0%", opacity: 1, rotate: 0 }}
        transition={{ duration: 0.82, ease: EASE_OUT_EXPO, delay }}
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
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.72, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}

// マウスカーソルに吸い付くマグネットラッパー（SANKOU!系の定番マイクロインタラクション）
export function MagneticWrap({
  children,
  strength = 0.24,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.5 });

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReduced || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      mx.set(dx * strength);
      my.set(dy * strength);
    },
    [prefersReduced, mx, my, strength]
  );

  const onLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

// ヒーロー背景：Canvas回路ネットワーク＋ドットグリッド＋マウス追従スポットライト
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
    x: 68,
    y: 34,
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
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45" />
      <HeroNetworkCanvas />

      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: spot.active ? 1 : 0.55,
            background: `radial-gradient(720px circle at ${spot.x}% ${spot.y}%, rgba(0, 109, 150, 0.11), transparent 62%)`,
          }}
        />
      )}

      <div className="relative z-10">{children}</div>
    </section>
  );
}

// 水平に流れ続ける無限マーキー（ホバーで一時停止）
export function MarqueeStrip({ items }: { items: readonly string[] }) {
  return (
    <div className="overflow-hidden border-b border-line bg-ink py-3.5 text-white">
      <div className="marquee-track flex w-max items-center gap-10">
        {[0, 1].map((dup) => (
          <ul
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center gap-10 pr-10 font-mono text-[12px] font-medium uppercase tracking-[0.22em] text-[#c9d2da]"
          >
            {items.map((item) => (
              <li key={`${dup}-${item}`} className="flex items-center gap-10 whitespace-nowrap">
                <span>{item}</span>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#38c4f0]" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

// スクロール位置に同期してフレーズが1つずつ鮮やかに点灯するキネティック・ステートメント
function StatementToken({
  text,
  accent,
  progress,
  start,
  end,
}: {
  text: string;
  accent?: boolean;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={cn("inline-block will-change-transform", accent ? "text-ai" : "text-ink")}
    >
      {text}
    </motion.span>
  );
}

export function ScrollRevealStatement({
  tokens,
}: {
  tokens: readonly { readonly text: string; readonly accent?: boolean }[];
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.42"],
  });

  return (
    <section
      ref={ref}
      aria-label="私たちのアプローチ"
      className="border-b border-line bg-paper py-20 lg:py-28"
    >
      <div className="wrap max-w-5xl">
        <p className="kicker">Our Approach</p>
        <p className="mt-6 text-[1.6rem] font-bold leading-[1.65] tracking-[-0.02em] sm:text-[2.25rem] lg:text-[2.75rem]">
          {prefersReduced
            ? tokens.map((t) => (
                <span key={t.text} className={t.accent ? "text-ai" : "text-ink"}>
                  {t.text}
                </span>
              ))
            : tokens.map((t, i) => {
                const start = i / tokens.length;
                const end = Math.min(1, (i + 1.4) / tokens.length);
                return (
                  <StatementToken
                    key={t.text}
                    text={t.text}
                    accent={t.accent}
                    progress={scrollYProgress}
                    start={start}
                    end={end}
                  />
                );
              })}
        </p>
      </div>
    </section>
  );
}

// スクロール到達時に滑らかに浮かび上がるブロック
export function RevealBlock({
  children,
  delay = 0,
  y = 28,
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
      transition={{ duration: 0.72, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}

// 3Dチルト＋マウス追従スポットライト＋上端シアンライン展開のインタラクティブカード
export function InteractiveCard({
  children,
  watermark,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  watermark?: string;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLLIElement | null>(null);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const rotateX = useSpring(rotX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rotY, { stiffness: 220, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}% ${mouseY}%, rgba(0, 109, 150, 0.12), transparent 70%)`;

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLLIElement>) => {
      if (prefersReduced || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      mouseX.set(px);
      mouseY.set(py);
      rotY.set(((px - 50) / 50) * 4.5);
      rotX.set(((50 - py) / 50) * 4.5);
    },
    [prefersReduced, mouseX, mouseY, rotX, rotY]
  );

  const onLeave = useCallback(() => {
    rotX.set(0);
    rotY.set(0);
  }, [rotX, rotY]);

  return (
    <motion.li
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={prefersReduced ? false : { opacity: 0, y: 32, scale: 0.98 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.68, ease: EASE_OUT_EXPO, delay }}
      style={prefersReduced ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      className={cn(
        "group relative overflow-hidden will-change-transform transition-shadow duration-300 ease-out hover:border-ai/45 hover:shadow-[0_24px_50px_-24px_rgba(0,109,150,0.34)]",
        className
      )}
    >
      {/* マウス追従スポットライト */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}

      {/* 上端シアンアクセントライン */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-ai transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      {/* 背景の大型番号透かし */}
      {watermark ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-4 select-none font-mono text-[5.5rem] font-bold leading-none text-ink/[0.045] transition-all duration-300 group-hover:-translate-y-1 group-hover:text-ai/[0.11]"
        >
          {watermark}
        </span>
      ) : null}

      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </motion.li>
  );
}

// 進め方（01→04）：実際のスクロール量にリアルタイム同期して接続ラインが伸縮・点灯
export function ProcessSteps({
  steps,
}: {
  steps: readonly { readonly no: string; readonly title: string; readonly body: string }[];
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.82", "end 0.52"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <div ref={containerRef} className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 right-6 top-[1.75rem] hidden h-[2px] bg-line lg:block"
      >
        <motion.div
          className="h-full origin-left bg-ai"
          style={prefersReduced ? { scaleX: 1 } : { scaleX: lineScale }}
        />
      </div>

      <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((p, i) => (
          <motion.li
            key={p.no}
            initial={prefersReduced ? false : { opacity: 0, y: 28 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: i * 0.1 }}
            className="card group relative overflow-hidden bg-surface p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-ai/55 hover:shadow-[0_20px_40px_-24px_rgba(0,109,150,0.45)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-ai transition-transform duration-300 group-hover:scale-x-100"
            />
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-paper font-mono text-[12px] font-bold text-ai transition-all duration-300 group-hover:scale-110 group-hover:border-ai group-hover:bg-ai group-hover:text-white">
                {p.no}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-ink">
                Phase {p.no}
              </span>
            </div>
            <h3 className="mt-4 text-[17px] font-bold text-ink">{p.title}</h3>
            <p className="mt-2 text-[14px] leading-[1.8] text-muted-ink">{p.body}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
