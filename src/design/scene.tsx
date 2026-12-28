"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export type Slip = { raw: string; done: string };

type Phase = "move" | "wait" | "stamp";

const MOVE_MS = 1100;
const WAIT_MS = 2600;
const STAMP_MS = 750;
const RAW_COLORS = ["var(--d-raw-1)", "var(--d-raw-2)", "var(--d-raw-3)"];

function RawLines() {
  return (
    <svg viewBox="0 0 100 34" fill="none" stroke="var(--d-ink)" strokeWidth="3.4" strokeLinecap="round" aria-hidden="true">
      <path d="M3 8c8-9 12 9 20 0s12 8 20-1 12 9 21 0 13 6 25-2" />
      <path d="M3 25c10-7 13 6 24-1s14 7 32-1" />
    </svg>
  );
}

function DoneLines({ index }: { index: number }) {
  const bars = [
    [10, 16, 13, 22, 28],
    [22, 14, 19, 26, 20],
    [12, 18, 24, 17, 27],
  ][index % 3];
  return (
    <svg viewBox="0 0 100 34" aria-hidden="true">
      {bars.map((h, i) => (
        <rect key={i} x={i * 11} y={34 - h} width="8" height={h} fill="var(--d-pic-blue)" />
      ))}
    </svg>
  );
}

/**
 * 書類がベルトを流れ、機械で整い、人が承認すると先へ進む場面。
 * ベルトの説明は人物の前に来た書類と同じデータから作る。
 */
export function Scene({
  person,
  sleeve,
  slips,
}: {
  person: ReactNode;
  sleeve: string;
  slips: readonly Slip[];
}) {
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("wait");
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  // 動きを減らす設定の人には自動で動かさない
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stopIfReduced = () => {
      if (motion.matches) setAuto(false);
    };
    stopIfReduced();
    motion.addEventListener("change", stopIfReduced);
    return () => motion.removeEventListener("change", stopIfReduced);
  }, []);

  // 画面の外では止める
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (phase === "wait") return;
    const ms = phase === "move" ? MOVE_MS : STAMP_MS;
    const timer = window.setTimeout(() => {
      if (phase === "move") setPhase("wait");
      if (phase === "stamp") {
        setStep((n) => n + 1);
        setPhase("move");
      }
    }, ms);
    return () => window.clearTimeout(timer);
  }, [phase]);

  // 停止や画面外への移動で、進行中の押印と搬送のタイマーを巻き戻さない。
  useEffect(() => {
    if (phase !== "wait" || !auto || !visible) return;
    const timer = window.setTimeout(() => setPhase("stamp"), WAIT_MS);
    return () => window.clearTimeout(timer);
  }, [phase, auto, visible]);

  const current = slips[step % slips.length];

  return (
    <div ref={root} className="d-scene" data-phase={phase} style={{ "--n": step } as CSSProperties}>
      <div className="d-scene__stage" aria-hidden="true">
        <div className="d-scene__person">{person}</div>

        {/* 搬送中に両端の書類が突然消えないよう、画面外の前後1枚も保持する */}
        {[3, 2, 1, 0, -1, -2, -3, -4].map((r) => {
          const id = step - r;
          const slip = slips[((id % slips.length) + slips.length) % slips.length];
          const tone = ((id % 3) + 3) % 3;
          return (
            <div
              key={id}
              className="d-slip"
              data-r={r}
              data-sealed={r > 0 || (r === 0 && phase === "stamp")}
              style={
                {
                  "--r": r,
                  "--c": RAW_COLORS[tone],
                  "--tilt": `${[-7, 5, -4][tone]}deg`,
                } as CSSProperties
              }
            >
              <div className="d-slip__face d-slip__face--raw">
                <span>{slip.raw}</span>
                <RawLines />
              </div>
              <div className="d-slip__face d-slip__face--done">
                <span>{slip.done}</span>
                <DoneLines index={tone} />
                <span className="d-seal">承認</span>
              </div>
            </div>
          );
        })}

        <div className="d-machine">
          <svg viewBox="0 0 320 300">
            <g className="d-machine__paper">
              <rect x="93" y="5" width="134" height="100" rx="8" fill="var(--d-raw-3)" />
              <path d="M112 30q10-12 20 0t20 0t20 0t20 0h14M112 51q10-12 20 0t20 0t20 0" fill="none" stroke="var(--d-ink)" strokeWidth="5" strokeLinecap="round" />
            </g>
            <path d="M64 70h192l-16 38H80z" fill="var(--d-ink)" />
            <rect x="4" y="96" width="312" height="204" rx="26" fill="#fff" />
            <rect x="4" y="238" width="312" height="62" fill="var(--d-sub)" />
            <rect x="25" y="124" width="270" height="86" rx="14" fill="var(--d-ink)" />
            <text x="160" y="183" textAnchor="middle" fontSize="47" fontWeight="900" fill="#fff" style={{ fontFamily: "inherit" }}>
              AIで整理
            </text>
            <path d="M86 269h148m-18-16 18 16-18 16" fill="none" stroke="var(--d-ink)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="d-arm">
          <svg viewBox="0 0 200 80">
            <rect x="2" y="25" width="16" height="30" rx="4" fill="#8e1f12" />
            <rect x="14" y="28" width="46" height="24" rx="5" fill="var(--d-stamp)" />
            <rect x="82" y="8" width="130" height="64" rx="26" fill={sleeve} />
            <rect x="80" y="8" width="26" height="64" rx="9" fill="#fff" />
            <rect x="36" y="12" width="50" height="56" rx="22" fill="#fbc795" />
            <path d="M40 30h22M38 41h24M40 52h22" stroke="#e09a66" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="d-belt">
        <div className="d-belt__tread" aria-hidden="true" />
        <div className="d-wrap d-belt__panel">
          <p className="d-example">
            <span className="d-example__pair">
              {current.raw}<span aria-hidden="true">→</span><span className="d-sr">から</span>{current.done}<span className="d-sr">を</span>
            </span>
            <span>AIが作成し、人が確認します。</span>
          </p>
          <button type="button" className="d-pause" onClick={() => setAuto((v) => !v)}>
            {auto ? "動きを止める" : "再生する"}
          </button>
        </div>
      </div>
    </div>
  );
}
