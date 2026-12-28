"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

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
 * 何もしなくても一定の間隔で承認され、訪問者がボタンを押すとその場で承認される。
 */
export function Scene({
  person,
  sleeve,
  slips,
  note,
}: {
  person: ReactNode;
  sleeve: string;
  slips: readonly Slip[];
  note: string;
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

  const approve = useCallback(() => {
    setPhase((p) => (p === "wait" ? "stamp" : p));
  }, []);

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
            <path d="M96 62h128l-22 44h-84z" fill="var(--d-ink)" />
            <rect x="4" y="96" width="312" height="204" rx="26" fill="#fff" />
            <rect x="4" y="238" width="312" height="62" fill="var(--d-sub)" />
            <rect x="46" y="134" width="150" height="74" rx="14" fill="var(--d-ink)" />
            <text x="121" y="189" textAnchor="middle" fontSize="50" fontWeight="900" fill="#fff" style={{ fontFamily: "inherit" }}>
              AI
            </text>
            <circle className="d-machine__lamp" cx="250" cy="152" r="17" />
            <path d="M233 194h34" stroke="var(--d-ink)" strokeWidth="9" strokeLinecap="round" />
            <path d="M154 62V22" stroke="var(--d-ink)" strokeWidth="10" strokeLinecap="round" />
            <circle cx="154" cy="18" r="14" fill="var(--d-stamp)" />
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
          <p>{note}</p>
          <button type="button" className="d-push" aria-disabled={phase !== "wait"} data-down={phase === "stamp"} onClick={approve}>
            承認する
          </button>
          <button type="button" className="d-pause" aria-pressed={!auto} onClick={() => setAuto((v) => !v)}>
            {auto ? "動きを止める" : "動かす"}
          </button>
        </div>
      </div>
    </div>
  );
}
