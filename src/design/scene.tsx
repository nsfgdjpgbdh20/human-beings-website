"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { FlowLight } from "./flow-light";

/** raw：整える前の作業、done：整ったあとの書類。中身はすべて架空の表示例 */
export type Slip = {
  raw: string;
  done: string;
  view: "report" | "text" | "table" | "list";
  text?: string;
  rows?: readonly (readonly string[])[];
};

// send は、作業名から出た光が業務画面へ届くまで。届くと同時に書類が切り替わる
const PHASES = ["draft", "check", "done", "send"] as const;
const PHASE_MS = [2100, 1500, 1500, 800];
const STATUS = { draft: "AIが下書き中", check: "人が確認", done: "完了", send: "完了" };

const index = (i: number) => ({ "--i": i }) as CSSProperties;

// 左でばらばらに始まり、業務画面の手前で束にそろい、右へまっすぐ抜ける線。順番を入れ替えて交差させる
const STARTS = [7, 2, 10, 5, 0, 8, 3, 11, 6, 1, 9, 4];
const WIDE = STARTS.map((from, i) => {
  const y = 560 + from * 27;
  const end = 566 + i * 11;
  return `M-20 ${y} C 150 ${y - 70 + (i % 3) * 60}, 290 ${y + 50 - (i % 4) * 40}, 450 ${670 + (from - 5.5) * 20} S 610 ${end}, 740 ${end} H 1420`;
});
// 中くらいの幅用。広い画面と同じ流れを、横に並べた作業名と業務画面の高さに合わせる
const MID = STARTS.map((from, i) => {
  const y = 34 + from * 21;
  const end = 112 + i * 6;
  return `M-6 ${y} C 40 ${y - 24 + (i % 3) * 20}, 78 ${y + 18 - (i % 4) * 14}, 122 ${146 + (from - 5.5) * 10} S 168 ${end}, 208 ${end} H 406`;
});
// 狭い画面用。作業名から真下へ出て、交差しながら平行な束になる。短い距離なので曲がりは1回だけにする
const TALL = STARTS.map((from, i) => {
  const x = 26 + from * 31.6;
  const end = 145 + i * 10;
  return `M${x} 20 V ${40 + (i % 3) * 10} C ${x} ${170 + (i % 4) * 10}, ${end} ${130 + (i % 3) * 14}, ${end} 270 V 300`;
});

function Lines({ paths, box, className }: { paths: string[]; box: string; className: string }) {
  return (
    <svg className={`d-flow__lines ${className}`} viewBox={box} preserveAspectRatio="none" fill="none">
      {paths.map((d) => (
        <path key={d} d={d} className="d-flow__line" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

function Report() {
  return (
    <>
      <div className="d-doc__stats">
        {[
          ["問い合わせ", "48", "件"],
          ["予約", "31", "件"],
          ["1件あたり", "2,140", "円"],
        ].map(([label, value, unit], i) => (
          <p key={label} className="d-doc__in" style={index(i)}>
            <span>{label}</span>
            <b>{value}</b>
            <small>{unit}</small>
          </p>
        ))}
      </div>
      <svg className="d-doc__chart" viewBox="0 0 400 130" preserveAspectRatio="none" fill="none">
        <path d="M0 32h400M0 78h400M0 124h400" stroke="var(--d-line)" />
        <path className="d-doc__area" d="M0 104 58 88l57 10 57-34 57 12 57-40 57 6 57-28V130H0Z" />
        <path className="p-draw" pathLength={1} d="M0 104 58 88l57 10 57-34 57 12 57-40 57 6 57-28" stroke="var(--d-accent)" strokeWidth="4" strokeLinejoin="round" />
      </svg>
    </>
  );
}

function Doc({ slip }: { slip: Slip }): ReactNode {
  if (slip.view === "report") return <Report />;
  if (slip.view === "text") {
    return (
      <p className="d-doc__text">
        {slip.text?.split("\n").map((line, i) => (
          <span key={line} className="d-doc__in" style={index(i)}>
            {line}
          </span>
        ))}
      </p>
    );
  }
  return (
    <ul className={`d-doc__rows d-doc__rows--${slip.view}`}>
      {slip.rows?.map((row, i) => (
        <li key={row.join()} className="d-doc__in" style={index(i)}>
          {row.map((cell) => (
            <span key={cell}>{cell}</span>
          ))}
        </li>
      ))}
    </ul>
  );
}

/** ばらばらの作業が線になって集まり、整った書類になって人の確認へ進む場面。冒頭の面の中に敷く */
export function Scene({ slips }: { slips: readonly Slip[] }) {
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // 画面の外と「動きを減らす」設定では進めない
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => setRunning(visible && !motion.matches);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    io.observe(el);
    motion.addEventListener("change", update);
    return () => {
      io.disconnect();
      motion.removeEventListener("change", update);
    };
  }, []);

  const phase = PHASES[tick % PHASES.length];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setTick((n) => n + 1), PHASE_MS[tick % PHASES.length]);
    return () => window.clearTimeout(timer);
  }, [tick, running]);

  const round = Math.floor(tick / PHASES.length);
  const slip = slips[round % slips.length];
  const current = (phase === "send" ? round + 1 : round) % slips.length;

  return (
    <div ref={root} className="d-flow" data-phase={phase} data-running={running} aria-hidden="true">
      <Lines className="d-flow__wide" box="0 0 1400 860" paths={WIDE} />
      <Lines className="d-flow__mid" box="0 0 400 300" paths={MID} />
      <Lines className="d-flow__tall" box="0 0 400 300" paths={TALL} />
      <FlowLight running={running} current={current} sendMs={PHASE_MS[3]} />

      <ul className="d-flow__raws">
        {slips.map((s, i) => (
          <li key={s.raw} data-on={i === current} style={index(i)}>
            {s.raw}
          </li>
        ))}
      </ul>

      <div className="d-window">
        <div className="d-window__card">
          <div className="d-window__bar">
            <span className="d-window__status" key={STATUS[phase]}>
              {STATUS[phase]}
            </span>
            <span>表示例</span>
          </div>
          <div className="d-window__body" key={slip.done}>
            <p className="d-window__title">{slip.done}</p>
            <Doc slip={slip} />
          </div>
          <ol className="d-window__steps">
            {["下書き", "確認", "完了"].map((label, i) => (
              <li key={label} data-on={i <= tick % PHASES.length}>
                {label}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
